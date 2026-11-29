import React from "react";

/**
 * AI RF Coverage & Speed Advisor Modal
 * Explains WHY existing APs on the floor fall short of best coverage + speed,
 * calculates HOW MANY Enterprise APs are needed, and lets the user apply
 * the recommended plan with 1 click.
 */
export default function RfAdvisorModal({
  report,
  rfBand,
  currentApCount,
  onApplyPlan,
  onClose,
}) {
  if (!report) return null;

  const {
    floorAreaSqM,
    currentStats,
    minRequiredCount,
    extraNeeded,
    diagnostics,
    plans,
  } = report;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(9, 13, 22, 0.78)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 820,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#0f172a",
          border: "1px solid #334155",
          borderRadius: 14,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.75)",
          padding: 22,
          color: "#f8fafc",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #1e293b",
            paddingBottom: 12,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 17,
                fontWeight: 800,
              }}
            >
              <span>Enterprise RF Coverage & Speed Advisor</span>
              <span
                style={{
                  background: extraNeeded > 0 ? "#dc2626" : "#059669",
                  color: "#fff",
                  fontSize: 11,
                  padding: "2px 8px",
                  borderRadius: 99,
                }}
              >
                {extraNeeded > 0
                  ? `Action Needed: Add +${extraNeeded} AP${extraNeeded > 1 ? "s" : ""}`
                  : `${minRequiredCount} APs Sufficient`}
              </span>
            </div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>
              Floor Area: {floorAreaSqM} m² • Active Band: {rfBand} • Currently
              Placed: {currentApCount} AP(s) • Recommended Minimum:{" "}
              <strong style={{ color: "#34d399" }}>
                {minRequiredCount} AP(s)
              </strong>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: "#1e293b",
              border: "1px solid #475569",
              color: "#cbd5e1",
              padding: "6px 12px",
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>

        {/* 1. Current Floor KPI Snapshot */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 10,
          }}
        >
          <div style={metricCardStyle}>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>
              Current Good Coverage
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color:
                  currentStats.goodPercent >= 95 ? "#34d399" : "#facc15",
              }}
            >
              {currentStats.goodPercent}%
            </div>
            <div style={{ fontSize: 10, color: "#64748b" }}>
              Target: ≥ 98% (≥ -65 dBm)
            </div>
          </div>

          <div style={metricCardStyle}>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>
              Worst Indoor Spot
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color:
                  currentStats.minRssiDbm >= -62 ? "#34d399" : "#f87171",
              }}
            >
              {currentStats.minRssiDbm} dBm
            </div>
            <div style={{ fontSize: 10, color: "#64748b" }}>
              Target: ≥ -60 dBm
            </div>
          </div>

          <div style={metricCardStyle}>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>
              Avg Floor PHY Speed
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: "#38bdf8",
              }}
            >
              ~{currentStats.avgPhyMbps} Mbps
            </div>
            <div style={{ fontSize: 10, color: "#64748b" }}>
              Multi-stream {rfBand} rate
            </div>
          </div>

          <div style={metricCardStyle}>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>
              AP Count Assessment
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color:
                  currentApCount >= minRequiredCount ? "#34d399" : "#fb923c",
              }}
            >
              {currentApCount} / {minRequiredCount} APs
            </div>
            <div style={{ fontSize: 10, color: "#64748b" }}>
              {extraNeeded > 0
                ? `Need +${extraNeeded} more AP(s)`
                : "Hardware count OK"}
            </div>
          </div>
        </div>

        {/* 2. Diagnostic Root-Cause Analysis ("Why Current Setup Falls Short") */}
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              textTransform: "uppercase",
              color: "#94a3b8",
              marginBottom: 8,
            }}
          >
            Why Current Setup Needs Adjustment (Root-Cause Diagnosis)
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {diagnostics.map((d, i) => {
              const borderColor =
                d.severity === "critical"
                  ? "#ef4444"
                  : d.severity === "warning"
                  ? "#f59e0b"
                  : "#38bdf8";
              return (
                <div
                  key={i}
                  style={{
                    background: "#111827",
                    borderLeft: `4px solid ${borderColor}`,
                    borderRadius: 8,
                    padding: "10px 12px",
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#f8fafc",
                      marginBottom: 3,
                    }}
                  >
                    {d.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#cbd5e1",
                      lineHeight: 1.45,
                    }}
                  >
                    {d.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Actionable 1-Click Upgrade / Placement Plans */}
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              textTransform: "uppercase",
              color: "#94a3b8",
              marginBottom: 8,
            }}
          >
            Recommended Solutions (Click to Apply to Floor Plan)
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {plans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  background: "#111827",
                  border: `1px solid ${plan.badgeColor}`,
                  borderRadius: 10,
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: 1, minWidth: 260 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        background: plan.badgeColor,
                        color: "#0b0f19",
                        fontSize: 10.5,
                        fontWeight: 800,
                        padding: "2px 8px",
                        borderRadius: 99,
                      }}
                    >
                      {plan.badge}
                    </span>
                    <strong style={{ fontSize: 14 }}>{plan.title}</strong>
                  </div>
                  <div style={{ fontSize: 12, color: "#cbd5e1" }}>
                    {plan.summary}
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: "#94a3b8",
                      marginTop: 3,
                    }}
                  >
                    <strong>Why:</strong> {plan.why}
                  </div>
                </div>

                {/* Projected Outcome Metrics + Apply Button */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      textAlign: "right",
                      fontSize: 11.5,
                      lineHeight: 1.5,
                    }}
                  >
                    <div>
                      Good Coverage:{" "}
                      <strong style={{ color: "#34d399" }}>
                        {plan.stats.goodPercent}%
                      </strong>
                    </div>
                    <div>
                      Worst Spot:{" "}
                      <strong style={{ color: "#38bdf8" }}>
                        {plan.stats.minRssiDbm} dBm
                      </strong>
                    </div>
                    <div>
                      Avg Speed:{" "}
                      <strong style={{ color: "#facc15" }}>
                        ~{plan.stats.avgPhyMbps} Mbps
                      </strong>
                    </div>
                  </div>

                  <button
                    onClick={() => onApplyPlan(plan)}
                    style={{
                      background: plan.badgeColor,
                      color: "#0b0f19",
                      border: "none",
                      padding: "9px 14px",
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 800,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Apply This Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const metricCardStyle = {
  background: "#111827",
  border: "1px solid #1e293b",
  borderRadius: 8,
  padding: "10px 12px",
};
