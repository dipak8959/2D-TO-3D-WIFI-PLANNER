import React, { useEffect, useRef, useState } from "react";
import {
  HelpCircle,
  MousePointer2,
  PenTool,
  Radio,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { probeRfAtPoint } from "../services/rfPropagationEngine.js";
import { ENTERPRISE_AP_CATALOG } from "../services/sampleFloorPlans.js";
import RfCursorTooltip from "./RfCursorTooltip.jsx";

/**
 * Interactive 2D SVG + Canvas Floor Plan Editor
 * - Displays live Cursor RF Signal Probe Tooltip + multi-AP connection lines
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
  selectedApId,
  onSelectAp,
  onUpdateWall,
  onAddWall,
  onUpdateAp,
  onAddAp,
  onDeleteAp,
  activeTool = "select",
  onSelectTool,
  defaultDrawSpecId = "int_drywall",
}) {
  const svgRef = useRef(null);
  const [dragState, setDragState] = useState(null);
  const [draftWall, setDraftWall] = useState(null);
  const [cursorProbe, setCursorProbe] = useState(null);
  const [hoveredWallId, setHoveredWallId] = useState(null);
  const [hoveredApId, setHoveredApId] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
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
        sku: "NW-400",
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
      onSelectAp?.(null);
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
      onSelectAp?.(null);
    }
    setDragState(null);
  };

  const activeProbe = cursorProbe?.probe;
  const zoomPercent = Math.round((1000 / viewBox.w) * 100);
  const isZoomed = viewBox.w < 999;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle at 50% 45%, #111827 0%, #0b101b 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 14,
        boxSizing: "border-box",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {/* Top-Left Floating 2D Editing Tool Rail */}
      {onSelectTool && (
        <div
          className="canvas-tool-rail"
          role="toolbar"
          aria-label="2D canvas tools"
        >
          {[
            {
              id: "select",
              label: "Select & Probe (V)",
              kbd: "V",
              Icon: MousePointer2,
            },
            {
              id: "draw_wall",
              label: "Draw Wall (W)",
              kbd: "W",
              Icon: PenTool,
            },
            {
              id: "add_ap",
              label: "Place AP (A)",
              kbd: "A",
              Icon: Radio,
            },
          ].map(({ id, label, kbd, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTool(id)}
              title={label}
              aria-label={label}
              aria-pressed={activeTool === id}
              className={`canvas-tool-btn ${activeTool === id ? "active" : ""}`}
            >
              <Icon size={15} strokeWidth={2.1} />
              <span className="kbd-hint">{kbd}</span>
            </button>
          ))}
        </div>
      )}

      {/* Top-Right 2D Zoom Controls */}
      <div
        className="canvas-glass-pill"
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          zIndex: 20,
          gap: 2,
          padding: 4,
        }}
      >
        <button
          type="button"
          onClick={() => applyZoom(1.25)}
          disabled={viewBox.w >= 1000}
          className="canvas-icon-btn"
          title="Zoom Out"
          aria-label="Zoom Out"
        >
          <ZoomOut size={14} strokeWidth={2} />
        </button>
        <span
          style={{
            minWidth: 46,
            textAlign: "center",
            fontSize: 11.5,
            fontWeight: 600,
            color: "#e2e8f0",
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "0.01em",
          }}
        >
          {zoomPercent}%
        </span>
        <button
          type="button"
          onClick={() => applyZoom(0.8)}
          disabled={viewBox.w <= 165}
          className="canvas-icon-btn"
          title="Zoom In"
          aria-label="Zoom In"
        >
          <ZoomIn size={14} strokeWidth={2} />
        </button>
        {isZoomed && (
          <>
            <div
              style={{
                width: 1,
                height: 16,
                background: "rgba(148, 163, 184, 0.2)",
                margin: "0 2px",
              }}
            />
            <button
              type="button"
              onClick={() => setViewBox({ x: 0, y: 0, w: 1000, h: 1000 })}
              className="canvas-icon-btn canvas-icon-btn-wide"
              title="Reset Zoom"
            >
              <RotateCcw size={12} strokeWidth={2.2} />
              <span>Reset</span>
            </button>
          </>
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
          setHoveredWallId(null);
          setHoveredApId(null);
          if (dragState?.type === "pan") setDragState(null);
        }}
        style={{
          width: "100%",
          height: "100%",
          maxWidth: 1120,
          maxHeight: 760,
          borderRadius: 12,
          border: "1px solid rgba(148, 163, 184, 0.22)",
          boxShadow:
            "0 16px 40px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(15, 23, 42, 0.7)",
          background: "#f8fafc",
          cursor:
            dragState?.type === "pan"
              ? "grabbing"
              : activeTool === "draw_wall" || activeTool === "add_ap"
              ? "crosshair"
              : isZoomed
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
          const isHovered = w.id === hoveredWallId && !isSelected;
          const isLowConfidence = (w.confidence ?? 1) < 0.75;
          const strokeWidth = Math.max(
            6,
            Math.round((spec?.thicknessM || 0.15) * 48)
          );
          const mx = (w.x1 + w.x2) / 2;
          const my = (w.y1 + w.y2) / 2;

          return (
            <g
              key={w.id}
              onPointerEnter={() => setHoveredWallId(w.id)}
              onPointerLeave={() =>
                setHoveredWallId((prev) => (prev === w.id ? null : prev))
              }
            >
              {(isSelected || isLowConfidence || isHovered) && (
                <line
                  x1={w.x1}
                  y1={w.y1}
                  x2={w.x2}
                  y2={w.y2}
                  stroke={
                    isSelected
                      ? "#facc15"
                      : isLowConfidence
                      ? "#f97316"
                      : "#38bdf8"
                  }
                  strokeWidth={
                    isSelected ? strokeWidth + 10 : strokeWidth + 7
                  }
                  strokeLinecap="round"
                  strokeDasharray={
                    isLowConfidence && !isSelected ? "10 6" : undefined
                  }
                  opacity={isSelected ? 0.82 : isLowConfidence ? 0.65 : 0.4}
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
                    x="-38"
                    y="-10"
                    width="76"
                    height="18"
                    rx="6"
                    fill="rgba(234, 88, 12, 0.94)"
                    stroke="rgba(255, 255, 255, 0.35)"
                    strokeWidth="0.8"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    Review ({Math.round(w.confidence * 100)}%)
                  </text>
                </g>
              )}

              {isSelected && (
                <>
                  <g
                    transform={`translate(${w.x1}, ${w.y1})`}
                    style={{ cursor: "move" }}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setDragState({
                        type: "vertex",
                        wallId: w.id,
                        endpoint: 1,
                      });
                    }}
                  >
                    <circle
                      r={9}
                      fill="#facc15"
                      stroke="#0f172a"
                      strokeWidth={2.5}
                    />
                    <circle r={2.5} fill="#0f172a" />
                  </g>
                  <g
                    transform={`translate(${w.x2}, ${w.y2})`}
                    style={{ cursor: "move" }}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setDragState({
                        type: "vertex",
                        wallId: w.id,
                        endpoint: 2,
                      });
                    }}
                  >
                    <circle
                      r={9}
                      fill="#facc15"
                      stroke="#0f172a"
                      strokeWidth={2.5}
                    />
                    <circle r={2.5} fill="#0f172a" />
                  </g>
                </>
              )}
            </g>
          );
        })}

        {/* 4. Live Multi-AP Serving Connection Lines (0, 1, or multiple APs) + Wall Penetration Dots */}
        {activeProbe && (
          <g style={{ pointerEvents: "none" }}>
            {activeProbe.servingCount === 0 ? (
              <>
                <circle
                  cx={activeProbe.normX}
                  cy={activeProbe.normY}
                  r={11}
                  fill="rgba(239, 68, 68, 0.16)"
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeDasharray="3 3"
                />
                <line
                  x1={activeProbe.normX - 4.5}
                  y1={activeProbe.normY - 4.5}
                  x2={activeProbe.normX + 4.5}
                  y2={activeProbe.normY + 4.5}
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
                <line
                  x1={activeProbe.normX + 4.5}
                  y1={activeProbe.normY - 4.5}
                  x2={activeProbe.normX - 4.5}
                  y2={activeProbe.normY + 4.5}
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                {/* Secondary / Backup Serving AP Lines */}
                {(activeProbe.secondaryLinks || [])
                  .filter((link) => !link.fromOtherFloor)
                  .map((link) => {
                    const mx = (link.ap.x + activeProbe.normX) / 2;
                    const my = (link.ap.y + activeProbe.normY) / 2;
                    return (
                      <g key={`sec_${link.ap.id}`}>
                        <line
                          x1={link.ap.x}
                          y1={link.ap.y}
                          x2={activeProbe.normX}
                          y2={activeProbe.normY}
                          stroke="#38bdf8"
                          strokeWidth={1.8}
                          strokeDasharray="4 4"
                          opacity={0.62}
                        />
                        <rect
                          x={mx - 24}
                          y={my - 8}
                          width={48}
                          height={15}
                          rx={4}
                          fill="rgba(15, 23, 42, 0.85)"
                          stroke="rgba(56, 189, 248, 0.45)"
                          strokeWidth={0.8}
                        />
                        <text
                          x={mx}
                          y={my + 3}
                          textAnchor="middle"
                          fill="#7dd3fc"
                          fontSize="8.5"
                          fontWeight="600"
                        >
                          {link.rssiDbm}
                        </text>
                      </g>
                    );
                  })}

                {/* Primary Serving AP Line */}
                {activeProbe.primaryLink &&
                  !activeProbe.primaryLink.fromOtherFloor && (
                    <line
                      x1={activeProbe.primaryLink.ap.x}
                      y1={activeProbe.primaryLink.ap.y}
                      x2={activeProbe.normX}
                      y2={activeProbe.normY}
                      stroke={activeProbe.qualityColor}
                      strokeWidth={2.8}
                      strokeDasharray="7 4"
                      opacity={0.95}
                    />
                  )}

                {(activeProbe.primaryLink?.intersectedWalls || []).map(
                  (hit, idx) => (
                    <g
                      key={idx}
                      transform={`translate(${hit.hitX}, ${hit.hitY})`}
                    >
                      <circle
                        r={5.5}
                        fill="#ef4444"
                        stroke="#ffffff"
                        strokeWidth={1.8}
                      />
                    </g>
                  )
                )}

                <circle
                  cx={activeProbe.normX}
                  cy={activeProbe.normY}
                  r={5.5}
                  fill={activeProbe.qualityColor}
                  stroke="#0f172a"
                  strokeWidth={2}
                />
              </>
            )}
          </g>
        )}

        {/* Draft Wall while drawing */}
        {draftWall && (
          <line
            x1={draftWall.x1}
            y1={draftWall.y1}
            x2={draftWall.x2}
            y2={draftWall.y2}
            stroke="#10b981"
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray="8 6"
          />
        )}

        {/* 5. Draggable Wi-Fi Access Points */}
        {(accessPoints || []).map((ap) => {
          const skuProfile = skuMap.get(ap.sku);
          const isDirectional = skuProfile?.pattern?.type === "directional";
          const isApHovered = hoveredApId === ap.id;
          const isApSelected = selectedApId === ap.id;
          const azRad = ((ap.azimuthDeg ?? 0) * Math.PI) / 180;
          const halfBw =
            ((skuProfile?.pattern?.horizontalBeamwidthDeg || 60) *
              Math.PI) /
            360;
          const labelWidth = Math.max(
            74,
            Math.min(136, (ap.name?.length || 4) * 6.4 + 20)
          );

          return (
            <g
              key={ap.id}
              transform={`translate(${ap.x}, ${ap.y})`}
              style={{
                cursor:
                  dragState?.type === "ap" && dragState.apId === ap.id
                    ? "grabbing"
                    : "grab",
              }}
              onPointerEnter={() => setHoveredApId(ap.id)}
              onPointerLeave={() =>
                setHoveredApId((prev) => (prev === ap.id ? null : prev))
              }
              onPointerDown={(e) => {
                e.stopPropagation();
                onSelectAp?.(ap.id);
                setDragState({ type: "ap", apId: ap.id });
              }}
            >
              {/* Directional Beam Sector Cone for NB-60D */}
              {isDirectional && (
                <polygon
                  points={`0,0 ${Math.cos(azRad - halfBw) * 95},${
                    Math.sin(azRad - halfBw) * 95
                  } ${Math.cos(azRad) * 110},${Math.sin(azRad) * 110} ${
                    Math.cos(azRad + halfBw) * 95
                  },${Math.sin(azRad + halfBw) * 95}`}
                  fill="rgba(56, 189, 248, 0.2)"
                  stroke="#38bdf8"
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                />
              )}

              {/* Subtle RF Halo Ring */}
              <circle
                r={isApSelected || isApHovered ? 26 : 24}
                fill={
                  isApSelected
                    ? "rgba(56, 189, 248, 0.22)"
                    : isApHovered
                    ? "rgba(16, 185, 129, 0.24)"
                    : "rgba(16, 185, 129, 0.14)"
                }
                stroke={isApSelected ? "#38bdf8" : "#10b981"}
                strokeWidth={isApSelected || isApHovered ? 2.2 : 1.6}
                strokeDasharray={isApSelected ? "none" : "4 3"}
              />
              {/* AP Core Badge */}
              <circle
                r={13.5}
                fill="#059669"
                stroke={isApSelected ? "#38bdf8" : "#ffffff"}
                strokeWidth={2.2}
              />
              <text
                y={3}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="7.5"
                fontWeight="700"
                letterSpacing="0.02em"
              >
                {ap.sku || "AP"}
              </text>

              {/* Refined AP Name Label Pill */}
              <rect
                x={-labelWidth / 2}
                y="17"
                width={labelWidth}
                height="18"
                rx="6"
                fill="rgba(15, 23, 42, 0.92)"
                stroke={
                  isApSelected
                    ? "rgba(56, 189, 248, 0.85)"
                    : isApHovered
                    ? "rgba(56, 189, 248, 0.6)"
                    : "rgba(148, 163, 184, 0.35)"
                }
                strokeWidth="1"
              />
              <text
                y="29"
                textAnchor="middle"
                fill="#f1f5f9"
                fontSize="9.5"
                fontWeight="600"
              >
                {ap.name}
              </text>

              {/* On-Canvas Quick Remove AP Button */}
              {onDeleteAp && (
                <g
                  transform="translate(17, -15)"
                  style={{ cursor: "pointer" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onDeleteAp(ap.id);
                  }}
                >
                  <title>Remove {ap.name}</title>
                  <circle
                    r={8.5}
                    fill="#ef4444"
                    stroke="#ffffff"
                    strokeWidth={1.6}
                  />
                  <line
                    x1="-3.2"
                    y1="-3.2"
                    x2="3.2"
                    y2="3.2"
                    stroke="#ffffff"
                    strokeWidth={1.7}
                    strokeLinecap="round"
                  />
                  <line
                    x1="3.2"
                    y1="-3.2"
                    x2="-3.2"
                    y2="3.2"
                    stroke="#ffffff"
                    strokeWidth={1.7}
                    strokeLinecap="round"
                  />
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

      {/* Subtle Bottom-Left Help ? Popover */}
      <div className={`canvas-help-anchor ${helpOpen ? "open" : ""}`}>
        <button
          type="button"
          onClick={() => setHelpOpen((prev) => !prev)}
          onBlur={() => setHelpOpen(false)}
          className={`canvas-help-btn ${helpOpen ? "active" : ""}`}
          title="2D Controls & Shortcuts"
          aria-label="2D Controls & Shortcuts"
        >
          <HelpCircle size={15} />
        </button>
        <div className="canvas-help-popover">
          <div style={{ fontWeight: 600, color: "#f8fafc", marginBottom: 2 }}>
            2D Viewport Controls
          </div>
          <div className="canvas-help-row">
            <span>Tools: Select / Wall / AP</span>
            <span className="canvas-help-key">V / W / A</span>
          </div>
          <div className="canvas-help-row">
            <span>Zoom in / out</span>
            <span className="canvas-help-key">Scroll</span>
          </div>
          <div className="canvas-help-row">
            <span>Pan zoomed canvas</span>
            <span className="canvas-help-key">Drag / Shift+Drag</span>
          </div>
          <div className="canvas-help-row">
            <span>Delete selected item</span>
            <span className="canvas-help-key">Del</span>
          </div>
          <div className="canvas-help-row">
            <span>Undo / Redo</span>
            <span className="canvas-help-key">Ctrl+Z / Ctrl+Y</span>
          </div>
        </div>
      </div>
    </div>
  );
}
