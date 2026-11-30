import React, { useEffect, useRef, useState } from "react";
import { Wifi } from "lucide-react";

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

  const tooltipWidth = 296;
  const clampedLeft = Math.max(
    12,
    Math.min(window.innerWidth - tooltipWidth - 14, screenX + 18)
  );
  const clampedTop = Math.max(
    12,
    Math.min(window.innerHeight - 280, screenY + 16)
  );

  return (
    <div
      style={{
        position: "fixed",
        left: clampedLeft,
        top: clampedTop,
        width: tooltipWidth,
        background: isMoving ? "rgba(11, 16, 27, 0.56)" : "#0b101b",
        backdropFilter: isMoving ? "blur(4px)" : "none",
        opacity: isMoving ? 0.28 : 1,
        transition: "opacity 140ms ease, background 140ms ease",
        border: "1px solid rgba(148, 163, 184, 0.22)",
        borderTop: `2.5px solid ${probe.qualityColor}`,
        borderRadius: 10,
        padding: "10px 12px",
        color: "#f8fafc",
        fontSize: 11,
        fontVariantNumeric: "tabular-nums",
        boxShadow: isMoving
          ? "0 4px 14px rgba(0, 0, 0, 0.25)"
          : "0 16px 36px rgba(0, 0, 0, 0.65)",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      {/* Top Row: RSSI dBm + Band Badge + Quality Pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          marginBottom: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: probe.qualityColor,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {probe.rssiDbm} dBm
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: "#94a3b8",
              background: "rgba(148, 163, 184, 0.12)",
              padding: "1px 5px",
              borderRadius: 4,
            }}
          >
            {probe.band}
          </span>
        </div>
        <span
          style={{
            background: probe.qualityColor,
            color: "#0b101b",
            padding: "2px 8px",
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 10,
            letterSpacing: "0.02em",
            lineHeight: 1.3,
          }}
        >
          {probe.qualityLabel}
        </span>
      </div>

      {/* Serving Access Point & Key RF Metrics */}
      <div
        style={{
          background: "rgba(15, 23, 42, 0.88)",
          borderRadius: 8,
          padding: "7px 9px",
          marginBottom: 8,
          border: "1px solid rgba(148, 163, 184, 0.14)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontWeight: 600,
            color: probe.servingCount === 0 ? "#f87171" : "#38bdf8",
            fontSize: 11.5,
            marginBottom: 6,
          }}
        >
          <Wifi size={12} strokeWidth={2.2} style={{ flexShrink: 0 }} />
          {probe.servingCount === 0 ? (
            <>
              <span
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                No Serving AP (Below -75 dBm)
              </span>
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: 9.5,
                  fontWeight: 600,
                  color: "#fca5a5",
                  background: "rgba(239, 68, 68, 0.14)",
                  padding: "1px 6px",
                  borderRadius: 4,
                  whiteSpace: "nowrap",
                }}
              >
                0 APs
              </span>
            </>
          ) : (
            <>
              <span
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {probe.servingAp?.name}
              </span>
              <span style={{ color: "#64748b", fontWeight: 500 }}>·</span>
              <span style={{ color: "#cbd5e1", fontSize: 10.5, fontWeight: 500 }}>
                {probe.skuProfile?.sku || "NW-400"}
              </span>
              {probe.fromOtherFloor && (
                <span
                  style={{
                    color: "#fbbf24",
                    fontSize: 9.5,
                    fontWeight: 600,
                    background: "rgba(245, 158, 11, 0.14)",
                    padding: "1px 5px",
                    borderRadius: 4,
                    whiteSpace: "nowrap",
                  }}
                >
                  {probe.sourceFloorName}
                </span>
              )}
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: 9.5,
                  fontWeight: 600,
                  color: probe.servingCount === 1 ? "#fbbf24" : "#34d399",
                  background:
                    probe.servingCount === 1
                      ? "rgba(245, 158, 11, 0.14)"
                      : "rgba(16, 185, 129, 0.14)",
                  padding: "1px 6px",
                  borderRadius: 4,
                  whiteSpace: "nowrap",
                }}
              >
                {probe.servingCount === 1
                  ? "1 AP (No Backup)"
                  : `${probe.servingCount} Serving APs`}
              </span>
            </>
          )}
        </div>

        {probe.servingCount === 0 && probe.nearestUnreachableLink && (
          <div
            style={{
              fontSize: 10,
              color: "#94a3b8",
              marginBottom: 5,
            }}
          >
            Nearest: {probe.nearestUnreachableLink.ap?.name} (
            {probe.nearestUnreachableLink.rssiDbm} dBm)
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.25fr 0.85fr",
            gap: 6,
            paddingTop: 5,
            borderTop: "1px solid rgba(148, 163, 184, 0.12)",
          }}
        >
          <div>
            <div style={metricLabelStyle}>SNR</div>
            <div style={metricValueStyle}>{probe.snrDb} dB</div>
          </div>
          <div style={{ borderLeft: "1px solid rgba(148, 163, 184, 0.12)", paddingLeft: 7 }}>
            <div style={metricLabelStyle}>Est. PHY</div>
            <div style={metricValueStyle}>
              {probe.servingCount === 0 ? "0 Mbps" : `~${probe.estimatedPhyMbps} Mbps`}
            </div>
          </div>
          <div style={{ borderLeft: "1px solid rgba(148, 163, 184, 0.12)", paddingLeft: 7 }}>
            <div style={metricLabelStyle}>Dist</div>
            <div style={metricValueStyle}>{probe.distance3dMeters}m</div>
          </div>
        </div>

        {probe.secondaryLinks && probe.secondaryLinks.length > 0 && (
          <div
            style={{
              marginTop: 6,
              paddingTop: 5,
              borderTop: "1px dashed rgba(148, 163, 184, 0.18)",
              display: "flex",
              flexDirection: "column",
              gap: 3,
              fontSize: 10,
            }}
          >
            <div
              style={{
                color: "#7dd3fc",
                fontWeight: 600,
                fontSize: 9.5,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              Backup Serving APs ({probe.secondaryLinks.length})
            </div>
            {probe.secondaryLinks.slice(0, 3).map((link) => (
              <div
                key={link.ap.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 6,
                  color: "#cbd5e1",
                }}
              >
                <span
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {link.ap.name} · {link.skuProfile?.sku}
                  {link.fromOtherFloor ? ` (${link.sourceFloorName})` : ""}
                </span>
                <span style={{ color: "#38bdf8", fontWeight: 600, flexShrink: 0 }}>
                  {link.rssiDbm} dBm
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Link Budget Breakdown */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={budgetRowStyle}>
          <span style={budgetLabelStyle}>
            Base EIRP ({probe.txPowerDbm}dBm + {probe.gainDbi}dBi)
          </span>
          <strong style={{ color: "#34d399", fontWeight: 600 }}>
            +{probe.eirpDbm} dBm
          </strong>
        </div>

        {probe.patternLossDb > 0 && (
          <div style={budgetRowStyle}>
            <span style={budgetLabelStyle}>Directional Roll-off</span>
            <strong style={{ color: "#fb923c", fontWeight: 600 }}>
              -{probe.patternLossDb} dB
            </strong>
          </div>
        )}

        <div style={budgetRowStyle}>
          <span style={budgetLabelStyle}>
            Free-Space Loss ({probe.distance3dMeters}m)
          </span>
          <strong style={{ color: "#cbd5e1", fontWeight: 600 }}>
            -{probe.fsplDb} dB
          </strong>
        </div>

        {probe.slabLossDb > 0 && (
          <div style={budgetRowStyle}>
            <span style={budgetLabelStyle}>
              Floor Slab ({probe.floorDelta} floor{probe.floorDelta > 1 ? "s" : ""})
            </span>
            <strong style={{ color: "#fbbf24", fontWeight: 600 }}>
              -{probe.slabLossDb} dB
            </strong>
          </div>
        )}

        <div style={budgetRowStyle}>
          <span style={budgetLabelStyle}>
            Walls Penetrated ({probe.intersectedWalls.length})
          </span>
          <strong
            style={{
              color: probe.wallLossDb > 0 ? "#facc15" : "#34d399",
              fontWeight: 600,
            }}
          >
            {probe.wallLossDb > 0 ? `-${probe.wallLossDb} dB` : "0 dB (LOS)"}
          </strong>
        </div>

        {/* List penetrated walls along the ray */}
        {probe.intersectedWalls.length > 0 && (
          <div
            style={{
              marginTop: 2,
              paddingTop: 5,
              borderTop: "1px dashed rgba(148, 163, 184, 0.2)",
              display: "flex",
              flexDirection: "column",
              gap: 3,
              fontSize: 10,
              color: "#cbd5e1",
            }}
          >
            {probe.intersectedWalls.slice(0, 3).map((hit, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    minWidth: 0,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 2,
                      background: hit.specColor,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {hit.specName}
                    {hit.throughDoor ? " (Door)" : ""}
                  </span>
                </span>
                <span style={{ color: "#f87171", fontWeight: 600, flexShrink: 0 }}>
                  -{hit.lossDb} dB
                </span>
              </div>
            ))}
            {probe.intersectedWalls.length > 3 && (
              <div style={{ color: "#64748b", fontSize: 9.5 }}>
                +{probe.intersectedWalls.length - 3} more wall(s)
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Coordinates */}
      <div
        style={{
          marginTop: 7,
          paddingTop: 5,
          borderTop: "1px solid rgba(148, 163, 184, 0.14)",
          display: "flex",
          justifyContent: "space-between",
          color: "#64748b",
          fontSize: 9.5,
        }}
      >
        <span>
          Pos: ({probe.xMeters}m, {probe.yMeters}m)
        </span>
        <span>Noise: -92 dBm</span>
      </div>
    </div>
  );
}

const metricLabelStyle = {
  fontSize: 9,
  fontWeight: 600,
  color: "#64748b",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  lineHeight: 1.2,
};

const metricValueStyle = {
  fontSize: 11,
  fontWeight: 600,
  color: "#e2e8f0",
  marginTop: 1,
  whiteSpace: "nowrap",
};

const budgetRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 8,
  lineHeight: 1.35,
};

const budgetLabelStyle = {
  color: "#94a3b8",
  fontSize: 10.5,
};
