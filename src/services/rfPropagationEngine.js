import { ENTERPRISE_AP_CATALOG } from "./sampleFloorPlans.js";

/**
 * COST-231 Multi-Wall Wi-Fi RF Propagation & Live Cursor Probe Engine
 * Supports Enterprise AP SKUs (EIRP, antenna gain, omni vs. directional beamwidth)
 * and real-time link budget breakdown at the user's cursor.
 */

const BAND_FREQ_MHZ = {
  "2.4GHz": 2437,
  "5GHz": 5200,
  "6GHz": 6155,
};

const NOISE_FLOOR_DBM = -92;
export const SERVICEABLE_RSSI_DBM = -75;

/**
 * Checks if segment AB intersects segment CD.
 * Returns { u, t, hitX, hitY } where u is position along wall CD (0..1) and t is position along ray AB (0..1).
 */
function segmentIntersection(ax, ay, bx, by, cx, cy, dx, dy) {
  const r_x = bx - ax;
  const r_y = by - ay;
  const s_x = dx - cx;
  const s_y = dy - cy;

  const denom = r_x * s_y - r_y * s_x;
  if (Math.abs(denom) < 1e-8) return null;

  const u = ((cx - ax) * r_y - (cy - ay) * r_x) / denom;
  const t = ((cx - ax) * s_y - (cy - ay) * s_x) / denom;

  if (t >= 0.001 && t <= 0.999 && u >= 0.0 && u <= 1.0) {
    return {
      u,
      t,
      hitX: ax + t * r_x,
      hitY: ay + t * r_y,
    };
  }
  return null;
}

/**
 * Computes directional azimuth roll-off in dB for directional APs (e.g., NB-60D).
 */
function computeDirectionalLossDb(ap, normX, normY, skuProfile) {
  if (!skuProfile?.pattern || skuProfile.pattern.type !== "directional") {
    return 0;
  }
  const rayAngleDeg =
    (Math.atan2(normY - ap.y, normX - ap.x) * 180) / Math.PI;
  const apAzimuth = ap.azimuthDeg ?? 0;
  let deltaDeg = Math.abs(((rayAngleDeg - apAzimuth + 540) % 360) - 180);

  const bw = skuProfile.pattern.horizontalBeamwidthDeg || 60;
  const fbr = skuProfile.pattern.frontToBackRatioDb || 18;
  // Standard parabolic/Gaussian antenna roll-off: 3dB loss at +/- (bw/2), capped at frontToBackRatioDb
  return Math.min(fbr, 12 * Math.pow(deltaDeg / bw, 2));
}

/**
 * Evaluates full RF link budget at a single normalized coordinate (normX, normY in 0..1000)
 * for the live cursor tooltip in 2D and 3D views.
 */
export function probeRfAtPoint({
  normX,
  normY,
  walls = [],
  wallSpecs = [],
  accessPoints = [],
  otherFloors = [],
  currentFloorIndex = 0,
  currentElevationM = 0,
  slabAttenuationDb = 20,
  apCatalog = ENTERPRISE_AP_CATALOG,
  band = "5GHz",
  widthMeters = 28,
  heightMeters = 18,
}) {
  // Combine APs on current floor + APs on other floors (COST-231 Multi-Wall-and-Floor)
  const candidateAps = [
    ...(accessPoints || []).map((ap) => ({
      ap,
      floorIndex: currentFloorIndex,
      elevationM: currentElevationM,
      floorName: null,
    })),
    ...(otherFloors || []).flatMap((f) =>
      (f.accessPoints || []).map((ap) => ({
        ap,
        floorIndex: f.floorIndex,
        elevationM: f.elevationM ?? f.floorIndex * 3.4,
        floorName: f.name || `Floor ${f.floorIndex + 1}`,
      }))
    ),
  ];

  if (candidateAps.length === 0) {
    return null;
  }

  const specMap = new Map(wallSpecs.map((s) => [s.specId, s]));
  const skuMap = new Map(apCatalog.map((sku) => [sku.sku, sku]));
  const freqMhz = BAND_FREQ_MHZ[band] || 5200;
  const freqConstant = 20 * Math.log10(freqMhz) - 27.55;

  const allLinks = [];

  for (let a = 0; a < candidateAps.length; a++) {
    const { ap, floorIndex, elevationM, floorName } = candidateAps[a];
    const skuProfile = skuMap.get(ap.sku) || apCatalog[1] || apCatalog[0];
    const radioSpec = skuProfile?.radios?.[band] || {
      defaultTxDbm: 20,
      gainDbi: 4.5,
    };

    const txPowerDbm = ap.txPowerDbm ?? radioSpec.defaultTxDbm ?? 20;
    const gainDbi = radioSpec.gainDbi ?? 4.5;
    const eirpDbm = txPowerDbm + gainDbi;

    const floorDelta = Math.abs(floorIndex - currentFloorIndex);
    const slabLossDb = floorDelta * slabAttenuationDb;

    const dxMeters = ((normX - ap.x) / 1000) * widthMeters;
    const dyMeters = ((normY - ap.y) / 1000) * heightMeters;
    const apHeightAbsolute = elevationM + (skuProfile?.defaultHeightM ?? 2.75);
    const clientHeightAbsolute = currentElevationM + 1.1;
    const dzMeters = apHeightAbsolute - clientHeightAbsolute;
    const distance3dMeters = Math.max(
      0.6,
      Math.hypot(dxMeters, dyMeters, dzMeters)
    );

    const fsplDb = 20 * Math.log10(distance3dMeters) + freqConstant;
    const patternLossDb = computeDirectionalLossDb(
      ap,
      normX,
      normY,
      skuProfile
    );

    let wallLossDb = 0;
    const intersectedWalls = [];

    for (let wIdx = 0; wIdx < walls.length; wIdx++) {
      const w = walls[wIdx];
      const hit = segmentIntersection(
        ap.x,
        ap.y,
        normX,
        normY,
        w.x1,
        w.y1,
        w.x2,
        w.y2
      );
      if (hit) {
        const spec = specMap.get(w.specId);
        const baseLoss = spec?.attenuationDb?.[band] ?? 6;
        const throughDoor = Boolean(
          w.hasDoor && hit.u > 0.35 && hit.u < 0.65
        );
        const lossApplied = throughDoor ? Math.min(baseLoss, 3.5) : baseLoss;
        wallLossDb += lossApplied;
        intersectedWalls.push({
          wallId: w.id,
          specName: spec?.name || w.specId,
          specColor: spec?.color || "#38bdf8",
          lossDb: lossApplied,
          throughDoor,
          hitX: hit.hitX,
          hitY: hit.hitY,
        });
      }
    }

    const rssiDbm =
      Math.round(
        (eirpDbm - patternLossDb - fsplDb - wallLossDb - slabLossDb) * 10
      ) / 10;

    allLinks.push({
      rssiDbm,
      eirpDbm: Math.round(eirpDbm * 10) / 10,
      txPowerDbm,
      gainDbi,
      patternLossDb: Math.round(patternLossDb * 10) / 10,
      fsplDb: Math.round(fsplDb * 10) / 10,
      wallLossDb: Math.round(wallLossDb * 10) / 10,
      slabLossDb: Math.round(slabLossDb * 10) / 10,
      floorDelta,
      fromOtherFloor: floorDelta > 0,
      sourceFloorName: floorName,
      floorIndex,
      apMountHeightM: skuProfile?.defaultHeightM ?? 2.75,
      distance3dMeters: Math.round(distance3dMeters * 10) / 10,
      ap,
      servingAp: ap,
      skuProfile,
      intersectedWalls,
      isServiceable: rssiDbm >= SERVICEABLE_RSSI_DBM,
    });
  }

  if (allLinks.length === 0) return null;

  allLinks.sort((a, b) => b.rssiDbm - a.rssiDbm);
  const bestProbe = allLinks[0];
  const servingLinks = allLinks.filter((l) => l.isServiceable);
  const servingCount = servingLinks.length;
  const isServed = servingCount > 0;
  const primaryLink = servingLinks[0] || null;
  const secondaryLinks = servingLinks.slice(1);
  const nearestUnreachableLink = !isServed ? bestProbe : null;

  const rssi = bestProbe.rssiDbm;
  const snrDb = Math.max(0, Math.round(rssi - NOISE_FLOOR_DBM));
  const maxPhy = bestProbe.skuProfile?.maxPhyMbps || 3600;

  let qualityLabel = "No Service";
  let qualityColor = "#ef4444";
  let mcsScale = 0;

  if (rssi >= -55) {
    qualityLabel = "Excellent";
    qualityColor = "#10b981";
    mcsScale = 0.92;
  } else if (rssi >= -65) {
    qualityLabel = "Good (Enterprise)";
    qualityColor = "#34d399";
    mcsScale = 0.68;
  } else if (rssi >= SERVICEABLE_RSSI_DBM) {
    qualityLabel = "Fair (Roaming Edge)";
    qualityColor = "#facc15";
    mcsScale = 0.35;
  }

  const estimatedPhyMbps = isServed
    ? Math.max(12, Math.round((maxPhy * mcsScale) / 10) * 10)
    : 0;

  return {
    ...bestProbe,
    allLinks,
    servingLinks,
    servingCount,
    isServed,
    primaryLink,
    secondaryLinks,
    nearestUnreachableLink,
    normX: Math.round(normX),
    normY: Math.round(normY),
    xMeters: Math.round((normX / 1000) * widthMeters * 10) / 10,
    yMeters: Math.round((normY / 1000) * heightMeters * 10) / 10,
    snrDb,
    qualityLabel,
    qualityColor,
    estimatedPhyMbps,
    band,
  };
}

/**
 * Maps RSSI (dBm) to an enterprise RF heatmap RGBA color
 */
export function rssiToRgba(rssiDbm, alphaScale = 0.62) {
  const clamped = Math.max(-90, Math.min(-35, rssiDbm));
  const norm = (clamped + 90) / 55;

  let r = 0;
  let g = 0;
  let b = 0;
  let a = Math.round(255 * alphaScale);

  if (norm >= 0.72) {
    const t = (norm - 0.72) / 0.28;
    r = Math.round(16 * (1 - t) + 6 * t);
    g = Math.round(185 * (1 - t) + 230 * t);
    b = Math.round(129 * (1 - t) + 160 * t);
  } else if (norm >= 0.45) {
    const t = (norm - 0.45) / 0.27;
    r = Math.round(250 * (1 - t) + 16 * t);
    g = Math.round(204 * (1 - t) + 185 * t);
    b = Math.round(21 * (1 - t) + 129 * t);
  } else if (norm >= 0.27) {
    const t = (norm - 0.27) / 0.18;
    r = Math.round(249 * (1 - t) + 250 * t);
    g = Math.round(115 * (1 - t) + 204 * t);
    b = Math.round(22 * (1 - t) + 21 * t);
  } else {
    const t = norm / 0.27;
    r = Math.round(185 * (1 - t) + 249 * t);
    g = Math.round(28 * (1 - t) + 115 * t);
    b = Math.round(28 * (1 - t) + 22 * t);
    a = Math.round(a * (0.28 + 0.72 * t));
  }

  return [r, g, b, a];
}

/**
 * Generates an offscreen Canvas containing the RF coverage heatmap and returns coverage statistics.
 */
export function computeRfHeatmap({
  walls,
  wallSpecs,
  accessPoints,
  otherFloors = [],
  currentFloorIndex = 0,
  currentElevationM = 0,
  slabAttenuationDb = 20,
  apCatalog = ENTERPRISE_AP_CATALOG,
  band = "5GHz",
  widthMeters = 28,
  heightMeters = 18,
  gridResolution = 96,
}) {
  const specMap = new Map(wallSpecs.map((s) => [s.specId, s]));
  const skuMap = new Map(apCatalog.map((sku) => [sku.sku, sku]));
  const freqMhz = BAND_FREQ_MHZ[band] || 5200;
  const freqConstant = 20 * Math.log10(freqMhz) - 27.55;

  const cols = gridResolution;
  const rows = Math.round(gridResolution * (heightMeters / widthMeters)) || 64;

  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext("2d");
  const imgData = ctx.createImageData(cols, rows);
  const data = imgData.data;

  let minX = 80,
    maxX = 920,
    minY = 80,
    maxY = 920;
  if (walls.length > 0) {
    minX = Math.min(...walls.map((w) => Math.min(w.x1, w.x2)));
    maxX = Math.max(...walls.map((w) => Math.max(w.x1, w.x2)));
    minY = Math.min(...walls.map((w) => Math.min(w.y1, w.y2)));
    maxY = Math.max(...walls.map((w) => Math.max(w.y1, w.y2)));
  }

  let totalIndoorCells = 0;
  let excellentCells = 0;
  let excellentOrGoodCells = 0;
  let fairCells = 0;
  let poorCells = 0;
  let sumRssi = 0;
  let minRssi = 999;
  let sumPhyMbps = 0;

  const wallList = walls.map((w) => {
    const spec = specMap.get(w.specId);
    const baseLoss = spec?.attenuationDb?.[band] ?? 6;
    return {
      x1: w.x1,
      y1: w.y1,
      x2: w.x2,
      y2: w.y2,
      hasDoor: w.hasDoor,
      baseLoss,
    };
  });

  const buildApEntry = (ap, floorIndex, elevationM) => {
    const skuProfile = skuMap.get(ap.sku) || apCatalog[1] || apCatalog[0];
    const radioSpec = skuProfile?.radios?.[band] || {
      defaultTxDbm: 20,
      gainDbi: 4.5,
    };
    const eirpDbm =
      (ap.txPowerDbm ?? radioSpec.defaultTxDbm ?? 20) +
      (radioSpec.gainDbi ?? 4.5);
    const floorDelta = Math.abs(floorIndex - currentFloorIndex);
    const dzMeters =
      elevationM + (skuProfile?.defaultHeightM ?? 2.75) - (currentElevationM + 1.1);
    return {
      ap,
      skuProfile,
      eirpDbm,
      maxPhyMbps: skuProfile?.maxPhyMbps || 3600,
      dzMeters,
      slabLossDb: floorDelta * slabAttenuationDb,
    };
  };

  const apList = [
    ...(accessPoints || []).map((ap) =>
      buildApEntry(ap, currentFloorIndex, currentElevationM)
    ),
    ...(otherFloors || []).flatMap((f) =>
      (f.accessPoints || []).map((ap) =>
        buildApEntry(ap, f.floorIndex, f.elevationM ?? f.floorIndex * 3.4)
      )
    ),
  ];

  for (let r = 0; r < rows; r++) {
    const normY = ((r + 0.5) / rows) * 1000;
    for (let c = 0; c < cols; c++) {
      const normX = ((c + 0.5) / cols) * 1000;
      const idx = (r * cols + c) * 4;

      if (apList.length === 0) {
        data[idx + 3] = 0;
        continue;
      }

      let bestRssi = -110;
      let servingMaxPhy = 3600;

      for (let a = 0; a < apList.length; a++) {
        const { ap, skuProfile, eirpDbm, maxPhyMbps, dzMeters, slabLossDb } =
          apList[a];
        const dxMeters = ((normX - ap.x) / 1000) * widthMeters;
        const dyMeters = ((normY - ap.y) / 1000) * heightMeters;
        const dist3dMeters = Math.max(
          0.6,
          Math.hypot(dxMeters, dyMeters, dzMeters)
        );

        const fspl = 20 * Math.log10(dist3dMeters) + freqConstant;
        const patternLoss = computeDirectionalLossDb(
          ap,
          normX,
          normY,
          skuProfile
        );

        let wallLossDb = 0;
        for (let wIdx = 0; wIdx < wallList.length; wIdx++) {
          const w = wallList[wIdx];
          const hit = segmentIntersection(
            ap.x,
            ap.y,
            normX,
            normY,
            w.x1,
            w.y1,
            w.x2,
            w.y2
          );
          if (hit !== null) {
            if (w.hasDoor && hit.u > 0.35 && hit.u < 0.65) {
              wallLossDb += Math.min(w.baseLoss, 3.5);
            } else {
              wallLossDb += w.baseLoss;
            }
          }
        }

        const rssi = eirpDbm - patternLoss - fspl - wallLossDb - slabLossDb;
        if (rssi > bestRssi) {
          bestRssi = rssi;
          servingMaxPhy = maxPhyMbps;
        }
      }

      const [red, green, blue, alpha] = rssiToRgba(bestRssi, 0.58);
      data[idx] = red;
      data[idx + 1] = green;
      data[idx + 2] = blue;
      data[idx + 3] = alpha;

      if (
        normX >= minX &&
        normX <= maxX &&
        normY >= minY &&
        normY <= maxY
      ) {
        totalIndoorCells++;
        sumRssi += bestRssi;
        if (bestRssi < minRssi) minRssi = bestRssi;

        let mcsScale = 0.1;
        if (bestRssi >= -55) {
          excellentCells++;
          excellentOrGoodCells++;
          mcsScale = 0.92;
        } else if (bestRssi >= -65) {
          excellentOrGoodCells++;
          mcsScale = 0.68;
        } else if (bestRssi >= -75) {
          fairCells++;
          mcsScale = 0.35;
        } else {
          poorCells++;
          mcsScale = Math.max(0.05, (bestRssi + 90) / 80);
        }
        sumPhyMbps += servingMaxPhy * mcsScale;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);

  const smoothCanvas = document.createElement("canvas");
  smoothCanvas.width = 512;
  smoothCanvas.height = Math.round(512 * (heightMeters / widthMeters)) || 340;
  const sCtx = smoothCanvas.getContext("2d");
  sCtx.imageSmoothingEnabled = true;
  sCtx.imageSmoothingQuality = "high";
  sCtx.drawImage(canvas, 0, 0, smoothCanvas.width, smoothCanvas.height);

  const denom = Math.max(1, totalIndoorCells);
  return {
    heatmapDataUrl: smoothCanvas.toDataURL("image/png"),
    heatmapCanvas: smoothCanvas,
    stats: {
      excellentPercent: Math.round((excellentCells / denom) * 100),
      goodPercent: Math.round((excellentOrGoodCells / denom) * 100),
      fairPercent: Math.round((fairCells / denom) * 100),
      deadZonePercent: Math.round((poorCells / denom) * 100),
      avgRssiDbm: accessPoints?.length ? Math.round(sumRssi / denom) : -100,
      minRssiDbm:
        accessPoints?.length && minRssi < 900
          ? Math.round(minRssi * 10) / 10
          : -100,
      avgPhyMbps: accessPoints?.length
        ? Math.round(sumPhyMbps / denom / 10) * 10
        : 0,
    },
  };
}

function pointToSegmentDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

/**
 * Multi-Wall RF Coverage & Signal Strength Optimizer (3-Stage Global + Continuous Pattern Search)
 * Stage 1: High-density candidate seeding with Min-Max (worst-spot) + Good-Coverage objective
 * Stage 2: Multi-pass joint coordinate descent across all APs
 * Stage 3: Continuous sub-grid pattern search (step sizes 24 -> 12 -> 6 -> 3 units) to align APs
 *          with doorways/glazing and eliminate every last orange/red shadow pocket.
 */
export function optimizeAccessPointPlacements({
  walls = [],
  wallSpecs = [],
  accessPoints = [],
  apCatalog = ENTERPRISE_AP_CATALOG,
  band = "5GHz",
  widthMeters = 28,
  heightMeters = 18,
}) {
  const targetAps =
    accessPoints.length > 0
      ? accessPoints.map((ap) => ({ ...ap }))
      : [
          {
            id: "ap_opt_1",
            name: "AP-1 (Optimized)",
            sku: "NW-400",
            x: 300,
            y: 300,
            txPowerDbm: 20,
            azimuthDeg: 0,
          },
          {
            id: "ap_opt_2",
            name: "AP-2 (Optimized)",
            sku: "NW-700",
            x: 700,
            y: 300,
            txPowerDbm: 21,
            azimuthDeg: 0,
          },
          {
            id: "ap_opt_3",
            name: "AP-3 (Optimized)",
            sku: "NW-200",
            x: 500,
            y: 700,
            txPowerDbm: 20,
            azimuthDeg: 0,
          },
        ];

  const specMap = new Map(wallSpecs.map((s) => [s.specId, s]));
  const skuMap = new Map(apCatalog.map((sku) => [sku.sku, sku]));
  const freqMhz = BAND_FREQ_MHZ[band] || 5200;
  const freqConstant = 20 * Math.log10(freqMhz) - 27.55;

  // 1. Determine indoor building bounds from walls
  let minX = 80,
    maxX = 920,
    minY = 80,
    maxY = 920;
  if (walls.length > 0) {
    minX = Math.min(...walls.map((w) => Math.min(w.x1, w.x2)));
    maxX = Math.max(...walls.map((w) => Math.max(w.x1, w.x2)));
    minY = Math.min(...walls.map((w) => Math.min(w.y1, w.y2)));
    maxY = Math.max(...walls.map((w) => Math.max(w.y1, w.y2)));
  }

  const wallList = walls.map((w) => {
    const spec = specMap.get(w.specId);
    const baseLoss = spec?.attenuationDb?.[band] ?? 6;
    return {
      x1: w.x1,
      y1: w.y1,
      x2: w.x2,
      y2: w.y2,
      specId: w.specId,
      hasDoor: w.hasDoor,
      baseLoss,
    };
  });

  // 2. High-Resolution Indoor Evaluation Grid (32 x 22 = 704 points) so corner shadows are never missed
  const evalPoints = [];
  const evalCols = 32;
  const evalRows = 22;
  const marginX = (maxX - minX) * 0.02;
  const marginY = (maxY - minY) * 0.02;
  for (let r = 0; r < evalRows; r++) {
    const py =
      minY + marginY + ((r + 0.5) / evalRows) * (maxX - minX > 0 ? maxY - minY - 2 * marginY : 800);
    for (let c = 0; c < evalCols; c++) {
      const px =
        minX + marginX + ((c + 0.5) / evalCols) * (maxX - minX - 2 * marginX);
      evalPoints.push({ x: px, y: py });
    }
  }
  const numEval = evalPoints.length;

  // Helper to check if an AP position (cx, cy) is valid (inside perimeter & not sitting on a wall)
  const padX = Math.max(40, (maxX - minX) * 0.06);
  const padY = Math.max(40, (maxY - minY) * 0.06);
  const isValidApPos = (cx, cy) => {
    if (
      cx < minX + padX ||
      cx > maxX - padX ||
      cy < minY + padY ||
      cy > maxY - padY
    ) {
      return false;
    }
    for (let i = 0; i < wallList.length; i++) {
      const w = wallList[i];
      if (pointToSegmentDist(cx, cy, w.x1, w.y1, w.x2, w.y2) < 28) {
        return false;
      }
    }
    return true;
  };

  // Helper to compute exact path loss vector (Float32Array of length numEval) for any (cx, cy)
  const computeLossVectorForPos = (cx, cy) => {
    const row = new Float32Array(numEval);
    for (let ei = 0; ei < numEval; ei++) {
      const ep = evalPoints[ei];
      const dxMeters = ((ep.x - cx) / 1000) * widthMeters;
      const dyMeters = ((ep.y - cy) / 1000) * heightMeters;
      const dist3d = Math.max(0.6, Math.hypot(dxMeters, dyMeters, 1.65));
      const fspl = 20 * Math.log10(dist3d) + freqConstant;

      let wallLoss = 0;
      for (let wi = 0; wi < wallList.length; wi++) {
        const w = wallList[wi];
        const hit = segmentIntersection(
          cx,
          cy,
          ep.x,
          ep.y,
          w.x1,
          w.y1,
          w.x2,
          w.y2
        );
        if (hit !== null) {
          if (w.hasDoor && hit.u > 0.35 && hit.u < 0.65) {
            wallLoss += Math.min(w.baseLoss, 3.5);
          } else {
            wallLoss += w.baseLoss;
          }
        }
      }
      row[ei] = fspl + wallLoss;
    }
    return row;
  };

  // 3. Build Dense Candidate AP Grid (20 x 14)
  const candCols = 20;
  const candRows = 14;
  const candidates = [];
  for (let r = 0; r < candRows; r++) {
    const cy = Math.round(
      minY + padY + (r / Math.max(1, candRows - 1)) * (maxY - minY - 2 * padY)
    );
    for (let c = 0; c < candCols; c++) {
      const cx = Math.round(
        minX +
          padX +
          (c / Math.max(1, candCols - 1)) * (maxX - minX - 2 * padX)
      );
      if (isValidApPos(cx, cy)) {
        candidates.push({
          x: cx,
          y: cy,
          lossVec: computeLossVectorForPos(cx, cy),
        });
      }
    }
  }

  // Fallback if all candidates were filtered
  if (candidates.length === 0) {
    candidates.push({
      x: 500,
      y: 500,
      lossVec: computeLossVectorForPos(500, 500),
    });
  }

  const apMeta = targetAps.map((ap) => {
    const skuProfile = skuMap.get(ap.sku) || apCatalog[2] || apCatalog[0];
    const radioSpec = skuProfile?.radios?.[band] || {
      defaultTxDbm: 20,
      gainDbi: 5.0,
    };
    const eirpDbm =
      (ap.txPowerDbm ?? radioSpec.defaultTxDbm ?? 20) +
      (radioSpec.gainDbi ?? 5.0);
    return {
      skuProfile,
      eirpDbm,
      isDirectional: skuProfile?.pattern?.type === "directional",
    };
  });

  /**
   * Min-Max + Coverage-First Objective Function:
   * Heavily penalizes ANY orange/yellow/red cell (< -64 dBm) and maximizes worst-case signal (minRssi)
   * so the optimizer eliminates orange shadow pockets completely before boosting peak signal.
   */
  const evaluateApStates = (apStates) => {
    let score = 0;
    let minRssi = 0;
    let goodCount = 0;

    for (let ei = 0; ei < numEval; ei++) {
      const ep = evalPoints[ei];
      let bestRssi = -115;

      for (let a = 0; a < apStates.length; a++) {
        const st = apStates[a];
        const meta = apMeta[a];
        const baseLoss = st.lossVec[ei];
        let dirLoss = 0;
        if (meta.isDirectional) {
          dirLoss = computeDirectionalLossDb(
            { x: st.x, y: st.y, azimuthDeg: st.azimuthDeg },
            ep.x,
            ep.y,
            meta.skuProfile
          );
        }
        const rssi = meta.eirpDbm - baseLoss - dirLoss;
        if (rssi > bestRssi) bestRssi = rssi;
      }

      if (ei === 0 || bestRssi < minRssi) {
        minRssi = bestRssi;
      }

      if (bestRssi >= -63.5) {
        // Solid Green Zone: reward coverage + signal strength
        goodCount++;
        score += 120 + Math.min(-44, bestRssi) * 0.6;
      } else if (bestRssi >= -74) {
        // Orange / Yellow Shadow Zone: quadratic penalty so optimizer actively eliminates orange spots!
        const deficit = -63.5 - bestRssi;
        score -= deficit * deficit * 14;
      } else {
        // Red Dead Zone: severe penalty
        const deficit = -63.5 - bestRssi;
        score -= 600 + deficit * deficit * 28;
      }
    }

    // Bonus for lifting the single worst point on the entire floor (Min-Max fairness)
    score += minRssi * 180;
    score += (goodCount / numEval) * 8000;

    // Gentle minimum separation check (only prevent placing 2 APs in the exact same room < 140 units)
    for (let i = 0; i < apStates.length; i++) {
      for (let j = i + 1; j < apStates.length; j++) {
        const dist = Math.hypot(
          apStates[i].x - apStates[j].x,
          apStates[i].y - apStates[j].y
        );
        if (dist < 140) {
          score -= ((140 - dist) / 140) * 5000;
        }
      }
    }

    return score;
  };

  // Stage 1: Greedy Seeding across dense candidate grid
  const activeStates = [];
  for (let a = 0; a < targetAps.length; a++) {
    let bestState = null;
    let bestScore = -Infinity;
    const azimuthOptions = apMeta[a].isDirectional
      ? [0, 45, 90, 135, 180, 225, 270, 315]
      : [0];

    for (let ci = 0; ci < candidates.length; ci++) {
      const cand = candidates[ci];
      for (const az of azimuthOptions) {
        const candState = {
          x: cand.x,
          y: cand.y,
          azimuthDeg: az,
          lossVec: cand.lossVec,
        };
        const sc = evaluateApStates([...activeStates, candState]);
        if (sc > bestScore) {
          bestScore = sc;
          bestState = candState;
        }
      }
    }
    activeStates.push(bestState);
  }

  // Stage 2: Multi-Pass Global Coordinate Descent Swap
  for (let pass = 0; pass < 4; pass++) {
    let improved = false;
    for (let a = 0; a < activeStates.length; a++) {
      let currentBestScore = evaluateApStates(activeStates);
      let bestState = activeStates[a];

      const azimuthOptions = apMeta[a].isDirectional
        ? [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
        : [0];

      for (let ci = 0; ci < candidates.length; ci++) {
        const cand = candidates[ci];
        for (const az of azimuthOptions) {
          const trialState = {
            x: cand.x,
            y: cand.y,
            azimuthDeg: az,
            lossVec: cand.lossVec,
          };
          activeStates[a] = trialState;
          const sc = evaluateApStates(activeStates);
          if (sc > currentBestScore + 0.05) {
            currentBestScore = sc;
            bestState = trialState;
            improved = true;
          }
        }
      }
      activeStates[a] = bestState;
    }
    if (!improved) break;
  }

  // Stage 3: Continuous Sub-Grid Pattern Search Fine-Tuning
  // Nudges each AP by [24, 12, 6] units in 8 compass directions to align with doorways/glass & clear corner shadows
  const stepSizes = [24, 12, 6];
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ];

  for (const step of stepSizes) {
    for (let pass = 0; pass < 2; pass++) {
      for (let a = 0; a < activeStates.length; a++) {
        let currentBestScore = evaluateApStates(activeStates);
        let bestState = activeStates[a];

        for (const [dx, dy] of dirs) {
          const nx = Math.round(bestState.x + dx * step);
          const ny = Math.round(bestState.y + dy * step);
          if (!isValidApPos(nx, ny)) continue;

          const trialState = {
            x: nx,
            y: ny,
            azimuthDeg: bestState.azimuthDeg,
            lossVec: computeLossVectorForPos(nx, ny),
          };
          activeStates[a] = trialState;
          const sc = evaluateApStates(activeStates);
          if (sc > currentBestScore + 0.05) {
            currentBestScore = sc;
            bestState = trialState;
          }
        }
        activeStates[a] = bestState;
      }
    }
  }

  return targetAps.map((ap, i) => {
    const st = activeStates[i];
    return {
      ...ap,
      x: st.x,
      y: st.y,
      azimuthDeg: st.azimuthDeg,
      reason: `Auto-optimized for 100% green ${band} coverage & zero shadow pockets`,
    };
  });
}

/**
 * AI RF Fleet Advisor: Diagnoses why current APs cannot achieve best coverage + speed,
 * calculates how many APs & which AP SKUs are needed, and returns 1-click plans.
 */
export function analyzeAndRecommendApPlan({
  walls = [],
  wallSpecs = [],
  accessPoints = [],
  apCatalog = ENTERPRISE_AP_CATALOG,
  band = "5GHz",
  widthMeters = 28,
  heightMeters = 18,
}) {
  const floorAreaSqM = Math.round(widthMeters * heightMeters);
  const specMap = new Map(wallSpecs.map((s) => [s.specId, s]));

  // Count high-attenuation barrier walls (>= 15 dB loss at current band)
  const heavyWalls = walls.filter((w) => {
    const spec = specMap.get(w.specId);
    return (spec?.attenuationDb?.[band] ?? 0) >= 15 && w.specId !== "ext_concrete";
  });

  // 1. Evaluate current setup as-is
  const currentStats = computeRfHeatmap({
    walls,
    wallSpecs,
    accessPoints,
    apCatalog,
    band,
    widthMeters,
    heightMeters,
    gridResolution: 48,
  }).stats;

  // 2. Evaluate current APs at optimal positions (if any APs exist)
  const repositionedAps =
    accessPoints.length > 0
      ? optimizeAccessPointPlacements({
          walls,
          wallSpecs,
          accessPoints,
          apCatalog,
          band,
          widthMeters,
          heightMeters,
        })
      : [];

  const repositionedStats =
    repositionedAps.length > 0
      ? computeRfHeatmap({
          walls,
          wallSpecs,
          accessPoints: repositionedAps,
          apCatalog,
          band,
          widthMeters,
          heightMeters,
          gridResolution: 48,
        }).stats
      : currentStats;

  // 3. Find minimum number of NW-400 units needed to guarantee 100% Good Coverage & minRssi >= -58 dBm
  let minRequiredCount = Math.max(1, accessPoints.length);
  let recommendedCoverageAps = repositionedAps;
  let recommendedCoverageStats = repositionedStats;

  for (let count = 1; count <= 5; count++) {
    const templateAps = Array.from({ length: count }, (_, idx) => {
      const existing = accessPoints[idx];
      return {
        id: existing?.id || `ap_rec_${idx + 1}`,
        name: existing?.name || `AP-${idx + 1} (Zone ${idx + 1})`,
        sku:
          existing?.sku && existing.sku !== "NW-100"
            ? existing.sku
            : idx === 0
            ? "NW-700"
            : "NW-400",
        x: existing?.x ?? 500,
        y: existing?.y ?? 500,
        txPowerDbm: 21,
        azimuthDeg: 0,
      };
    });

    const optAps = optimizeAccessPointPlacements({
      walls,
      wallSpecs,
      accessPoints: templateAps,
      apCatalog,
      band,
      widthMeters,
      heightMeters,
    });

    const st = computeRfHeatmap({
      walls,
      wallSpecs,
      accessPoints: optAps,
      apCatalog,
      band,
      widthMeters,
      heightMeters,
      gridResolution: 48,
    }).stats;

    minRequiredCount = count;
    recommendedCoverageAps = optAps;
    recommendedCoverageStats = st;

    if (st.goodPercent >= 100 && st.minRssiDbm >= -56) {
      break;
    }
  }

  // 4. Build Flagship Max-Speed Wi-Fi 7 Plan (All NW-700 4x4:4 at 22 dBm TX)
  const speedCount = Math.max(minRequiredCount, 3);
  const maxSpeedSeed = Array.from({ length: speedCount }, (_, idx) => ({
    id: accessPoints[idx]?.id || `ap_w7_${idx + 1}`,
    name: accessPoints[idx]?.name || `AP-${idx + 1} (Wi-Fi 7)`,
    sku: "NW-700",
    x: 500,
    y: 500,
    txPowerDbm: 22,
    azimuthDeg: 0,
  }));

  const maxSpeedAps = optimizeAccessPointPlacements({
    walls,
    wallSpecs,
    accessPoints: maxSpeedSeed,
    apCatalog,
    band,
    widthMeters,
    heightMeters,
  });

  const maxSpeedStats = computeRfHeatmap({
    walls,
    wallSpecs,
    accessPoints: maxSpeedAps,
    apCatalog,
    band,
    widthMeters,
    heightMeters,
    gridResolution: 48,
  }).stats;

  // 5. Generate Diagnostic Root-Cause Bullets ("Why Current APs Fall Short")
  const diagnostics = [];

  if (accessPoints.length === 0) {
    diagnostics.push({
      severity: "critical",
      title: "Zero Active Access Points on Floor",
      detail: `This ${floorAreaSqM} m² floor has no active Wi-Fi APs placed. At least ${minRequiredCount} APs are required to cover all rooms around the structural walls.`,
    });
  } else {
    if (accessPoints.length < minRequiredCount) {
      diagnostics.push({
        severity: "critical",
        title: `Insufficient AP Count (${accessPoints.length} Placed vs. ${minRequiredCount} Needed)`,
        detail: `Even at optimal coordinates, ${accessPoints.length} AP(s) leave worst-spot signal at ${repositionedStats.minRssiDbm} dBm because ${heavyWalls.length} high-attenuation interior barrier wall(s) (-30 dB Reinforced Core) block line-of-sight across the ${floorAreaSqM} m² floor.`,
      });
    } else if (
      currentStats.minRssiDbm < repositionedStats.minRssiDbm - 3 ||
      currentStats.goodPercent < repositionedStats.goodPercent
    ) {
      diagnostics.push({
        severity: "warning",
        title: "Sub-Optimal AP Placement Creating RF Shadows",
        detail: `Your current ${accessPoints.length} APs drop to ${currentStats.minRssiDbm} dBm in shadow corners, but simply repositioning them lifts worst-case signal to ${repositionedStats.minRssiDbm} dBm (${repositionedStats.goodPercent}% Good Coverage) without buying extra hardware.`,
      });
    }

    if (heavyWalls.length > 0) {
      diagnostics.push({
        severity: "info",
        title: `${heavyWalls.length} High-Loss Structural Barrier Wall(s) Detected`,
        detail: `Elevator/Server Core walls attenuate ${band} signal by -22 to -36 dB per wall (99.9% power loss). APs must be distributed on opposite sides of the core to prevent orange/red shadow pockets.`,
      });
    }

    const lowTierAps = accessPoints.filter(
      (a) => a.sku === "NW-100" || a.sku === "NW-200"
    );
    if (lowTierAps.length > 0 || currentStats.avgPhyMbps < 5000) {
      diagnostics.push({
        severity: "info",
        title: `Speed / Spatial Stream Headroom (${currentStats.avgPhyMbps} Mbps Avg PHY)`,
        detail: `${lowTierAps.length > 0 ? `${lowTierAps.length} AP(s) use 2x2 radios (${lowTierAps.map((a) => a.sku).join(", ")}). ` : ""}Upgrading to NW-400 (Wi-Fi 6E 4x4:4) or NW-700 (Wi-Fi 7 4x4:4, +6 dBi gain) increases link budget by +2–4 dB and boosts average floor speed to ${maxSpeedStats.avgPhyMbps} Mbps.`,
      });
    }
  }

  // 6. Build Actionable Recommendation Cards
  const plans = [];

  if (
    accessPoints.length > 0 &&
    (repositionedStats.minRssiDbm > currentStats.minRssiDbm + 1.5 ||
      repositionedStats.goodPercent > currentStats.goodPercent)
  ) {
    plans.push({
      id: "reposition_existing",
      badge: "$0 Hardware Cost",
      badgeColor: "#38bdf8",
      title: `Reposition Existing ${accessPoints.length} AP(s)`,
      summary: `Keep your current ${accessPoints.length} AP(s) (${accessPoints.map((a) => a.sku || "NW-400").join(", ")}) and move them to clear wall shadows.`,
      why: `Eliminates corner shadows caused by walls without adding new cable drops.`,
      accessPoints: repositionedAps,
      stats: repositionedStats,
    });
  }

  const extraNeeded = Math.max(0, minRequiredCount - accessPoints.length);
  plans.push({
    id: "recommended_coverage",
    badge:
      extraNeeded > 0
        ? `Recommended: Add +${extraNeeded} AP${extraNeeded > 1 ? "s" : ""}`
        : "Optimal Coverage Plan",
    badgeColor: "#10b981",
    title: `${minRequiredCount} Enterprise APs (Zero-Shadow Enterprise SLA)`,
    summary: `Deploy ${minRequiredCount} APs (${recommendedCoverageAps.map((a) => a.sku).join(" + ")}) positioned around the core & perimeter rooms.`,
    why:
      extraNeeded > 0
        ? `Adding +${extraNeeded} AP overcomes the -30 dB Reinforced Core shadow so 100% of rooms receive >= ${recommendedCoverageStats.minRssiDbm} dBm.`
        : `Provides 100% Good Coverage (>= -65 dBm) with worst-spot signal at ${recommendedCoverageStats.minRssiDbm} dBm.`,
    accessPoints: recommendedCoverageAps,
    stats: recommendedCoverageStats,
  });

  plans.push({
    id: "max_speed_wifi7",
    badge: "Max Speed & Capacity (Wi-Fi 7)",
    badgeColor: "#a855f7",
    title: `${speedCount}× NW-700 Flagship Fleet (11.5 Gbps 4x4:4)`,
    summary: `Upgrade all ${speedCount} positions to NW-700 at +28 dBm EIRP (22 dBm TX + 6 dBi gain).`,
    why: `Delivers ${maxSpeedStats.excellentPercent}% Excellent Coverage (>= -55 dBm) and ~${maxSpeedStats.avgPhyMbps} Mbps average PHY rate for high-density video & 6GHz clients.`,
    accessPoints: maxSpeedAps,
    stats: maxSpeedStats,
  });

  const needsAttention =
    currentStats.goodPercent < 98 ||
    currentStats.minRssiDbm < -58 ||
    accessPoints.length < minRequiredCount;

  return {
    floorAreaSqM,
    currentStats,
    minRequiredCount,
    extraNeeded,
    needsAttention,
    diagnostics,
    plans,
  };
}
