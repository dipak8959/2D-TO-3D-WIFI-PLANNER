/**
 * Floor/Ceiling Slab RF Attenuation Profiles for Multi-Story Buildings (COST-231 MWF)
 */
export const FLOOR_SLAB_SPECS = [
  {
    slabId: "slab_wood",
    name: "Wood Joist / Light Framing",
    attenuationDb: { "2.4GHz": 6, "5GHz": 9, "6GHz": 11 },
  },
  {
    slabId: "slab_concrete",
    name: "Concrete Deck (150mm)",
    attenuationDb: { "2.4GHz": 14, "5GHz": 20, "6GHz": 24 },
  },
  {
    slabId: "slab_reinforced",
    name: "Reinforced Steel-Concrete (250mm)",
    attenuationDb: { "2.4GHz": 20, "5GHz": 28, "6GHz": 34 },
  },
  {
    slabId: "slab_atrium",
    name: "Open Atrium / Mezzanine",
    attenuationDb: { "2.4GHz": 0, "5GHz": 0, "6GHz": 0 },
  },
];

/**
 * Minimal Parametric Enterprise Access Point Catalog (~250 bytes per SKU)
 * Used by the client-side COST-231 Multi-Wall RF engine for accurate EIRP & directional beam modeling.
 */
export const ENTERPRISE_AP_CATALOG = [
  {
    sku: "NW-100",
    name: "NovaWave 100 (Wi-Fi 6E 2x2 Omni)",
    mountType: "ceiling",
    defaultHeightM: 2.7,
    maxPhyMbps: 2400,
    radios: {
      "2.4GHz": { defaultTxDbm: 17, maxTxDbm: 20, gainDbi: 3.0 },
      "5GHz": { defaultTxDbm: 19, maxTxDbm: 22, gainDbi: 4.0 },
      "6GHz": { defaultTxDbm: 19, maxTxDbm: 21, gainDbi: 4.5 },
    },
    pattern: {
      type: "omni",
      horizontalBeamwidthDeg: 360,
      frontToBackRatioDb: 0,
    },
  },
  {
    sku: "NW-200",
    name: "NovaWave 200 (Wi-Fi 6E Tri-Radio Omni)",
    mountType: "ceiling",
    defaultHeightM: 2.7,
    maxPhyMbps: 3600,
    radios: {
      "2.4GHz": { defaultTxDbm: 18, maxTxDbm: 21, gainDbi: 3.5 },
      "5GHz": { defaultTxDbm: 20, maxTxDbm: 23, gainDbi: 5.0 },
      "6GHz": { defaultTxDbm: 20, maxTxDbm: 22, gainDbi: 5.0 },
    },
    pattern: {
      type: "omni",
      horizontalBeamwidthDeg: 360,
      frontToBackRatioDb: 0,
    },
  },
  {
    sku: "NW-400",
    name: "NovaWave 400 (Wi-Fi 6E 4x4:4 High-Density)",
    mountType: "ceiling",
    defaultHeightM: 2.8,
    maxPhyMbps: 4800,
    radios: {
      "2.4GHz": { defaultTxDbm: 19, maxTxDbm: 22, gainDbi: 4.0 },
      "5GHz": { defaultTxDbm: 21, maxTxDbm: 24, gainDbi: 5.5 },
      "6GHz": { defaultTxDbm: 21, maxTxDbm: 23, gainDbi: 5.5 },
    },
    pattern: {
      type: "omni",
      horizontalBeamwidthDeg: 360,
      frontToBackRatioDb: 0,
    },
  },
  {
    sku: "NW-700",
    name: "NovaWave 700 (Wi-Fi 7 4x4:4 Flagship)",
    mountType: "ceiling",
    defaultHeightM: 2.8,
    maxPhyMbps: 11500,
    radios: {
      "2.4GHz": { defaultTxDbm: 19, maxTxDbm: 22, gainDbi: 4.5 },
      "5GHz": { defaultTxDbm: 22, maxTxDbm: 25, gainDbi: 6.0 },
      "6GHz": { defaultTxDbm: 22, maxTxDbm: 24, gainDbi: 6.0 },
    },
    pattern: {
      type: "omni",
      horizontalBeamwidthDeg: 360,
      frontToBackRatioDb: 0,
    },
  },
  {
    sku: "NB-60D",
    name: "NovaBeam 60D (60° Directional Sector)",
    mountType: "directional",
    defaultHeightM: 3.5,
    maxPhyMbps: 4800,
    radios: {
      "2.4GHz": { defaultTxDbm: 20, maxTxDbm: 22, gainDbi: 7.0 },
      "5GHz": { defaultTxDbm: 22, maxTxDbm: 25, gainDbi: 8.5 },
      "6GHz": { defaultTxDbm: 21, maxTxDbm: 24, gainDbi: 8.0 },
    },
    pattern: {
      type: "directional",
      horizontalBeamwidthDeg: 60,
      frontToBackRatioDb: 18,
    },
  },
];

/**
 * Default Enterprise Custom Wall Specifications Catalog
 * Customers can edit thickness, height, and RF dB attenuation or add their own specs.
 * Gemini Vision reads these specs and automatically maps 2D floor plan walls to them.
 */
export const DEFAULT_CUSTOM_WALL_SPECS = [
  {
    specId: "ext_concrete",
    name: "Exterior Concrete / Brick",
    thicknessM: 0.26,
    heightM: 3.2,
    attenuationDb: { "2.4GHz": 14, "5GHz": 20, "6GHz": 24 },
    color: "#475569",
    opacity3D: 0.96,
    visualCues:
      "Thick outer perimeter walls enclosing the building footprint (dark solid thick line).",
  },
  {
    specId: "core_reinforced",
    name: "Elevator / Server Core (Reinforced)",
    thicknessM: 0.32,
    heightM: 3.2,
    attenuationDb: { "2.4GHz": 22, "5GHz": 30, "6GHz": 36 },
    color: "#dc2626",
    opacity3D: 0.96,
    visualCues:
      "Very thick or hatched walls enclosing Elevator Shafts, Stairwells, MDF/Server Rooms, or Restroom wet walls.",
  },
  {
    specId: "int_drywall",
    name: "Interior Drywall Partition",
    thicknessM: 0.12,
    heightM: 3.0,
    attenuationDb: { "2.4GHz": 3, "5GHz": 5, "6GHz": 6 },
    color: "#3b82f6",
    opacity3D: 0.9,
    visualCues:
      "Standard medium/thin single-line interior walls separating offices, rooms, and corridors.",
  },
  {
    specId: "int_glass",
    name: "Glass Partition / Storefront",
    thicknessM: 0.06,
    heightM: 3.0,
    attenuationDb: { "2.4GHz": 2, "5GHz": 3.5, "6GHz": 4.5 },
    color: "#06b6d4",
    opacity3D: 0.38,
    visualCues:
      "Double-thin cyan/gray lines or dashed glazed walls, typically on Conference Rooms, Executive Offices, or Lobby fronts.",
  },
];

/**
 * Sample Floor Plan Presets:
 * 1. "tech_hq": Enterprise Office Floor Plan (28m x 18m)
 */
export const SAMPLE_FLOOR_PLANS = {
  tech_hq: {
    id: "tech_hq",
    title: "Enterprise Tech Office HQ (28m × 18m)",
    estimatedWidthMeters: 28,
    estimatedHeightMeters: 18,
    scaleReasoning:
      "Calibrated from architectural dimension callout (28.0m × 18.0m) and 0.9m standard doorways.",
    rooms: [
      { name: "OPEN WORKSPACE", x: 310, y: 270, roomType: "office" },
      { name: "BOARDROOM (GLASS)", x: 740, y: 250, roomType: "meeting" },
      { name: "ELEVATOR & STAIR CORE", x: 515, y: 510, roomType: "core" },
      { name: "MDF / SERVER ROOM", x: 200, y: 745, roomType: "core" },
      { name: "EXEC OFFICE 1", x: 500, y: 760, roomType: "office" },
      { name: "EXEC OFFICE 2", x: 770, y: 760, roomType: "office" },
      { name: "RECEPTION & LOUNGE", x: 800, y: 515, roomType: "reception" },
    ],
    walls: [
      // Outer Perimeter (Exterior Concrete)
      {
        id: "w_ext_top",
        x1: 70,
        y1: 80,
        x2: 930,
        y2: 80,
        specId: "ext_concrete",
        confidence: 0.98,
        hasDoor: false,
        reason: "Outer building north perimeter thick wall -> Exterior Concrete",
      },
      {
        id: "w_ext_right",
        x1: 930,
        y1: 80,
        x2: 930,
        y2: 920,
        specId: "ext_concrete",
        confidence: 0.98,
        hasDoor: true,
        reason: "Outer building east perimeter with main entrance -> Exterior Concrete",
      },
      {
        id: "w_ext_bottom",
        x1: 70,
        y1: 920,
        x2: 930,
        y2: 920,
        specId: "ext_concrete",
        confidence: 0.98,
        hasDoor: false,
        reason: "Outer building south perimeter thick wall -> Exterior Concrete",
      },
      {
        id: "w_ext_left",
        x1: 70,
        y1: 80,
        x2: 70,
        y2: 920,
        specId: "ext_concrete",
        confidence: 0.98,
        hasDoor: false,
        reason: "Outer building west perimeter thick wall -> Exterior Concrete",
      },

      // Boardroom Glass Walls (Top Right)
      {
        id: "w_board_left",
        x1: 560,
        y1: 80,
        x2: 560,
        y2: 400,
        specId: "int_glass",
        confidence: 0.91,
        hasDoor: true,
        reason: "Double-line glazed partition separating Boardroom from Open Workspace",
      },
      {
        id: "w_board_bottom",
        x1: 560,
        y1: 400,
        x2: 930,
        y2: 400,
        specId: "int_glass",
        confidence: 0.93,
        hasDoor: true,
        reason: "Acoustic glass storefront along Boardroom corridor side",
      },

      // Central Elevator & Stairwell Core (Reinforced Concrete)
      {
        id: "w_core_top",
        x1: 400,
        y1: 420,
        x2: 630,
        y2: 420,
        specId: "core_reinforced",
        confidence: 0.96,
        hasDoor: false,
        reason: "Heavy hatched structural wall around Elevator & Stair Core",
      },
      {
        id: "w_core_bottom",
        x1: 400,
        y1: 600,
        x2: 630,
        y2: 600,
        specId: "core_reinforced",
        confidence: 0.96,
        hasDoor: true,
        reason: "Elevator lobby shaft wall -> Reinforced Core (30 dB @ 5GHz)",
      },
      {
        id: "w_core_left",
        x1: 400,
        y1: 420,
        x2: 400,
        y2: 600,
        specId: "core_reinforced",
        confidence: 0.95,
        hasDoor: false,
        reason: "West structural shear wall of Elevator & Stair Core",
      },
      {
        id: "w_core_right",
        x1: 630,
        y1: 420,
        x2: 630,
        y2: 600,
        specId: "core_reinforced",
        confidence: 0.95,
        hasDoor: true,
        reason: "East stairwell fire-rated wall -> Reinforced Core",
      },

      // MDF / Server Room (Bottom Left - High Attenuation + Low Confidence on East Wall for demo review)
      {
        id: "w_mdf_top",
        x1: 70,
        y1: 600,
        x2: 340,
        y2: 600,
        specId: "core_reinforced",
        confidence: 0.89,
        hasDoor: true,
        reason: "Fire-rated partition enclosing MDF / Server Room",
      },
      {
        id: "w_mdf_right",
        x1: 340,
        y1: 600,
        x2: 340,
        y2: 920,
        specId: "int_drywall",
        confidence: 0.64,
        hasDoor: false,
        reason: "Ambiguous thickness between MDF Server Room & Exec Office (Review suggested)",
      },

      // Bottom Executive Offices (Drywall + Glass Corridor Fronts)
      {
        id: "w_exec1_top",
        x1: 340,
        y1: 640,
        x2: 640,
        y2: 640,
        specId: "int_glass",
        confidence: 0.88,
        hasDoor: true,
        reason: "Glazed office front facing central corridor",
      },
      {
        id: "w_exec2_top",
        x1: 640,
        y1: 640,
        x2: 930,
        y2: 640,
        specId: "int_glass",
        confidence: 0.87,
        hasDoor: true,
        reason: "Glazed office front for Exec Office 2",
      },
      {
        id: "w_exec_divider",
        x1: 640,
        y1: 640,
        x2: 640,
        y2: 920,
        specId: "int_drywall",
        confidence: 0.94,
        hasDoor: false,
        reason: "Standard interior drywall stud partition between Exec Office 1 & 2",
      },
    ],
    recommendedAccessPoints: [
      {
        id: "ap_1",
        name: "AP-1 (Open Office)",
        sku: "NW-400",
        x: 270,
        y: 280,
        txPowerDbm: 20,
        azimuthDeg: 0,
        reason: "Covers high-density Open Workspace with unobstructed line-of-sight.",
      },
      {
        id: "ap_2",
        name: "AP-2 (Boardroom)",
        sku: "NW-700",
        x: 750,
        y: 260,
        txPowerDbm: 21,
        azimuthDeg: 0,
        reason: "Flagship Wi-Fi 7 NovaWave 700 provides high-capacity 6GHz in Boardroom and penetrates glass wall into Reception.",
      },
      {
        id: "ap_3",
        name: "AP-3 (South Corridor)",
        sku: "NW-200",
        x: 620,
        y: 740,
        txPowerDbm: 20,
        azimuthDeg: 0,
        reason: "Placed south of the reinforced Elevator Core to eliminate its RF shadow in Executive Offices.",
      },
    ],
  },
};

/**
 * Renders a crisp architectural 2D CAD floor plan onto an HTML5 Canvas and returns a base64 PNG data URL.
 * This image is both displayed in the 2D/3D canvas AND sent to Gemini Vision when clicking "Analyze with Gemini Vision".
 */
export function renderArchitecturalFloorPlanPng(plan = SAMPLE_FLOOR_PLANS.tech_hq) {
  const width = 1200;
  const height = 800;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // Blueprint / CAD paper background
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const sx = (nx) => (nx / 1000) * width;
  const sy = (ny) => (ny / 1000) * height;

  // Draw subtle zone fills for core/rooms
  ctx.fillStyle = "rgba(226, 232, 240, 0.5)";
  ctx.fillRect(sx(400), sy(420), sx(230), sy(180)); // Elevator core shading
  ctx.fillStyle = "rgba(241, 245, 249, 0.65)";
  ctx.fillRect(sx(70), sy(600), sx(270), sy(320)); // MDF shading

  // Draw architectural walls according to their type so Gemini Vision can visually distinguish them
  plan.walls.forEach((w) => {
    const x1 = sx(w.x1);
    const y1 = sy(w.y1);
    const x2 = sx(w.x2);
    const y2 = sy(w.y2);

    ctx.save();
    if (w.specId === "ext_concrete") {
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 14;
      ctx.lineCap = "square";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    } else if (w.specId === "core_reinforced") {
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 16;
      ctx.lineCap = "square";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 8;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    } else if (w.specId === "int_glass") {
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([12, 5]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    } else {
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 7;
      ctx.lineCap = "square";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    if (w.hasDoor) {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const doorRadius = 26;

      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 18;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(
        mx - Math.cos(angle) * (doorRadius * 0.55),
        my - Math.sin(angle) * (doorRadius * 0.55)
      );
      ctx.lineTo(
        mx + Math.cos(angle) * (doorRadius * 0.55),
        my + Math.sin(angle) * (doorRadius * 0.55)
      );
      ctx.stroke();

      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(mx, my, doorRadius * 0.8, angle, angle + Math.PI / 2);
      ctx.stroke();
    }

    ctx.restore();
  });

  // Draw room labels and architectural notes
  ctx.fillStyle = "#1e293b";
  ctx.font = "bold 14px Inter, Segoe UI, sans-serif";
  ctx.textAlign = "center";
  plan.rooms.forEach((r) => {
    const rx = sx(r.x);
    const ry = sy(r.y);
    ctx.fillStyle = "rgba(248, 250, 252, 0.85)";
    const textW = ctx.measureText(r.name).width + 16;
    ctx.fillRect(rx - textW / 2, ry - 12, textW, 24);
    ctx.fillStyle = "#0f172a";
    ctx.fillText(r.name, rx, ry + 5);
  });

  ctx.strokeStyle = "#475569";
  ctx.fillStyle = "#334155";
  ctx.font = "bold 13px monospace";
  ctx.fillText(
    `SCALE: ${plan.estimatedWidthMeters}.0m × ${plan.estimatedHeightMeters}.0m  |  DOOR = 0.9m`,
    width / 2,
    42
  );

  return canvas.toDataURL("image/png");
}
