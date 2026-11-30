import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Building2,
  Copy,
  Crop,
  Layers,
  Maximize2,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";

/**
 * Interactive Multi-Floor Blueprint Sheet Cropper
 * Works with ANY architectural image containing ANY number of floors:
 * - Drag on empty image space to draw a new floor crop box
 * - Drag inside any box to move it
 * - Drag any of the 8 corner/edge handles to resize precisely
 * - Reorder stories (↑ / ↓), rename floors, or set repeat count (e.g. Typical Floor ×3)
 *   to control exact bottom-to-top stacking in 3D!
 */
export default function BlueprintSheetCropperModal({
  sheetDataUrl,
  sheetFileName,
  onConfirmCrops,
  onUseWholeImage,
  onClose,
}) {
  const imgRef = useRef(null);

  const [boxes, setBoxes] = useState([]);
  const [selectedBoxId, setSelectedBoxId] = useState(null);
  // action: { type: "draw" | "move" | "resize", boxId?, handle?, startPt, origBox? }
  const [action, setAction] = useState(null);
  const [draftBox, setDraftBox] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !action) {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [action, onClose]);

  const getRelCoords = (e) => {
    const img = imgRef.current;
    if (!img) return { x: 0, y: 0 };
    const rect = img.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    return { x, y };
  };

  // Start drawing a brand new floor box on empty sheet area
  const handleImagePointerDown = (e) => {
    if (e.button !== 0) return;
    const pt = getRelCoords(e);
    setSelectedBoxId(null);
    setAction({ type: "draw", startPt: pt });
    setDraftBox({ x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y });
  };

  // Start moving an existing box
  const handleBoxMoveStart = (e, box) => {
    e.stopPropagation();
    if (e.button !== 0) return;
    const pt = getRelCoords(e);
    setSelectedBoxId(box.id);
    setAction({
      type: "move",
      boxId: box.id,
      startPt: pt,
      origBox: { ...box },
    });
  };

  // Start resizing an existing box via any of the 8 handles
  const handleResizeStart = (e, box, handle) => {
    e.stopPropagation();
    if (e.button !== 0) return;
    const pt = getRelCoords(e);
    setSelectedBoxId(box.id);
    setAction({
      type: "resize",
      boxId: box.id,
      handle,
      startPt: pt,
      origBox: { ...box },
    });
  };

  const handlePointerMove = (e) => {
    if (!action) return;
    const pt = getRelCoords(e);

    if (action.type === "draw") {
      setDraftBox((prev) => (prev ? { ...prev, x2: pt.x, y2: pt.y } : null));
      return;
    }

    const dx = pt.x - action.startPt.x;
    const dy = pt.y - action.startPt.y;
    const orig = action.origBox;
    const MIN_SIZE = 0.04;

    if (action.type === "move") {
      const nx = Math.max(0, Math.min(1 - orig.w, orig.x + dx));
      const ny = Math.max(0, Math.min(1 - orig.h, orig.y + dy));
      setBoxes((prev) =>
        prev.map((b) => (b.id === action.boxId ? { ...b, x: nx, y: ny } : b))
      );
      return;
    }

    if (action.type === "resize") {
      const h = action.handle;
      let left = orig.x;
      let top = orig.y;
      let right = orig.x + orig.w;
      let bottom = orig.y + orig.h;

      if (h.includes("w")) left = Math.max(0, Math.min(right - MIN_SIZE, orig.x + dx));
      if (h.includes("e")) right = Math.min(1, Math.max(left + MIN_SIZE, orig.x + orig.w + dx));
      if (h.includes("n")) top = Math.max(0, Math.min(bottom - MIN_SIZE, orig.y + dy));
      if (h.includes("s")) bottom = Math.min(1, Math.max(top + MIN_SIZE, orig.y + orig.h + dy));

      setBoxes((prev) =>
        prev.map((b) =>
          b.id === action.boxId
            ? { ...b, x: left, y: top, w: right - left, h: bottom - top }
            : b
        )
      );
    }
  };

  const handlePointerUp = () => {
    if (action?.type === "draw" && draftBox) {
      const x = Math.min(draftBox.x1, draftBox.x2);
      const y = Math.min(draftBox.y1, draftBox.y2);
      const w = Math.abs(draftBox.x2 - draftBox.x1);
      const h = Math.abs(draftBox.y2 - draftBox.y1);
      if (w >= 0.04 && h >= 0.04) {
        const newId = `crop_${Date.now()}`;
        setBoxes((prev) => [
          ...prev,
          {
            id: newId,
            name: prev.length === 0 ? "Ground Floor" : `Floor ${prev.length + 1}`,
            x,
            y,
            w,
            h,
            repeatCount: 1,
          },
        ]);
        setSelectedBoxId(newId);
      }
    }
    setDraftBox(null);
    setAction(null);
  };

  // Add a resizable starter box quickly via button
  const handleAddStarterBox = () => {
    const idx = boxes.length;
    const offset = (idx % 4) * 0.06;
    const newId = `crop_${Date.now()}`;
    setBoxes((prev) => [
      ...prev,
      {
        id: newId,
        name: prev.length === 0 ? "Ground Floor" : `Floor ${prev.length + 1}`,
        x: Math.min(0.65, 0.08 + offset),
        y: Math.min(0.55, 0.08 + offset),
        w: 0.26,
        h: 0.36,
        repeatCount: 1,
      },
    ]);
    setSelectedBoxId(newId);
  };

  // Reorder floor stacking (index 0 = bottom / Ground Floor, index 1 = 2nd Story, etc.)
  const moveBoxOrder = (idx, delta) => {
    const target = idx + delta;
    if (target < 0 || target >= boxes.length) return;
    setBoxes((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const updateBox = (id, patch) => {
    setBoxes((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const deleteBox = (id) => {
    setBoxes((prev) => prev.filter((b) => b.id !== id));
    if (selectedBoxId === id) setSelectedBoxId(null);
  };

  // Total 3D stories accounting for repeatCount (e.g. Typical Floor ×3)
  const totalStories = boxes.reduce((sum, b) => sum + (b.repeatCount || 1), 0);

  // Crop each box into crisp PNG(s) in exact bottom-to-top story order
  const handleExtractSelectedFloors = async () => {
    if (boxes.length === 0) return;
    const img = new Image();
    img.src = sheetDataUrl;
    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const croppedFloors = [];
    let storyCounter = 1;

    boxes.forEach((box) => {
      const sx = Math.round(box.x * img.naturalWidth);
      const sy = Math.round(box.y * img.naturalHeight);
      const sw = Math.max(20, Math.round(box.w * img.naturalWidth));
      const sh = Math.max(20, Math.round(box.h * img.naturalHeight));

      const canvas = document.createElement("canvas");
      canvas.width = sw;
      canvas.height = sh;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, sw, sh);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
      const dataUrl = canvas.toDataURL("image/png");

      const reps = Math.max(1, Math.min(10, box.repeatCount || 1));
      for (let r = 0; r < reps; r++) {
        croppedFloors.push({
          name:
            reps > 1
              ? `Floor ${storyCounter} (${box.name})`
              : `Floor ${storyCounter}: ${box.name}`,
          dataUrl,
        });
        storyCounter++;
      }
    });

    onConfirmCrops(croppedFloors);
  };

  const resizeHandles = [
    { id: "nw", style: { top: -5, left: -5, cursor: "nwse-resize" } },
    { id: "n", style: { top: -5, left: "50%", transform: "translateX(-50%)", cursor: "ns-resize" } },
    { id: "ne", style: { top: -5, right: -5, cursor: "nesw-resize" } },
    { id: "e", style: { top: "50%", right: -5, transform: "translateY(-50%)", cursor: "ew-resize" } },
    { id: "se", style: { bottom: -5, right: -5, cursor: "nwse-resize" } },
    { id: "s", style: { bottom: -5, left: "50%", transform: "translateX(-50%)", cursor: "ns-resize" } },
    { id: "sw", style: { bottom: -5, left: -5, cursor: "nesw-resize" } },
    { id: "w", style: { top: "50%", left: -5, transform: "translateY(-50%)", cursor: "ew-resize" } },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Multi-Floor Blueprint Cropper"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(7, 11, 20, 0.86)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10001,
        padding: 18,
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1240,
          height: "92vh",
          background: "#0f172a",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          borderRadius: 16,
          color: "#f8fafc",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow:
            "0 24px 64px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.04)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            padding: "14px 20px",
            background: "rgba(17, 24, 39, 0.78)",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "rgba(16, 185, 129, 0.12)",
                border: "1px solid rgba(16, 185, 129, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Crop size={17} color="#34d399" />
            </div>

            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    fontSize: 15.5,
                    fontWeight: 700,
                    letterSpacing: "-0.015em",
                    color: "#f8fafc",
                  }}
                >
                  Multi-Floor Blueprint Cropper
                </h2>
                {sheetFileName && (
                  <span
                    title={sheetFileName}
                    style={{
                      fontSize: 11,
                      fontWeight: 500,
                      color: "#cbd5e1",
                      background: "rgba(30, 41, 59, 0.75)",
                      border: "1px solid rgba(148, 163, 184, 0.16)",
                      borderRadius: 6,
                      padding: "2px 8px",
                      maxWidth: 260,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {sheetFileName}
                  </span>
                )}
              </div>

              <div
                style={{
                  fontSize: 12,
                  color: "#94a3b8",
                  marginTop: 3,
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                <span>
                  <strong style={{ color: "#cbd5e1", fontWeight: 600 }}>Drag</strong> to draw floor boxes
                </span>
                <span style={{ color: "#475569" }}>•</span>
                <span>
                  <strong style={{ color: "#cbd5e1", fontWeight: 600 }}>Resize</strong> via edges & corners
                </span>
                <span style={{ color: "#475569" }}>•</span>
                <span>
                  <strong style={{ color: "#cbd5e1", fontWeight: 600 }}>Stack</strong> bottom-to-top (Level 1 = Ground)
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={handleAddStarterBox}
              onMouseEnter={() => setHoveredBtn("add")}
              onMouseLeave={() => setHoveredBtn(null)}
              style={{
                background:
                  hoveredBtn === "add"
                    ? "rgba(16, 185, 129, 0.22)"
                    : "rgba(16, 185, 129, 0.12)",
                border: "1px solid rgba(16, 185, 129, 0.32)",
                color: "#6ee7b7",
                padding: "7px 11px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                transition: "background 140ms ease",
              }}
            >
              <Plus size={14} />
              <span>Add Floor Box</span>
            </button>

            <button
              type="button"
              onClick={onUseWholeImage}
              onMouseEnter={() => setHoveredBtn("whole")}
              onMouseLeave={() => setHoveredBtn(null)}
              style={{
                background:
                  hoveredBtn === "whole"
                    ? "rgba(51, 65, 85, 0.85)"
                    : "rgba(30, 41, 59, 0.72)",
                border: "1px solid rgba(148, 163, 184, 0.20)",
                color: "#e2e8f0",
                padding: "7px 11px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                transition: "background 140ms ease",
              }}
            >
              <Maximize2 size={13} color="#94a3b8" />
              <span>Use Whole Image</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              onMouseEnter={() => setHoveredBtn("close")}
              onMouseLeave={() => setHoveredBtn(null)}
              aria-label="Close Blueprint Cropper"
              title="Cancel (Esc)"
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background:
                  hoveredBtn === "close"
                    ? "rgba(51, 65, 85, 0.85)"
                    : "rgba(30, 41, 59, 0.60)",
                border: "1px solid rgba(148, 163, 184, 0.18)",
                color: hoveredBtn === "close" ? "#f8fafc" : "#94a3b8",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "background 140ms ease, color 140ms ease",
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Main Split: Left = Interactive Crop Canvas, Right = Story Order & Naming Panel */}
        <div
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            gap: 16,
            padding: "16px 20px",
            overflow: "hidden",
          }}
        >
          {/* Interactive Sheet Canvas */}
          <div
            style={{
              flex: 1,
              background: "#070b14",
              borderRadius: 12,
              border: "1px solid rgba(148, 163, 184, 0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              userSelect: "none",
              padding: 16,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "relative",
                display: "inline-block",
                maxHeight: "100%",
                maxWidth: "100%",
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.5)",
              }}
              onPointerDown={handleImagePointerDown}
            >
              <img
                ref={imgRef}
                src={sheetDataUrl}
                alt="Uploaded Blueprint Sheet"
                draggable={false}
                style={{
                  display: "block",
                  maxHeight: "68vh",
                  maxWidth: "100%",
                  cursor: "crosshair",
                  borderRadius: 4,
                }}
              />

              {/* Resizable & Movable Floor Crop Boxes */}
              {boxes.map((b, idx) => {
                const isSelected = b.id === selectedBoxId;
                return (
                  <div
                    key={b.id}
                    onPointerDown={(e) => handleBoxMoveStart(e, b)}
                    style={{
                      position: "absolute",
                      left: `${b.x * 100}%`,
                      top: `${b.y * 100}%`,
                      width: `${b.w * 100}%`,
                      height: `${b.h * 100}%`,
                      border: isSelected
                        ? "2px solid #fbbf24"
                        : "2px solid #10b981",
                      background: isSelected
                        ? "rgba(251, 191, 36, 0.14)"
                        : "rgba(16, 185, 129, 0.13)",
                      boxShadow: isSelected
                        ? "0 0 0 1px rgba(15, 23, 42, 0.7), 0 4px 16px rgba(251, 191, 36, 0.18)"
                        : "0 0 0 1px rgba(15, 23, 42, 0.55)",
                      boxSizing: "border-box",
                      cursor: "move",
                    }}
                  >
                    {/* Top Story Badge */}
                    <div
                      style={{
                        position: "absolute",
                        top: -25,
                        left: -2,
                        background: isSelected ? "#f59e0b" : "#059669",
                        color: isSelected ? "#0b0f19" : "#ffffff",
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: 5,
                        whiteSpace: "nowrap",
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.45)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      <span>
                        L{idx + 1}: {b.name}
                        {(b.repeatCount || 1) > 1 ? ` ×${b.repeatCount}` : ""}
                      </span>
                    </div>

                    {/* 8 Corner & Edge Resize Handles */}
                    {resizeHandles.map((rh) => (
                      <div
                        key={rh.id}
                        onPointerDown={(e) => handleResizeStart(e, b, rh.id)}
                        style={{
                          position: "absolute",
                          width: 10,
                          height: 10,
                          background: isSelected ? "#fde047" : "#34d399",
                          border: "1.5px solid #0b101b",
                          borderRadius: 3,
                          boxShadow: "0 1px 4px rgba(0, 0, 0, 0.6)",
                          zIndex: 5,
                          ...rh.style,
                        }}
                      />
                    ))}
                  </div>
                );
              })}

              {/* Active Draft Crop Box */}
              {draftBox && (
                <div
                  style={{
                    position: "absolute",
                    left: `${Math.min(draftBox.x1, draftBox.x2) * 100}%`,
                    top: `${Math.min(draftBox.y1, draftBox.y2) * 100}%`,
                    width: `${Math.abs(draftBox.x2 - draftBox.x1) * 100}%`,
                    height: `${Math.abs(draftBox.y2 - draftBox.y1) * 100}%`,
                    border: "2px dashed #38bdf8",
                    background: "rgba(56, 189, 248, 0.16)",
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          </div>

          {/* Right Panel: Floor Stacking Order & Customization */}
          <div
            style={{
              width: 326,
              flexShrink: 0,
              background: "#111827",
              border: "1px solid rgba(148, 163, 184, 0.16)",
              borderRadius: 12,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Panel Header */}
            <div
              style={{
                padding: "12px 14px",
                borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 11.5,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "#e2e8f0",
                }}
              >
                <Layers size={14} color="#38bdf8" />
                <span>Floor Stacking Order</span>
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#7dd3fc",
                  background: "rgba(56, 189, 248, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.22)",
                  borderRadius: 999,
                  padding: "2px 8px",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {totalStories} {totalStories === 1 ? "Story" : "Stories"}
              </span>
            </div>

            {/* Panel Body */}
            <div
              style={{
                padding: 12,
                flex: 1,
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {boxes.length === 0 ? (
                <div
                  style={{
                    background: "rgba(15, 23, 42, 0.7)",
                    border: "1px dashed rgba(148, 163, 184, 0.22)",
                    borderRadius: 10,
                    padding: "18px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: "rgba(56, 189, 248, 0.12)",
                        border: "1px solid rgba(56, 189, 248, 0.22)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Crop size={15} color="#38bdf8" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: "#f1f5f9",
                        }}
                      >
                        No floors selected yet
                      </div>
                      <div style={{ fontSize: 11.5, color: "#64748b" }}>
                        Mark each story on the sheet
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                      fontSize: 12,
                      color: "#94a3b8",
                      lineHeight: 1.45,
                    }}
                  >
                    <div style={emptyStepStyle}>
                      <span style={stepNumStyle}>1</span>
                      <span>
                        Drag a box over the <strong style={{ color: "#e2e8f0" }}>Ground Floor</strong> on the sheet.
                      </span>
                    </div>
                    <div style={emptyStepStyle}>
                      <span style={stepNumStyle}>2</span>
                      <span>
                        Draw boxes for upper stories, or click{" "}
                        <strong style={{ color: "#6ee7b7" }}>Add Floor Box</strong>.
                      </span>
                    </div>
                    <div style={emptyStepStyle}>
                      <span style={stepNumStyle}>3</span>
                      <span>
                        Fine-tune with the 8 handles, then click{" "}
                        <strong style={{ color: "#e2e8f0" }}>Build 3D Building</strong>.
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {boxes.map((b, idx) => {
                    const isSelected = b.id === selectedBoxId;
                    const isFirst = idx === 0;
                    const isLast = idx === boxes.length - 1;

                    return (
                      <div
                        key={b.id}
                        onClick={() => setSelectedBoxId(b.id)}
                        style={{
                          background: isSelected
                            ? "rgba(30, 41, 59, 0.9)"
                            : "#0f172a",
                          border: isSelected
                            ? "1px solid rgba(251, 191, 36, 0.55)"
                            : "1px solid rgba(148, 163, 184, 0.16)",
                          borderRadius: 10,
                          padding: "10px 11px",
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                          cursor: "pointer",
                          transition: "border-color 140ms ease, background 140ms ease",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 6,
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span
                              style={{
                                background: isSelected
                                  ? "rgba(251, 191, 36, 0.16)"
                                  : "rgba(16, 185, 129, 0.14)",
                                border: isSelected
                                  ? "1px solid rgba(251, 191, 36, 0.40)"
                                  : "1px solid rgba(16, 185, 129, 0.30)",
                                color: isSelected ? "#fcd34d" : "#6ee7b7",
                                fontSize: 11,
                                fontWeight: 700,
                                padding: "2px 8px",
                                borderRadius: 6,
                                fontVariantNumeric: "tabular-nums",
                              }}
                            >
                              Level {idx + 1}
                            </span>
                            {isFirst && (
                              <span
                                style={{
                                  fontSize: 10,
                                  fontWeight: 600,
                                  color: "#64748b",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.04em",
                                }}
                              >
                                Base
                              </span>
                            )}
                          </div>

                          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                moveBoxOrder(idx, -1);
                              }}
                              disabled={isFirst}
                              title="Move Lower (Toward Ground Floor)"
                              aria-label="Move floor lower"
                              style={{
                                ...iconBtnStyle,
                                opacity: isFirst ? 0.35 : 1,
                                cursor: isFirst ? "not-allowed" : "pointer",
                              }}
                            >
                              <ArrowDown size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                moveBoxOrder(idx, 1);
                              }}
                              disabled={isLast}
                              title="Move Higher (Upper Story)"
                              aria-label="Move floor higher"
                              style={{
                                ...iconBtnStyle,
                                opacity: isLast ? 0.35 : 1,
                                cursor: isLast ? "not-allowed" : "pointer",
                              }}
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteBox(b.id);
                              }}
                              title="Remove Floor Box"
                              aria-label="Remove floor box"
                              style={{
                                ...iconBtnStyle,
                                color: "#fca5a5",
                                borderColor: "rgba(239, 68, 68, 0.24)",
                                background: "rgba(239, 68, 68, 0.08)",
                              }}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                        <input
                          type="text"
                          value={b.name}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            updateBox(b.id, { name: e.target.value })
                          }
                          placeholder="Floor Name (e.g. Ground Floor)"
                          style={{
                            width: "100%",
                            boxSizing: "border-box",
                            background: "#090f1d",
                            border: "1px solid rgba(148, 163, 184, 0.20)",
                            color: "#f8fafc",
                            padding: "6px 9px",
                            borderRadius: 7,
                            fontSize: 12.5,
                            fontWeight: 500,
                            outline: "none",
                          }}
                        />

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            fontSize: 11.5,
                            color: "#94a3b8",
                          }}
                        >
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                            }}
                          >
                            <Copy size={12} color="#64748b" />
                            <span>Repeat Typical Floor</span>
                          </span>
                          <select
                            value={b.repeatCount || 1}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) =>
                              updateBox(b.id, {
                                repeatCount: Number(e.target.value),
                              })
                            }
                            style={{
                              background: "#090f1d",
                              border: "1px solid rgba(148, 163, 184, 0.22)",
                              color: "#7dd3fc",
                              borderRadius: 6,
                              padding: "3px 7px",
                              fontSize: 11.5,
                              fontWeight: 600,
                              fontVariantNumeric: "tabular-nums",
                              cursor: "pointer",
                            }}
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <option key={n} value={n}>
                                ×{n} {n === 1 ? "story" : "stories"}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            padding: "12px 20px",
            background: "rgba(17, 24, 39, 0.78)",
            borderTop: "1px solid rgba(148, 163, 184, 0.14)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: "#94a3b8",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <span>
              Crop Boxes:{" "}
              <strong style={{ color: "#34d399", fontWeight: 700 }}>
                {boxes.length}
              </strong>
            </span>
            <span style={{ color: "#475569" }}>•</span>
            <span>
              Total 3D Stories:{" "}
              <strong style={{ color: "#38bdf8", fontWeight: 700 }}>
                {totalStories}
              </strong>
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {boxes.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setBoxes([]);
                  setSelectedBoxId(null);
                }}
                onMouseEnter={() => setHoveredBtn("clear")}
                onMouseLeave={() => setHoveredBtn(null)}
                style={{
                  background:
                    hoveredBtn === "clear"
                      ? "rgba(239, 68, 68, 0.16)"
                      : "rgba(239, 68, 68, 0.08)",
                  border: "1px solid rgba(239, 68, 68, 0.26)",
                  color: "#fca5a5",
                  padding: "8px 12px",
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  transition: "background 140ms ease",
                }}
              >
                <RotateCcw size={13} />
                <span>Clear All</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExtractSelectedFloors}
              disabled={boxes.length === 0}
              onMouseEnter={() => setHoveredBtn("build")}
              onMouseLeave={() => setHoveredBtn(null)}
              style={{
                background:
                  boxes.length > 0
                    ? hoveredBtn === "build"
                      ? "#10b981"
                      : "#059669"
                    : "rgba(51, 65, 85, 0.65)",
                border:
                  boxes.length > 0
                    ? "1px solid rgba(52, 211, 153, 0.35)"
                    : "1px solid rgba(148, 163, 184, 0.14)",
                color: boxes.length > 0 ? "#ffffff" : "#64748b",
                padding: "8px 16px",
                borderRadius: 8,
                fontSize: 12.5,
                fontWeight: 700,
                cursor: boxes.length > 0 ? "pointer" : "not-allowed",
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                transition: "background 140ms ease",
              }}
            >
              <Building2 size={15} />
              <span>
                {totalStories > 0
                  ? `Build ${totalStories}-Story 3D Building`
                  : "Build 3D Building"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const iconBtnStyle = {
  width: 26,
  height: 26,
  background: "rgba(30, 41, 59, 0.72)",
  border: "1px solid rgba(148, 163, 184, 0.18)",
  color: "#cbd5e1",
  borderRadius: 6,
  padding: 0,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
};

const emptyStepStyle = {
  display: "flex",
  alignItems: "flex-start",
  gap: 8,
};

const stepNumStyle = {
  width: 18,
  height: 18,
  borderRadius: 999,
  background: "rgba(56, 189, 248, 0.12)",
  border: "1px solid rgba(56, 189, 248, 0.25)",
  color: "#7dd3fc",
  fontSize: 10.5,
  fontWeight: 700,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  marginTop: 1,
  fontVariantNumeric: "tabular-nums",
};
