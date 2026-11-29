/**
 * Geometric post-processor:
 * 1. Ortho-snaps nearly horizontal or vertical walls so 3D extrusions are crisp.
 * 2. Snaps nearby endpoints within `snapRadius` (in 0-1000 normalized units) so corners close cleanly.
 * 3. Validates `specId` against the customer's Custom Wall Catalog.
 */
export function snapAndCleanWallGraph(rawResult, wallSpecs, snapRadius = 15) {
  const validSpecIds = new Set(wallSpecs.map((s) => s.specId));
  const fallbackSpecId =
    wallSpecs[1]?.specId || wallSpecs[0]?.specId || "int_drywall";

  const clamp = (v) => Math.max(0, Math.min(1000, Math.round(v)));

  let walls = (rawResult.walls || []).map((w, idx) => {
    let x1 = clamp(w.x1);
    let y1 = clamp(w.y1);
    let x2 = clamp(w.x2);
    let y2 = clamp(w.y2);

    const dx = Math.abs(x2 - x1);
    const dy = Math.abs(y2 - y1);

    if (dx > 25 && dy <= 18) {
      const avgY = Math.round((y1 + y2) / 2);
      y1 = avgY;
      y2 = avgY;
    } else if (dy > 25 && dx <= 18) {
      const avgX = Math.round((x1 + x2) / 2);
      x1 = avgX;
      x2 = avgX;
    }

    return {
      ...w,
      id: w.id || `wall_${idx + 1}`,
      x1,
      y1,
      x2,
      y2,
      specId: validSpecIds.has(w.specId) ? w.specId : fallbackSpecId,
      confidence: typeof w.confidence === "number" ? w.confidence : 0.85,
      hasDoor: Boolean(w.hasDoor),
      hasWindow: Boolean(w.hasWindow),
      doorPos: typeof w.doorPos === "number" ? w.doorPos : 0.5,
      windowPos: typeof w.windowPos === "number" ? w.windowPos : 0.5,
      reason: w.reason || "Auto-classified wall segment",
    };
  });

  walls = walls.filter((w) => Math.hypot(w.x2 - w.x1, w.y2 - w.y1) >= 15);

  const endpoints = [];
  walls.forEach((w) => {
    endpoints.push({ wall: w, end: 1, x: w.x1, y: w.y1 });
    endpoints.push({ wall: w, end: 2, x: w.x2, y: w.y2 });
  });

  const visited = new Set();
  for (let i = 0; i < endpoints.length; i++) {
    if (visited.has(i)) continue;
    const cluster = [endpoints[i]];
    visited.add(i);

    for (let j = i + 1; j < endpoints.length; j++) {
      if (visited.has(j)) continue;
      const dist = Math.hypot(
        endpoints[i].x - endpoints[j].x,
        endpoints[i].y - endpoints[j].y
      );
      if (dist <= snapRadius) {
        cluster.push(endpoints[j]);
        visited.add(j);
      }
    }

    if (cluster.length > 1) {
      const avgX = Math.round(
        cluster.reduce((sum, pt) => sum + pt.x, 0) / cluster.length
      );
      const avgY = Math.round(
        cluster.reduce((sum, pt) => sum + pt.y, 0) / cluster.length
      );
      cluster.forEach((pt) => {
        if (pt.end === 1) {
          pt.wall.x1 = avgX;
          pt.wall.y1 = avgY;
        } else {
          pt.wall.x2 = avgX;
          pt.wall.y2 = avgY;
        }
      });
    }
  }

  walls.forEach((w) => {
    if (Math.abs(w.x2 - w.x1) > 25 && Math.abs(w.y2 - w.y1) <= 12) {
      w.y2 = w.y1;
    } else if (Math.abs(w.y2 - w.y1) > 25 && Math.abs(w.x2 - w.x1) <= 12) {
      w.x2 = w.x1;
    }
  });

  return {
    estimatedWidthMeters: rawResult.estimatedWidthMeters || 24,
    estimatedHeightMeters: rawResult.estimatedHeightMeters || 16,
    scaleReasoning:
      rawResult.scaleReasoning ||
      "Estimated from doorway openings (~0.9m) and office layout proportions.",
    walls,
    rooms: rawResult.rooms || [],
    recommendedAccessPoints: (rawResult.recommendedAccessPoints || []).map(
      (ap, i) => ({
        id: ap.id || `ap_${i + 1}`,
        name: ap.name || `AP-${i + 1}`,
        sku: ap.sku || (i === 0 ? "AP5010" : i === 1 ? "AP5020" : "AP4000"),
        x: clamp(ap.x),
        y: clamp(ap.y),
        txPowerDbm: ap.txPowerDbm ?? 20,
        azimuthDeg: ap.azimuthDeg ?? 0,
        reason: ap.reason || "Auto-placed for balanced RF coverage",
      })
    ),
  };
}

/**
 * 100% Client-Side Computer Vision Floor Plan Extractor (Zero API Key Required)
 * Analyzes any uploaded 2D floor plan image (PNG/JPG/WEBP) in the browser using:
 * 1. Adaptive luminance & color-channel thresholding
 * 2. Horizontal & vertical structural line-run extraction (filtering out text/furniture clutter)
 * 3. Perpendicular stroke-thickness measurement & parallel scanline clustering
 * 4. Automatic Custom Wall Spec classification (Perimeter -> Concrete, Thick -> Core, Thin/Double -> Glass, Standard -> Drywall)
 */
export async function extractFloorPlanWithLocalCV(imageDataUrl, wallSpecs) {
  const img = await loadImage(imageDataUrl);

  const GRID = 500;
  const canvas = document.createElement("canvas");
  canvas.width = GRID;
  canvas.height = GRID;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, GRID, GRID);
  ctx.drawImage(img, 0, 0, GRID, GRID);

  const { data } = ctx.getImageData(0, 0, GRID, GRID);

  const lum = new Uint8Array(GRID * GRID);
  const cyanScore = new Uint8Array(GRID * GRID);
  let darkCount = 0;

  for (let i = 0; i < GRID * GRID; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const a = data[i * 4 + 3];
    if (a < 40) {
      lum[i] = 255;
      continue;
    }
    const l = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
    lum[i] = l;
    if (l < 185) darkCount++;
    if (b > r + 25 && g > r + 15) {
      cyanScore[i] = 1;
    }
  }

  const threshold = darkCount / (GRID * GRID) > 0.25 ? 135 : 185;
  const isWall = (x, y) => {
    if (x < 0 || x >= GRID || y < 0 || y >= GRID) return false;
    const idx = y * GRID + x;
    return lum[idx] < threshold || cyanScore[idx] === 1;
  };

  const MIN_RUN_LEN = 26;
  const MAX_WALL_THICKNESS = 22;

  const rawHorizontalRuns = [];
  const rawVerticalRuns = [];

  const measureThickness = (x, y, isHorizontal) => {
    let neg = 0;
    let pos = 0;
    while (
      neg < MAX_WALL_THICKNESS &&
      isWall(isHorizontal ? x : x - neg - 1, isHorizontal ? y - neg - 1 : y)
    ) {
      neg++;
    }
    while (
      pos < MAX_WALL_THICKNESS &&
      isWall(isHorizontal ? x : x + pos + 1, isHorizontal ? y + pos + 1 : y)
    ) {
      pos++;
    }
    return 1 + neg + pos;
  };

  for (let y = 4; y < GRID - 4; y++) {
    let runStart = -1;
    for (let x = 4; x < GRID - 4; x++) {
      if (isWall(x, y)) {
        if (runStart === -1) runStart = x;
      } else {
        if (runStart !== -1) {
          const len = x - runStart;
          if (len >= MIN_RUN_LEN) {
            const midX = Math.floor((runStart + x) / 2);
            const thick = measureThickness(midX, y, true);
            if (thick >= 1 && thick <= MAX_WALL_THICKNESS) {
              rawHorizontalRuns.push({
                x1: runStart,
                x2: x - 1,
                y,
                thick,
                isCyan: cyanScore[y * GRID + midX] === 1,
              });
            }
          }
          runStart = -1;
        }
      }
    }
    if (runStart !== -1 && GRID - 4 - runStart >= MIN_RUN_LEN) {
      const midX = Math.floor((runStart + GRID - 4) / 2);
      const thick = measureThickness(midX, y, true);
      if (thick >= 1 && thick <= MAX_WALL_THICKNESS) {
        rawHorizontalRuns.push({
          x1: runStart,
          x2: GRID - 5,
          y,
          thick,
          isCyan: cyanScore[y * GRID + midX] === 1,
        });
      }
    }
  }

  for (let x = 4; x < GRID - 4; x++) {
    let runStart = -1;
    for (let y = 4; y < GRID - 4; y++) {
      if (isWall(x, y)) {
        if (runStart === -1) runStart = y;
      } else {
        if (runStart !== -1) {
          const len = y - runStart;
          if (len >= MIN_RUN_LEN) {
            const midY = Math.floor((runStart + y) / 2);
            const thick = measureThickness(x, midY, false);
            if (thick >= 1 && thick <= MAX_WALL_THICKNESS) {
              rawVerticalRuns.push({
                y1: runStart,
                y2: y - 1,
                x,
                thick,
                isCyan: cyanScore[midY * GRID + x] === 1,
              });
            }
          }
          runStart = -1;
        }
      }
    }
    if (runStart !== -1 && GRID - 4 - runStart >= MIN_RUN_LEN) {
      const midY = Math.floor((runStart + GRID - 4) / 2);
      const thick = measureThickness(x, midY, false);
      if (thick >= 1 && thick <= MAX_WALL_THICKNESS) {
        rawVerticalRuns.push({
          y1: runStart,
          y2: GRID - 5,
          x,
          thick,
          isCyan: cyanScore[midY * GRID + x] === 1,
        });
      }
    }
  }

  const mergeRuns = (runs, isHorizontal) => {
    const merged = [];
    const used = new Array(runs.length).fill(false);

    for (let i = 0; i < runs.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      const cluster = [runs[i]];

      for (let j = i + 1; j < runs.length; j++) {
        if (used[j]) continue;
        const a = runs[i];
        const b = runs[j];

        if (isHorizontal) {
          const perpDist = Math.abs(a.y - b.y);
          const overlap = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1);
          if (perpDist <= 10 && overlap > -12) {
            cluster.push(b);
            used[j] = true;
          }
        } else {
          const perpDist = Math.abs(a.x - b.x);
          const overlap = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
          if (perpDist <= 10 && overlap > -12) {
            cluster.push(b);
            used[j] = true;
          }
        }
      }

      if (isHorizontal) {
        const minX = Math.min(...cluster.map((c) => c.x1));
        const maxX = Math.max(...cluster.map((c) => c.x2));
        const avgY = Math.round(
          cluster.reduce((s, c) => s + c.y, 0) / cluster.length
        );
        const maxThick = Math.max(
          cluster.length,
          ...cluster.map((c) => c.thick)
        );
        const anyCyan = cluster.some((c) => c.isCyan);
        merged.push({
          x1: minX * 2,
          y1: avgY * 2,
          x2: maxX * 2,
          y2: avgY * 2,
          thicknessPx: maxThick,
          isCyan: anyCyan,
        });
      } else {
        const minY = Math.min(...cluster.map((c) => c.y1));
        const maxY = Math.max(...cluster.map((c) => c.y2));
        const avgX = Math.round(
          cluster.reduce((s, c) => s + c.x, 0) / cluster.length
        );
        const maxThick = Math.max(
          cluster.length,
          ...cluster.map((c) => c.thick)
        );
        const anyCyan = cluster.some((c) => c.isCyan);
        merged.push({
          x1: avgX * 2,
          y1: minY * 2,
          x2: avgX * 2,
          y2: maxY * 2,
          thicknessPx: maxThick,
          isCyan: anyCyan,
        });
      }
    }
    return merged;
  };

  let allSegments = [
    ...mergeRuns(rawHorizontalRuns, true),
    ...mergeRuns(rawVerticalRuns, false),
  ];

  allSegments = allSegments.filter(
    (s) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1) >= 45
  );

  if (allSegments.length > 80) {
    allSegments.sort(
      (a, b) =>
        Math.hypot(b.x2 - b.x1, b.y2 - b.y1) -
        Math.hypot(a.x2 - a.x1, a.y2 - a.y1)
    );
    allSegments = allSegments.slice(0, 80);
  }

  // 4. Real Architectural Opening Detection (ONLY add Door or Window if an actual gap exists in the plan image!)
  // Bridge collinear segments separated by a real opening gap (22..88 normalized units)
  const bridgeCollinearOpenings = (segments) => {
    const used = new Array(segments.length).fill(false);
    const result = [];

    for (let i = 0; i < segments.length; i++) {
      if (used[i]) continue;
      let cur = { ...segments[i], detectedOpeningGap: null, openingType: null };
      used[i] = true;

      const isHoriz = Math.abs(cur.y2 - cur.y1) < Math.abs(cur.x2 - cur.x1);

      for (let j = i + 1; j < segments.length; j++) {
        if (used[j]) continue;
        const other = segments[j];
        const otherHoriz = Math.abs(other.y2 - other.y1) < Math.abs(other.x2 - other.x1);
        if (isHoriz !== otherHoriz) continue;

        if (isHoriz) {
          if (Math.abs(cur.y1 - other.y1) > 16) continue;
          const aMin = Math.min(cur.x1, cur.x2);
          const aMax = Math.max(cur.x1, cur.x2);
          const bMin = Math.min(other.x1, other.x2);
          const bMax = Math.max(other.x1, other.x2);
          const gap = bMin > aMax ? bMin - aMax : aMin > bMax ? aMin - bMax : -1;

          if (gap >= 22 && gap <= 92) {
            const newMin = Math.min(aMin, bMin);
            const newMax = Math.max(aMax, bMax);
            const gapMid = bMin > aMax ? (aMax + bMin) / 2 : (bMax + aMin) / 2;
            const relPos = Math.max(0.18, Math.min(0.82, (gapMid - newMin) / Math.max(1, newMax - newMin)));
            cur = {
              ...cur,
              x1: newMin,
              x2: newMax,
              y1: Math.round((cur.y1 + other.y1) / 2),
              y2: Math.round((cur.y2 + other.y2) / 2),
              thicknessPx: Math.max(cur.thicknessPx, other.thicknessPx),
              detectedOpeningGap: gap,
              openingPos: relPos,
            };
            used[j] = true;
            break;
          }
        } else {
          if (Math.abs(cur.x1 - other.x1) > 16) continue;
          const aMin = Math.min(cur.y1, cur.y2);
          const aMax = Math.max(cur.y1, cur.y2);
          const bMin = Math.min(other.y1, other.y2);
          const bMax = Math.max(other.y1, other.y2);
          const gap = bMin > aMax ? bMin - aMax : aMin > bMax ? aMin - bMax : -1;

          if (gap >= 22 && gap <= 92) {
            const newMin = Math.min(aMin, bMin);
            const newMax = Math.max(aMax, bMax);
            const gapMid = bMin > aMax ? (aMax + bMin) / 2 : (bMax + aMin) / 2;
            const relPos = Math.max(0.18, Math.min(0.82, (gapMid - newMin) / Math.max(1, newMax - newMin)));
            cur = {
              ...cur,
              y1: newMin,
              y2: newMax,
              x1: Math.round((cur.x1 + other.x1) / 2),
              x2: Math.round((cur.x2 + other.x2) / 2),
              thicknessPx: Math.max(cur.thicknessPx, other.thicknessPx),
              detectedOpeningGap: gap,
              openingPos: relPos,
            };
            used[j] = true;
            break;
          }
        }
      }
      result.push(cur);
    }
    return result;
  };

  allSegments = bridgeCollinearOpenings(allSegments);

  let minWallX = 100,
    maxWallX = 900,
    minWallY = 100,
    maxWallY = 900;
  if (allSegments.length > 0) {
    minWallX = Math.min(...allSegments.map((w) => Math.min(w.x1, w.x2)));
    maxWallX = Math.max(...allSegments.map((w) => Math.max(w.x1, w.x2)));
    minWallY = Math.min(...allSegments.map((w) => Math.min(w.y1, w.y2)));
    maxWallY = Math.max(...allSegments.map((w) => Math.max(w.y1, w.y2)));
  }

  const thicknesses = allSegments
    .map((s) => s.thicknessPx)
    .sort((a, b) => a - b);
  const medianThick = thicknesses[Math.floor(thicknesses.length / 2)] || 4;

  const classifiedWalls = allSegments.map((seg, i) => {
    const isOuterPerimeter =
      (Math.abs(seg.x1 - minWallX) < 35 && Math.abs(seg.x2 - minWallX) < 35) ||
      (Math.abs(seg.x1 - maxWallX) < 35 && Math.abs(seg.x2 - maxWallX) < 35) ||
      (Math.abs(seg.y1 - minWallY) < 35 && Math.abs(seg.y2 - minWallY) < 35) ||
      (Math.abs(seg.y1 - maxWallY) < 35 && Math.abs(seg.y2 - maxWallY) < 35);

    let specId = "int_drywall";
    let confidence = 0.86;
    let reason = `Standard interior wall thickness (${seg.thicknessPx}px) -> Interior Drywall`;

    if (isOuterPerimeter) {
      specId = "ext_concrete";
      confidence = 0.94;
      reason = `Outer building perimeter hull (${seg.thicknessPx}px) -> Exterior Concrete`;
    } else if (seg.isCyan || seg.thicknessPx <= Math.max(2, medianThick - 2)) {
      specId = "int_glass";
      confidence = 0.72;
      reason = `Thin/glazed line profile (${seg.thicknessPx}px) -> Glass Partition`;
    } else if (seg.thicknessPx >= medianThick + 3) {
      specId = "core_reinforced";
      confidence = 0.82;
      reason = `Heavy structural wall thickness (${seg.thicknessPx}px) -> Reinforced Core`;
    }

    // ONLY mark door or window when an actual gap was detected in the floor plan image!
    const hasRealGap = seg.detectedOpeningGap !== null;
    const hasWindow = hasRealGap && isOuterPerimeter;
    const hasDoor = hasRealGap && !isOuterPerimeter;

    return {
      id: `cv_wall_${i + 1}`,
      x1: seg.x1,
      y1: seg.y1,
      x2: seg.x2,
      y2: seg.y2,
      specId,
      confidence,
      hasDoor,
      hasWindow,
      doorPos: hasDoor ? seg.openingPos ?? 0.5 : 0.5,
      windowPos: hasWindow ? seg.openingPos ?? 0.5 : 0.5,
      reason: hasWindow
        ? `${reason} (Window break detected in plan)`
        : hasDoor
        ? `${reason} (Doorway gap detected in plan)`
        : reason,
    };
  });

  const aspect = img.width / Math.max(1, img.height);
  const estimatedHeightMeters = 18;
  const estimatedWidthMeters = Math.max(
    12,
    Math.round(estimatedHeightMeters * aspect)
  );

  const spanX = Math.max(200, maxWallX - minWallX);
  const spanY = Math.max(200, maxWallY - minWallY);

  const recommendedAccessPoints = [
    {
      id: "ap_cv_1",
      name: "AP-1 (West Zone)",
      sku: "AP5010",
      x: Math.round(minWallX + spanX * 0.28),
      y: Math.round(minWallY + spanY * 0.35),
      txPowerDbm: 20,
      azimuthDeg: 0,
      reason: "Auto-placed in West Zone by Local CV analyzer",
    },
    {
      id: "ap_cv_2",
      name: "AP-2 (East Zone)",
      sku: "AP5020",
      x: Math.round(minWallX + spanX * 0.74),
      y: Math.round(minWallY + spanY * 0.35),
      txPowerDbm: 21,
      azimuthDeg: 0,
      reason: "Auto-placed in East Zone by Local CV analyzer",
    },
    {
      id: "ap_cv_3",
      name: "AP-3 (South Zone)",
      sku: "AP4000",
      x: Math.round(minWallX + spanX * 0.52),
      y: Math.round(minWallY + spanY * 0.72),
      txPowerDbm: 20,
      azimuthDeg: 0,
      reason: "Auto-placed in South Zone by Local CV analyzer",
    },
  ];

  return snapAndCleanWallGraph(
    {
      estimatedWidthMeters,
      estimatedHeightMeters,
      scaleReasoning: `Extracted via Local Browser CV (${img.width}×${img.height}px image, 0 API cost).`,
      walls: classifiedWalls,
      rooms: [],
      recommendedAccessPoints,
    },
    wallSpecs,
    18
  );
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}
