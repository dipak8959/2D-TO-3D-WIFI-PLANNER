import React, { useEffect, useRef, useState } from "react";

/**
 * Floating RF Signal Probe Tooltip following the cursor in both 2D and 3D views.
 * Becomes translucent while the mouse is in motion so the floor plan stays visible,
 * then transitions to solid (zero transparency) once the cursor stops moving.
 */
export default function RfCursorTooltip({ probe, screenX, screenY }) {
  const [isMoving, setIsMoving] = useState(false);
  const idleTimerRef = useRef(null);
  const lastPosRef = useRef({ x: screenX, y: screenY });

  useEffect(() => {
    const moved =
      lastPosRef.current.x !== screenX || lastPosRef.current.y !== screenY;
    lastPosRef.current = { x: screenX, y: screenY };

    if (moved) {
      setIsMoving(true);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        setIsMoving(false);
      }, 180);
    }

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [screenX, screenY]);

  if (!probe) return null;

  return (
    <div
      style={{
        position: "fixed",
        left: Math.min(window.innerWidth - 310, screenX + 18),
        top: Math.max(12, Math.min(window.innerHeight - 250, screenY + 16)),
        width: 292,
        background: isMoving ? "rgba(11, 15, 25, 0.55)" : "#0b0f19",
        backdropFilter: isMoving ? "blur(2px)" : "none",
        opacity: isMoving ? 0.25 : 1,
        transition: "opacity 140ms ease, background 140ms ease",
        border: `1.5px solid ${probe.qualityColor}`,
        borderRadius: 10,
        padding: "10px 12px",
        color: "#f8fafc",
        fontSize: 11,
        boxShadow: isMoving
          ? "0 4px 12px rgba(0, 0, 0, 0.25)"
          : "0 14px 32px rgba(0, 0, 0, 0.65)",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      {/* Top Row: RSSI dBm + Quality Pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: probe.qualityColor,
              letterSpacing: -0.4,
            }}
          >
            {probe.rssiDbm} dBm
          </span>
          <span style={{ fontSize: 10, color: "#94a3b8" }}>({probe.band})</span>
        </div>
        <span
          style={{
            background: probe.qualityColor,
            color: "#0b0f19",
            padding: "2px 7px",
            borderRadius: 99,
            fontWeight: 700,
            fontSize: 10,
          }}
        >
          {probe.qualityLabel}
        </span>
      </div>

      {/* Serving Access Point & Speed */}
      <div
        style={{
          background: "#161f33",
          borderRadius: 6,
          padding: "6px 8px",
          marginBottom: 7,
          border: "1px solid #1e293b",
        }}
      >
        <div style={{ fontWeight: 700, color: "#38bdf8", fontSize: 11.5 }}>
          {probe.servingAp?.name} • {probe.skuProfile?.sku || "AP5010"}
          {probe.fromOtherFloor && (
            <span style={{ color: "#f59e0b", marginLeft: 5, fontSize: 10 }}>
              ({probe.sourceFloorName})
            </span>
          )}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#cbd5e1",
            marginTop: 2,
            fontSize: 10.5,
          }}
        >
          <span>SNR: {probe.snrDb} dB</span>
          <span>Est. PHY: ~{probe.estimatedPhyMbps} Mbps</span>
          <span>Dist: {probe.distance3dMeters}m</span>
        </div>
      </div>

      {/* Link Budget Breakdown */}
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#94a3b8" }}>
            Base EIRP ({probe.txPowerDbm}dBm + {probe.gainDbi}dBi):
          </span>
          <strong style={{ color: "#34d399" }}>+{probe.eirpDbm} dBm</strong>
        </div>

        {probe.patternLossDb > 0 && (
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#94a3b8" }}>Directional Beam Roll-off:</span>
            <strong style={{ color: "#fb923c" }}>
              -{probe.patternLossDb} dB
            </strong>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#94a3b8" }}>
            Free-Space Path Loss ({probe.distance3dMeters}m):
          </span>
          <strong style={{ color: "#cbd5e1" }}>-{probe.fsplDb} dB</strong>
        </div>

        {probe.slabLossDb > 0 && (
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#94a3b8" }}>
              Inter-Floor Slab ({probe.floorDelta} floor{probe.floorDelta > 1 ? "s" : ""}):
            </span>
            <strong style={{ color: "#f59e0b" }}>-{probe.slabLossDb} dB</strong>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#94a3b8" }}>
            Walls Penetrated ({probe.intersectedWalls.length}):
          </span>
          <strong
            style={{
              color:
                probe.wallLossDb > 0 ? "#facc15" : "#34d399",
            }}
          >
            {probe.wallLossDb > 0 ? `-${probe.wallLossDb} dB` : "0 dB (Line of Sight)"}
          </strong>
        </div>

        {/* List penetrated walls along the ray */}
        {probe.intersectedWalls.length > 0 && (
          <div
            style={{
              marginTop: 3,
              paddingTop: 4,
              borderTop: "1px dashed #334155",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              fontSize: 10,
              color: "#cbd5e1",
            }}
          >
            {probe.intersectedWalls.slice(0, 3).map((hit, idx) => (
              <div
                key={idx}
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 2,
                      background: hit.specColor,
                      display: "inline-block",
                    }}
                  />
                  {hit.specName} {hit.throughDoor ? "(Door)" : ""}
                </span>
                <span style={{ color: "#f87171" }}>-{hit.lossDb} dB</span>
              </div>
            ))}
            {probe.intersectedWalls.length > 3 && (
              <div style={{ color: "#94a3b8" }}>
                +{probe.intersectedWalls.length - 3} more wall(s)...
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Coordinates */}
      <div
        style={{
          marginTop: 6,
          paddingTop: 4,
          borderTop: "1px solid #1e293b",
          display: "flex",
          justifyContent: "space-between",
          color: "#64748b",
          fontSize: 9.5,
        }}
      >
        <span>
          Pos: ({probe.xMeters}m, {probe.yMeters}m)
        </span>
        <span>Noise Floor: -92 dBm</span>
      </div>
    </div>
  );
}
