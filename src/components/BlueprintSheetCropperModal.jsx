import React, { useRef, useState } from "react";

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
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(9, 13, 22, 0.88)",
        backdropFilter: "blur(6px)",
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
          maxWidth: 1220,
          height: "92vh",
          background: "#0f172a",
          border: "1px solid #334155",
          borderRadius: 14,
          padding: 16,
          color: "#f8fafc",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          boxShadow: "0 24px 60px rgba(0,0,0,0.8)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            borderBottom: "1px solid #1e293b",
            paddingBottom: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 800 }}>
              Multi-Floor Blueprint Cropper — {sheetFileName}
            </div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>
              <strong style={{ color: "#34d399" }}>Drag on the image</strong> to draw boxes for as many floors as you need •{" "}
              <strong style={{ color: "#38bdf8" }}>Drag edges/corners</strong> to resize •{" "}
              <strong style={{ color: "#facc15" }}>Reorder stories</strong> on the right (1 = Bottom / Ground Floor).
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={handleAddStarterBox}
              style={{
                background: "#1e293b",
                border: "1px solid #10b981",
                color: "#34d399",
                padding: "6px 10px",
                borderRadius: 6,
                fontSize: 11.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              + Add Resizable Floor Box
            </button>
            <button
              onClick={onUseWholeImage}
              style={{
                background: "#1e293b",
                border: "1px solid #475569",
                color: "#cbd5e1",
                padding: "6px 10px",
                borderRadius: 6,
                fontSize: 11.5,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Use Whole Image (1 Floor)
            </button>
            <button
              onClick={onClose}
              style={{
                background: "transparent",
                border: "1px solid #475569",
                color: "#94a3b8",
                padding: "6px 10px",
                borderRadius: 6,
                fontSize: 11.5,
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Main Split: Left = Interactive Crop Canvas, Right = Story Order & Naming Panel */}
        <div style={{ display: "flex", flex: 1, gap: 14, overflow: "hidden" }}>
          {/* Interactive Sheet Canvas */}
          <div
            style={{
              flex: 1,
              background: "#020617",
              borderRadius: 10,
              border: "1px solid #1e293b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              userSelect: "none",
              padding: 10,
            }}
          >
            <div
              style={{
                position: "relative",
                display: "inline-block",
                maxHeight: "100%",
                maxWidth: "100%",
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
                        ? "2.5px solid #facc15"
                        : "2px solid #10b981",
                      background: isSelected
                        ? "rgba(250, 204, 21, 0.16)"
                        : "rgba(16, 185, 129, 0.14)",
                      boxSizing: "border-box",
                      cursor: "move",
                    }}
                  >
                    {/* Top Story Badge */}
                    <div
                      style={{
                        position: "absolute",
                        top: -24,
                        left: 0,
                        background: isSelected ? "#eab308" : "#059669",
                        color: isSelected ? "#0b0f19" : "#ffffff",
                        fontSize: 11,
                        fontWeight: 800,
                        padding: "2px 7px",
                        borderRadius: 4,
                        whiteSpace: "nowrap",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span>
                        #{idx + 1}: {b.name}
                        {(b.repeatCount || 1) > 1 ? ` (×${b.repeatCount})` : ""}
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
                          background: isSelected ? "#facc15" : "#34d399",
                          border: "1.5px solid #0f172a",
                          borderRadius: 2,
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
                    background: "rgba(56, 189, 248, 0.18)",
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          </div>

          {/* Right Panel: Floor Stacking Order & Customization */}
          <div
            style={{
              width: 310,
              background: "#111827",
              border: "1px solid #1e293b",
              borderRadius: 10,
              padding: 12,
              display: "flex",
              flexDirection: "column",
              gap: 10,
              overflowY: "auto",
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 800,
                textTransform: "uppercase",
                color: "#38bdf8",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Floor Stacking Order</span>
              <span style={{ color: "#94a3b8" }}>{totalStories} 3D Story(s)</span>
            </div>

            {boxes.length === 0 ? (
              <div
                style={{
                  fontSize: 12,
                  color: "#94a3b8",
                  background: "#0f172a",
                  padding: 12,
                  borderRadius: 8,
                  lineHeight: 1.5,
                }}
              >
                <strong>No floors selected yet.</strong>
                <br />
                1. Drag a rectangle over the <strong>Ground Floor</strong> on the image.
                <br />
                2. Drag another rectangle over the <strong>First Floor</strong> (and any additional floors).
                <br />
                3. Resize the boxes with their corner handles, then click{" "}
                <strong>Build 3D Building</strong> below!
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {boxes.map((b, idx) => {
                  const isSelected = b.id === selectedBoxId;
                  return (
                    <div
                      key={b.id}
                      onClick={() => setSelectedBoxId(b.id)}
                      style={{
                        background: isSelected ? "#1e293b" : "#0f172a",
                        border: isSelected
                          ? "1.5px solid #facc15"
                          : "1px solid #334155",
                        borderRadius: 8,
                        padding: "8px 10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        cursor: "pointer",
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
                        <span
                          style={{
                            background: isSelected ? "#eab308" : "#059669",
                            color: isSelected ? "#0b0f19" : "#fff",
                            fontSize: 10.5,
                            fontWeight: 800,
                            padding: "2px 6px",
                            borderRadius: 4,
                          }}
                        >
                          Level {idx + 1}
                        </span>

                        <div style={{ display: "flex", gap: 4 }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              moveBoxOrder(idx, -1);
                            }}
                            disabled={idx === 0}
                            title="Move Lower (Toward Ground Floor)"
                            style={miniBtnStyle}
                          >
                            ↓
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              moveBoxOrder(idx, 1);
                            }}
                            disabled={idx === boxes.length - 1}
                            title="Move Higher (Upper Story)"
                            style={miniBtnStyle}
                          >
                            ↑
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteBox(b.id);
                            }}
                            title="Remove Floor Box"
                            style={{ ...miniBtnStyle, color: "#fca5a5" }}
                          >
                            ×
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
                          background: "#020617",
                          border: "1px solid #334155",
                          color: "#f8fafc",
                          padding: "4px 7px",
                          borderRadius: 5,
                          fontSize: 12,
                          fontWeight: 600,
                        }}
                      />

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: 11,
                          color: "#94a3b8",
                        }}
                      >
                        <span>Repeat Typical Floor:</span>
                        <select
                          value={b.repeatCount || 1}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            updateBox(b.id, {
                              repeatCount: Number(e.target.value),
                            })
                          }
                          style={{
                            background: "#020617",
                            border: "1px solid #334155",
                            color: "#38bdf8",
                            borderRadius: 4,
                            padding: "2px 6px",
                            fontSize: 11,
                            fontWeight: 700,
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

        {/* Footer Actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1e293b",
            paddingTop: 10,
          }}
        >
          <div style={{ fontSize: 12, color: "#cbd5e1" }}>
            Crop Boxes: <strong style={{ color: "#34d399" }}>{boxes.length}</strong> • Total 3D Stories:{" "}
            <strong style={{ color: "#38bdf8" }}>{totalStories}</strong>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            {boxes.length > 0 && (
              <button
                onClick={() => {
                  setBoxes([]);
                  setSelectedBoxId(null);
                }}
                style={{
                  background: "#1e293b",
                  border: "1px solid #475569",
                  color: "#fca5a5",
                  padding: "8px 12px",
                  borderRadius: 7,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Clear All
              </button>
            )}
            <button
              onClick={handleExtractSelectedFloors}
              disabled={boxes.length === 0}
              style={{
                background:
                  boxes.length > 0
                    ? "linear-gradient(135deg, #059669, #10b981)"
                    : "#334155",
                border: "none",
                color: "#ffffff",
                padding: "8px 18px",
                borderRadius: 7,
                fontSize: 12.5,
                fontWeight: 800,
                cursor: boxes.length > 0 ? "pointer" : "not-allowed",
              }}
            >
              Build {totalStories}-Story 3D Building
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const miniBtnStyle = {
  background: "#0f172a",
  border: "1px solid #475569",
  color: "#e2e8f0",
  borderRadius: 4,
  padding: "1px 6px",
  fontSize: 11,
  fontWeight: 700,
  cursor: "pointer",
};
