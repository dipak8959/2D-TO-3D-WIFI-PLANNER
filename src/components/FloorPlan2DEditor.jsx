import React, { useEffect, useRef, useState } from "react";
import { probeRfAtPoint } from "../services/rfPropagationEngine.js";
import { ENTERPRISE_AP_CATALOG } from "../services/sampleFloorPlans.js";
import RfCursorTooltip from "./RfCursorTooltip.jsx";

/**
 * Interactive 2D SVG + Canvas Floor Plan Editor
 * - Displays live Cursor RF Signal Probe Tooltip + visual Line-of-Sight ray from serving AP
 * - Allows clicking walls to override Custom Wall Specs or toggle doorways
 * - Supports dragging wall vertices or drawing new walls
 * - Supports dragging Wi-Fi Access Points and visualizing directional beams
 */
export default function FloorPlan2DEditor({
  walls,
  wallSpecs,
  accessPoints,
  otherFloors = [],
  currentFloorIndex = 0,
  currentElevationM = 0,
  slabAttenuationDb = 20,
  apCatalog = ENTERPRISE_AP_CATALOG,
  rfBand = "5GHz",
  widthMeters = 28,
  heightMeters = 18,
  rooms,
  floorPlanDataUrl,
  heatmapDataUrl,
  showHeatmap,
  selectedWallId,
  onSelectWall,
  onUpdateWall,
  onAddWall,
  onUpdateAp,
  onAddAp,
  onDeleteAp,
  activeTool = "select",
  defaultDrawSpecId = "int_drywall",
}) {
  const svgRef = useRef(null);
  const [dragState, setDragState] = useState(null);
  const [draftWall, setDraftWall] = useState(null);
  const [cursorProbe, setCursorProbe] = useState(null);
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, w: 1000, h: 1000 });
  const viewBoxRef = useRef(viewBox);
  viewBoxRef.current = viewBox;

  const specMap = new Map(wallSpecs.map((s) => [s.specId, s]));
  const skuMap = new Map(apCatalog.map((s) => [s.sku, s]));

  const clampViewBox = (x, y, w, h) => {
    const cw = Math.max(160, Math.min(1000, w));
    const ch = Math.max(160, Math.min(1000, h));
    const cx = Math.max(0, Math.min(1000 - cw, x));
    const cy = Math.max(0, Math.min(1000 - ch, y));
    return { x: cx, y: cy, w: cw, h: ch };
  };

  const applyZoom = (factor, anchorNormX = null, anchorNormY = null) => {
    setViewBox((prev) => {
      const nextW = Math.max(160, Math.min(1000, prev.w * factor));
      const nextH = nextW;
      const ax = anchorNormX ?? prev.x + prev.w / 2;
      const ay = anchorNormY ?? prev.y + prev.h / 2;
      const ratioX = (ax - prev.x) / prev.w;
      const ratioY = (ay - prev.y) / prev.h;
      return clampViewBox(ax - ratioX * nextW, ay - ratioY * nextH, nextW, nextH);
    });
  };

  // Scroll-wheel zoom toward mouse cursor
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e) => {
      e.preventDefault();
      const rect = svg.getBoundingClientRect();
      const vb = viewBoxRef.current;
      const anchorX = vb.x + ((e.clientX - rect.left) / rect.width) * vb.w;
      const anchorY = vb.y + ((e.clientY - rect.top) / rect.height) * vb.h;
      const factor = e.deltaY > 0 ? 1.15 : 0.87;
      applyZoom(factor, anchorX, anchorY);
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, []);

  // Convert mouse event to normalized 0-1000 floor plan coordinates (respecting zoom/pan viewBox)
  const getNormalizedCoords = (e, snapEndpoints = true) => {
    const svg = svgRef.current;
    if (!svg) return { x: 500, y: 500 };
    const rect = svg.getBoundingClientRect();
    const vb = viewBoxRef.current;
    const rawX = vb.x + ((e.clientX - rect.left) / rect.width) * vb.w;
    const rawY = vb.y + ((e.clientY - rect.top) / rect.height) * vb.h;
    const x = Math.max(0, Math.min(1000, Math.round(rawX)));
    const y = Math.max(0, Math.min(1000, Math.round(rawY)));

    if (snapEndpoints) {
      const snapRadius = Math.max(6, Math.round(14 * (vb.w / 1000)));
      for (const w of walls) {
        if (dragState?.wallId === w.id) continue;
        if (Math.hypot(x - w.x1, y - w.y1) <= snapRadius) return { x: w.x1, y: w.y1 };
        if (Math.hypot(x - w.x2, y - w.y2) <= snapRadius) return { x: w.x2, y: w.y2 };
      }
    }
    return { x, y };
  };

  const handleSvgPointerDown = (e) => {
    // Middle-click, right-click, Shift+drag, or dragging empty canvas while zoomed in -> Pan
    const isPanGesture =
      e.button === 1 ||
      e.button === 2 ||
      e.shiftKey ||
      (activeTool === "select" &&
        viewBox.w < 999 &&
        (e.target === svgRef.current || e.target.tagName === "image"));

    if (isPanGesture) {
      e.preventDefault();
      setDragState({
        type: "pan",
        startClientX: e.clientX,
        startClientY: e.clientY,
        startVb: { ...viewBox },
        moved: false,
      });
      return;
    }

    const pt = getNormalizedCoords(e);

    if (activeTool === "add_ap") {
      onAddAp?.({
        id: `ap_${Date.now()}`,
        name: `AP-${(accessPoints?.length || 0) + 1}`,
        sku: "AP5010",
        x: pt.x,
        y: pt.y,
        txPowerDbm: 20,
        azimuthDeg: 0,
        reason: "Manually placed by user",
      });
      return;
    }

    if (activeTool === "draw_wall") {
      setDraftWall({ x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y });
      return;
    }

    if (e.target === svgRef.current || e.target.tagName === "image") {
      onSelectWall?.(null);
    }
  };

  const handleSvgPointerMove = (e) => {
    if (dragState?.type === "pan") {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const dxNorm = ((e.clientX - dragState.startClientX) / rect.width) * dragState.startVb.w;
      const dyNorm = ((e.clientY - dragState.startClientY) / rect.height) * dragState.startVb.h;
      if (Math.hypot(e.clientX - dragState.startClientX, e.clientY - dragState.startClientY) > 4) {
        dragState.moved = true;
      }
      setViewBox(
        clampViewBox(
          dragState.startVb.x - dxNorm,
          dragState.startVb.y - dyNorm,
          dragState.startVb.w,
          dragState.startVb.h
        )
      );
      setCursorProbe(null);
      return;
    }

    const rawPt = getNormalizedCoords(e, false);

    // Update live RF cursor probe tooltip (including inter-floor bleed)
    const probe = probeRfAtPoint({
      normX: rawPt.x,
      normY: rawPt.y,
      walls,
      wallSpecs,
      accessPoints,
      otherFloors,
      currentFloorIndex,
      currentElevationM,
      slabAttenuationDb,
      apCatalog,
      band: rfBand,
      widthMeters,
      heightMeters,
    });
    if (probe) {
      setCursorProbe({
        probe,
        screenX: e.clientX,
        screenY: e.clientY,
      });
    } else {
      setCursorProbe(null);
    }

    if (draftWall) {
      const pt = getNormalizedCoords(e, true);
      let x2 = pt.x;
      let y2 = pt.y;
      if (Math.abs(x2 - draftWall.x1) < 16) x2 = draftWall.x1;
      if (Math.abs(y2 - draftWall.y1) < 16) y2 = draftWall.y1;
      setDraftWall((prev) => ({ ...prev, x2, y2 }));
      return;
    }

    if (!dragState) return;
    const pt = getNormalizedCoords(e, dragState.type === "vertex");

    if (dragState.type === "ap") {
      onUpdateAp?.(dragState.apId, { x: pt.x, y: pt.y });
    } else if (dragState.type === "vertex") {
      const wall = walls.find((w) => w.id === dragState.wallId);
      if (!wall) return;
      if (dragState.endpoint === 1) {
        onUpdateWall?.(wall.id, { x1: pt.x, y1: pt.y });
      } else {
        onUpdateWall?.(wall.id, { x2: pt.x, y2: pt.y });
      }
    }
  };

  const handleSvgPointerUp = () => {
    if (draftWall) {
      const len = Math.hypot(
        draftWall.x2 - draftWall.x1,
        draftWall.y2 - draftWall.y1
      );
      if (len >= 20) {
        onAddWall?.({
          id: `wall_user_${Date.now()}`,
          x1: draftWall.x1,
          y1: draftWall.y1,
          x2: draftWall.x2,
          y2: draftWall.y2,
          specId: defaultDrawSpecId,
          confidence: 1.0,
          hasDoor: false,
          reason: "Manually drawn by user",
        });
      }
      setDraftWall(null);
    }
    if (dragState?.type === "pan" && !dragState.moved) {
      onSelectWall?.(null);
    }
    setDragState(null);
  };

  const activeProbe = cursorProbe?.probe;
  const zoomPercent = Math.round((1000 / viewBox.w) * 100);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: "#090d16",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {/* Top-Right 2D Zoom Controls */}
      <div
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          gap: 4,
          background: "rgba(15, 23, 42, 0.9)",
          backdropFilter: "blur(6px)",
          border: "1px solid #334155",
          borderRadius: 8,
          padding: "4px 6px",
        }}
      >
        <button
          onClick={() => applyZoom(1.25)}
          disabled={viewBox.w >= 1000}
          style={zoomBtnStyle}
          title="Zoom Out"
        >
          −
        </button>
        <span
          style={{
            minWidth: 44,
            textAlign: "center",
            fontSize: 11,
            fontWeight: 700,
            color: "#e2e8f0",
          }}
        >
          {zoomPercent}%
        </span>
        <button
          onClick={() => applyZoom(0.8)}
          disabled={viewBox.w <= 165}
          style={zoomBtnStyle}
          title="Zoom In"
        >
          +
        </button>
        {viewBox.w < 999 && (
          <button
            onClick={() => setViewBox({ x: 0, y: 0, w: 1000, h: 1000 })}
            style={{ ...zoomBtnStyle, width: "auto", padding: "0 7px", fontSize: 11 }}
            title="Reset Zoom"
          >
            Reset
          </button>
        )}
      </div>

      <svg
        ref={svgRef}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
        preserveAspectRatio="none"
        onPointerDown={handleSvgPointerDown}
        onPointerMove={handleSvgPointerMove}
        onPointerUp={handleSvgPointerUp}
        onContextMenu={(e) => e.preventDefault()}
        onPointerLeave={() => {
          setCursorProbe(null);
          if (dragState?.type === "pan") setDragState(null);
        }}
        style={{
          width: "96%",
          height: "94%",
          maxWidth: 1100,
          maxHeight: 740,
          borderRadius: 10,
          boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
          background: "#f8fafc",
          cursor:
            dragState?.type === "pan"
              ? "grabbing"
              : activeTool === "draw_wall" || activeTool === "add_ap"
              ? "crosshair"
              : viewBox.w < 999
              ? "grab"
              : "default",
        }}
      >
        {/* 1. Original 2D Floor Plan Raster Image */}
        {floorPlanDataUrl && (
          <image
            href={floorPlanDataUrl}
            x="0"
            y="0"
            width="1000"
            height="1000"
            preserveAspectRatio="none"
            opacity="0.88"
          />
        )}

        {/* 2. Live Multi-Wall RF Heatmap Overlay */}
        {showHeatmap && heatmapDataUrl && (
          <image
            href={heatmapDataUrl}
            x="0"
            y="0"
            width="1000"
            height="1000"
            preserveAspectRatio="none"
            opacity="0.78"
            style={{ pointerEvents: "none" }}
          />
        )}

        {/* 3. Detected & Editable Wall Segments */}
        {walls.map((w) => {
          const spec = specMap.get(w.specId) || wallSpecs[0];
          const isSelected = w.id === selectedWallId;
          const isLowConfidence = (w.confidence ?? 1) < 0.75;
          const strokeWidth = Math.max(
            6,
            Math.round((spec?.thicknessM || 0.15) * 48)
          );
          const mx = (w.x1 + w.x2) / 2;
          const my = (w.y1 + w.y2) / 2;

          return (
            <g key={w.id}>
              {(isSelected || isLowConfidence) && (
                <line
                  x1={w.x1}
                  y1={w.y1}
                  x2={w.x2}
                  y2={w.y2}
                  stroke={isSelected ? "#facc15" : "#f97316"}
                  strokeWidth={strokeWidth + 10}
                  strokeLinecap="round"
                  strokeDasharray={
                    isLowConfidence && !isSelected ? "10 6" : undefined
                  }
                  opacity={isSelected ? 0.85 : 0.7}
                />
              )}

              <line
                x1={w.x1}
                y1={w.y1}
                x2={w.x2}
                y2={w.y2}
                stroke={spec?.color || "#3b82f6"}
                strokeWidth={strokeWidth}
                strokeLinecap="square"
                style={{ cursor: "pointer" }}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  onSelectWall?.(w.id);
                }}
              />

              {w.hasDoor && (
                <circle
                  cx={w.x1 + (w.x2 - w.x1) * (w.doorPos ?? 0.5)}
                  cy={w.y1 + (w.y2 - w.y1) * (w.doorPos ?? 0.5)}
                  r={7}
                  fill="#fef08a"
                  stroke="#0f172a"
                  strokeWidth={2}
                  style={{ cursor: "pointer" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onSelectWall?.(w.id);
                  }}
                >
                  <title>Doorway Opening (Reduced RF Attenuation)</title>
                </circle>
              )}

              {w.hasWindow && (
                <rect
                  x={w.x1 + (w.x2 - w.x1) * (w.windowPos ?? 0.5) - 7}
                  y={w.y1 + (w.y2 - w.y1) * (w.windowPos ?? 0.5) - 7}
                  width={14}
                  height={14}
                  rx={3}
                  fill="#38bdf8"
                  stroke="#0f172a"
                  strokeWidth={2}
                  style={{ cursor: "pointer" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onSelectWall?.(w.id);
                  }}
                >
                  <title>Window Opening</title>
                </rect>
              )}

              {isLowConfidence && !isSelected && (
                <g
                  transform={`translate(${mx}, ${my - 14})`}
                  style={{ cursor: "pointer" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onSelectWall?.(w.id);
                  }}
                >
                  <rect
                    x="-36"
                    y="-10"
                    width="72"
                    height="18"
                    rx="4"
                    fill="#ea580c"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    Review ({Math.round(w.confidence * 100)}%)
                  </text>
                </g>
              )}

              {isSelected && (
                <>
                  <circle
                    cx={w.x1}
                    cy={w.y1}
                    r={9}
                    fill="#facc15"
                    stroke="#0f172a"
                    strokeWidth={2.5}
                    style={{ cursor: "move" }}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setDragState({
                        type: "vertex",
                        wallId: w.id,
                        endpoint: 1,
                      });
                    }}
                  />
                  <circle
                    cx={w.x2}
                    cy={w.y2}
                    r={9}
                    fill="#facc15"
                    stroke="#0f172a"
                    strokeWidth={2.5}
                    style={{ cursor: "move" }}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setDragState({
                        type: "vertex",
                        wallId: w.id,
                        endpoint: 2,
                      });
                    }}
                  />
                </>
              )}
            </g>
          );
        })}

        {/* 4. Live Signal Ray Line from Serving AP to Cursor + Wall Penetration Dots */}
        {activeProbe && activeProbe.servingAp && (
          <g style={{ pointerEvents: "none" }}>
            <line
              x1={activeProbe.servingAp.x}
              y1={activeProbe.servingAp.y}
              x2={activeProbe.normX}
              y2={activeProbe.normY}
              stroke={activeProbe.qualityColor}
              strokeWidth={2.5}
              strokeDasharray="6 5"
              opacity={0.9}
            />
            {activeProbe.intersectedWalls.map((hit, idx) => (
              <g key={idx} transform={`translate(${hit.hitX}, ${hit.hitY})`}>
                <circle
                  r={6}
                  fill="#ef4444"
                  stroke="#ffffff"
                  strokeWidth={1.8}
                />
              </g>
            ))}
            <circle
              cx={activeProbe.normX}
              cy={activeProbe.normY}
              r={6}
              fill={activeProbe.qualityColor}
              stroke="#0f172a"
              strokeWidth={2}
            />
          </g>
        )}

        {/* Draft Wall while drawing */}
        {draftWall && (
          <line
            x1={draftWall.x1}
            y1={draftWall.y1}
            x2={draftWall.x2}
            y2={draftWall.y2}
            stroke="#22c55e"
            strokeWidth={10}
            strokeDasharray="8 6"
          />
        )}

        {/* 5. Draggable Wi-Fi Access Points */}
        {(accessPoints || []).map((ap) => {
          const skuProfile = skuMap.get(ap.sku);
          const isDirectional = skuProfile?.pattern?.type === "directional";
          const azRad = ((ap.azimuthDeg ?? 0) * Math.PI) / 180;
          const halfBw =
            ((skuProfile?.pattern?.horizontalBeamwidthDeg || 60) *
              Math.PI) /
            360;

          return (
            <g
              key={ap.id}
              transform={`translate(${ap.x}, ${ap.y})`}
              style={{ cursor: "grab" }}
              onPointerDown={(e) => {
                e.stopPropagation();
                setDragState({ type: "ap", apId: ap.id });
              }}
            >
              {/* Directional Beam Sector Cone for AP5050D */}
              {isDirectional && (
                <polygon
                  points={`0,0 ${Math.cos(azRad - halfBw) * 95},${
                    Math.sin(azRad - halfBw) * 95
                  } ${Math.cos(azRad) * 110},${Math.sin(azRad) * 110} ${
                    Math.cos(azRad + halfBw) * 95
                  },${Math.sin(azRad + halfBw) * 95}`}
                  fill="rgba(56, 189, 248, 0.25)"
                  stroke="#38bdf8"
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                />
              )}

              <circle
                r={24}
                fill="rgba(16, 185, 129, 0.22)"
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="4 3"
              />
              <circle
                r={13}
                fill="#059669"
                stroke="#ffffff"
                strokeWidth={2.5}
              />
              <text
                y={3.5}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="8.5"
                fontWeight="bold"
              >
                {ap.sku || "AP"}
              </text>
              <rect
                x="-56"
                y="16"
                width="112"
                height="18"
                rx="4"
                fill="rgba(15, 23, 42, 0.9)"
              />
              <text
                y="28"
                textAnchor="middle"
                fill="#ecfdf5"
                fontSize="10"
                fontWeight="600"
              >
                {ap.name}
              </text>

              {/* On-Canvas Quick Remove AP Button */}
              {onDeleteAp && (
                <g
                  transform="translate(18, -16)"
                  style={{ cursor: "pointer" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onDeleteAp(ap.id);
                  }}
                >
                  <title>Remove {ap.name}</title>
                  <circle
                    r={9}
                    fill="#dc2626"
                    stroke="#ffffff"
                    strokeWidth={1.8}
                  />
                  <text
                    y={3.5}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    ×
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Live Floating Cursor RF Probe Tooltip */}
      {cursorProbe && (
        <RfCursorTooltip
          probe={cursorProbe.probe}
          screenX={cursorProbe.screenX}
          screenY={cursorProbe.screenY}
        />
      )}

      {/* Bottom Helper Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 12,
          left: 12,
          background: "rgba(15, 23, 42, 0.88)",
          backdropFilter: "blur(6px)",
          border: "1px solid #334155",
          borderRadius: 8,
          padding: "6px 12px",
          fontSize: 12,
          color: "#cbd5e1",
        }}
      >
        <strong>2D Mode:</strong> Scroll to{" "}
        <span style={{ color: "#facc15" }}>Zoom</span> • Drag background to Pan • Hover for{" "}
        <span style={{ color: "#34d399" }}>Live RF Probe</span> • Click walls to edit{" "}
        <span style={{ color: "#38bdf8" }}>Specs</span>
      </div>
    </div>
  );
}

const zoomBtnStyle = {
  width: 24,
  height: 24,
  borderRadius: 5,
  border: "1px solid #475569",
  background: "#1e293b",
  color: "#f8fafc",
  fontSize: 14,
  fontWeight: 700,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
};
