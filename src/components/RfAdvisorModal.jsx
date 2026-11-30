import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Gauge,
  Info,
  Radio,
  Signal,
  Sparkles,
  Wifi,
  X,
} from "lucide-react";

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
  const [hoveredPlanId, setHoveredPlanId] = useState(null);
  const [hoveredClose, setHoveredClose] = useState(false);

  useEffect(() => {
    if (!report) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [report, onClose]);

  if (!report) return null;

  const {
    floorAreaSqM,
    currentStats,
    minRequiredCount,
    extraNeeded,
    diagnostics = [],
    plans = [],
  } = report;

  const kpiCards = [
    {
      label: "Good Coverage",
      value: `${currentStats.goodPercent}%`,
      target: "Target: ≥ 98% (≥ -65 dBm)",
      valueColor: currentStats.goodPercent >= 95 ? "#34d399" : "#fbbf24",
      icon: Signal,
      iconColor: currentStats.goodPercent >= 95 ? "#34d399" : "#fbbf24",
    },
    {
      label: "Worst Indoor Spot",
      value: `${currentStats.minRssiDbm} dBm`,
      target: "Target: ≥ -60 dBm",
      valueColor: currentStats.minRssiDbm >= -62 ? "#34d399" : "#f87171",
      icon: Wifi,
      iconColor: currentStats.minRssiDbm >= -62 ? "#34d399" : "#f87171",
    },
    {
      label: "Avg Floor PHY Speed",
      value: `~${currentStats.avgPhyMbps} Mbps`,
      target: `Multi-stream ${rfBand} rate`,
      valueColor: "#38bdf8",
      icon: Gauge,
      iconColor: "#38bdf8",
    },
    {
      label: "AP Count Assessment",
      value: `${currentApCount} / ${minRequiredCount} APs`,
      target:
        extraNeeded > 0
          ? `Need +${extraNeeded} more AP${extraNeeded > 1 ? "s" : ""}`
          : "Hardware count sufficient",
      valueColor: currentApCount >= minRequiredCount ? "#34d399" : "#fb923c",
      icon: Cpu,
      iconColor: currentApCount >= minRequiredCount ? "#34d399" : "#fb923c",
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enterprise RF Coverage & Speed Advisor"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(7, 11, 20, 0.80)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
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
          maxWidth: 860,
          maxHeight: "90vh",
          background: "#0f172a",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          borderRadius: 16,
          boxShadow:
            "0 24px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.04)",
          color: "#f8fafc",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            padding: "18px 22px",
            background: "rgba(17, 24, 39, 0.72)",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: "rgba(56, 189, 248, 0.12)",
                border: "1px solid rgba(56, 189, 248, 0.24)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Radio size={18} color="#38bdf8" />
            </div>

            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: "-0.015em",
                    color: "#f8fafc",
                  }}
                >
                  Enterprise RF Coverage & Speed Advisor
                </h2>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    background:
                      extraNeeded > 0
                        ? "rgba(239, 68, 68, 0.14)"
                        : "rgba(16, 185, 129, 0.14)",
                    border:
                      extraNeeded > 0
                        ? "1px solid rgba(239, 68, 68, 0.30)"
                        : "1px solid rgba(16, 185, 129, 0.30)",
                    color: extraNeeded > 0 ? "#fca5a5" : "#6ee7b7",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "3px 9px",
                    borderRadius: 999,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {extraNeeded > 0 ? (
                    <AlertTriangle size={12} />
                  ) : (
                    <CheckCircle2 size={12} />
                  )}
                  {extraNeeded > 0
                    ? `Action Needed: Add +${extraNeeded} AP${extraNeeded > 1 ? "s" : ""}`
                    : `${minRequiredCount} AP${minRequiredCount === 1 ? "" : "s"} Sufficient`}
                </span>
              </div>

              <div
                style={{
                  fontSize: 12,
                  color: "#94a3b8",
                  marginTop: 4,
                  fontVariantNumeric: "tabular-nums",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>
                  Floor Area: <strong style={{ color: "#cbd5e1", fontWeight: 600 }}>{floorAreaSqM} m²</strong>
                </span>
                <span style={{ color: "#475569" }}>•</span>
                <span>
                  Band: <strong style={{ color: "#cbd5e1", fontWeight: 600 }}>{rfBand}</strong>
                </span>
                <span style={{ color: "#475569" }}>•</span>
                <span>
                  Placed:{" "}
                  <strong style={{ color: "#cbd5e1", fontWeight: 600 }}>
                    {currentApCount} AP{currentApCount === 1 ? "" : "s"}
                  </strong>
                </span>
                <span style={{ color: "#475569" }}>•</span>
                <span>
                  Recommended Min:{" "}
                  <strong style={{ color: "#34d399", fontWeight: 600 }}>
                    {minRequiredCount} AP{minRequiredCount === 1 ? "" : "s"}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            onMouseEnter={() => setHoveredClose(true)}
            onMouseLeave={() => setHoveredClose(false)}
            aria-label="Close RF Advisor"
            title="Close (Esc)"
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: hoveredClose
                ? "rgba(51, 65, 85, 0.85)"
                : "rgba(30, 41, 59, 0.65)",
              border: "1px solid rgba(148, 163, 184, 0.18)",
              color: hoveredClose ? "#f8fafc" : "#94a3b8",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "background 140ms ease, color 140ms ease",
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div
          style={{
            padding: "20px 22px 22px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {/* 1. Current Floor KPI Snapshot */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: 12,
            }}
          >
            {kpiCards.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} style={metricCardStyle}>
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
                        fontSize: 11.5,
                        fontWeight: 500,
                        color: "#94a3b8",
                      }}
                    >
                      {kpi.label}
                    </span>
                    <Icon size={14} color={kpi.iconColor} style={{ opacity: 0.85, flexShrink: 0 }} />
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      color: kpi.valueColor,
                      fontVariantNumeric: "tabular-nums",
                      lineHeight: 1.2,
                    }}
                  >
                    {kpi.value}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#64748b",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {kpi.target}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2. Diagnostic Root-Cause Analysis */}
          <div>
            <div style={sectionHeadingStyle}>
              <AlertCircle size={13} color="#94a3b8" />
              <span>Root-Cause Diagnosis</span>
              {diagnostics.length > 0 && (
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 600,
                    color: "#94a3b8",
                    background: "rgba(148, 163, 184, 0.12)",
                    padding: "1px 7px",
                    borderRadius: 999,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {diagnostics.length}
                </span>
              )}
            </div>

            {diagnostics.length === 0 ? (
              <div
                style={{
                  background: "#111827",
                  border: "1px solid rgba(16, 185, 129, 0.24)",
                  borderRadius: 10,
                  padding: "13px 15px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 12.5,
                  color: "#cbd5e1",
                }}
              >
                <CheckCircle2 size={16} color="#34d399" />
                <span>
                  Current AP placement and radio headroom meet enterprise coverage targets across this floor.
                </span>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {diagnostics.map((d, i) => {
                  const sev = getSeverityStyle(d.severity);
                  const SevIcon = sev.icon;
                  return (
                    <div
                      key={i}
                      style={{
                        background: "#111827",
                        border: "1px solid rgba(148, 163, 184, 0.16)",
                        borderLeft: `3px solid ${sev.accent}`,
                        borderRadius: 10,
                        padding: "12px 14px",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 7,
                          background: sev.softBg,
                          border: `1px solid ${sev.softBorder}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      >
                        <SevIcon size={14} color={sev.iconColor} />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: "#f1f5f9",
                            marginBottom: 3,
                            lineHeight: 1.35,
                          }}
                        >
                          {d.title}
                        </div>
                        <div
                          style={{
                            fontSize: 12.5,
                            color: "#94a3b8",
                            lineHeight: 1.5,
                          }}
                        >
                          {d.detail}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. Actionable 1-Click Upgrade / Placement Plans */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <div style={{ ...sectionHeadingStyle, marginBottom: 0 }}>
                <Sparkles size={13} color="#38bdf8" />
                <span>Recommended Plans</span>
              </div>
              <span style={{ fontSize: 11.5, color: "#64748b" }}>
                Apply directly to active floor plan
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {plans.map((plan) => {
                const theme = getPlanTheme(plan.badgeColor);
                const isHovered = hoveredPlanId === plan.id;
                const isPrimary = plan.id === "recommended_coverage";

                return (
                  <div
                    key={plan.id}
                    onMouseEnter={() => setHoveredPlanId(plan.id)}
                    onMouseLeave={() => setHoveredPlanId(null)}
                    style={{
                      background: isHovered
                        ? "rgba(21, 31, 49, 0.96)"
                        : "#111827",
                      border: `1px solid ${
                        isHovered || isPrimary
                          ? theme.cardBorder
                          : "rgba(148, 163, 184, 0.16)"
                      }`,
                      borderRadius: 12,
                      padding: "16px 18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 18,
                      flexWrap: "wrap",
                      transition: "border-color 150ms ease, background 150ms ease",
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 260 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 8,
                          marginBottom: 6,
                        }}
                      >
                        <span
                          style={{
                            background: theme.badgeBg,
                            border: `1px solid ${theme.badgeBorder}`,
                            color: theme.badgeText,
                            fontSize: 11,
                            fontWeight: 600,
                            padding: "2px 9px",
                            borderRadius: 999,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {plan.badge}
                        </span>
                        <strong
                          style={{
                            fontSize: 14,
                            fontWeight: 700,
                            color: "#f8fafc",
                            letterSpacing: "-0.01em",
                          }}
                        >
                          {plan.title}
                        </strong>
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          color: "#cbd5e1",
                          lineHeight: 1.45,
                        }}
                      >
                        {plan.summary}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "#94a3b8",
                          marginTop: 5,
                          lineHeight: 1.45,
                        }}
                      >
                        <strong style={{ color: "#cbd5e1", fontWeight: 600 }}>
                          Why:
                        </strong>{" "}
                        {plan.why}
                      </div>
                    </div>

                    {/* Projected Outcome Metrics + Apply Button */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          background: "rgba(15, 23, 42, 0.78)",
                          border: "1px solid rgba(148, 163, 184, 0.14)",
                          borderRadius: 10,
                          padding: "8px 12px",
                          minWidth: 174,
                          fontSize: 11.5,
                          lineHeight: 1.65,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        <div style={metricRowStyle}>
                          <span style={{ color: "#94a3b8" }}>Good Coverage</span>
                          <strong style={{ color: "#34d399", fontWeight: 700 }}>
                            {plan.stats.goodPercent}%
                          </strong>
                        </div>
                        <div style={metricRowStyle}>
                          <span style={{ color: "#94a3b8" }}>Worst Spot</span>
                          <strong style={{ color: "#38bdf8", fontWeight: 700 }}>
                            {plan.stats.minRssiDbm} dBm
                          </strong>
                        </div>
                        <div style={metricRowStyle}>
                          <span style={{ color: "#94a3b8" }}>Avg Speed</span>
                          <strong style={{ color: "#fbbf24", fontWeight: 700 }}>
                            ~{plan.stats.avgPhyMbps} Mbps
                          </strong>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onApplyPlan(plan)}
                        style={{
                          background: isHovered ? theme.btnHover : theme.btnBg,
                          color: "#ffffff",
                          border: `1px solid ${theme.btnBorder}`,
                          padding: "10px 15px",
                          borderRadius: 9,
                          fontSize: 12.5,
                          fontWeight: 600,
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.25)",
                          transition: "background 140ms ease, transform 120ms ease",
                        }}
                      >
                        <span>Apply Plan</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getSeverityStyle(severity) {
  if (severity === "critical") {
    return {
      accent: "rgba(239, 68, 68, 0.78)",
      iconColor: "#f87171",
      softBg: "rgba(239, 68, 68, 0.12)",
      softBorder: "rgba(239, 68, 68, 0.24)",
      icon: AlertCircle,
    };
  }
  if (severity === "warning") {
    return {
      accent: "rgba(245, 158, 11, 0.78)",
      iconColor: "#fbbf24",
      softBg: "rgba(245, 158, 11, 0.12)",
      softBorder: "rgba(245, 158, 11, 0.24)",
      icon: AlertTriangle,
    };
  }
  return {
    accent: "rgba(56, 189, 248, 0.72)",
    iconColor: "#38bdf8",
    softBg: "rgba(56, 189, 248, 0.12)",
    softBorder: "rgba(56, 189, 248, 0.24)",
    icon: Info,
  };
}

function getPlanTheme(badgeColor) {
  const normalized = (badgeColor || "").toLowerCase();
  if (normalized === "#10b981") {
    return {
      badgeBg: "rgba(16, 185, 129, 0.14)",
      badgeBorder: "rgba(16, 185, 129, 0.30)",
      badgeText: "#6ee7b7",
      cardBorder: "rgba(16, 185, 129, 0.34)",
      btnBg: "#059669",
      btnHover: "#10b981",
      btnBorder: "rgba(52, 211, 153, 0.35)",
    };
  }
  if (normalized === "#a855f7") {
    return {
      badgeBg: "rgba(168, 85, 247, 0.14)",
      badgeBorder: "rgba(168, 85, 247, 0.30)",
      badgeText: "#d8b4fe",
      cardBorder: "rgba(168, 85, 247, 0.34)",
      btnBg: "#7c3aed",
      btnHover: "#8b5cf6",
      btnBorder: "rgba(192, 132, 252, 0.35)",
    };
  }
  return {
    badgeBg: "rgba(56, 189, 248, 0.14)",
    badgeBorder: "rgba(56, 189, 248, 0.30)",
    badgeText: "#7dd3fc",
    cardBorder: "rgba(56, 189, 248, 0.34)",
    btnBg: "#0284c7",
    btnHover: "#0ea5e9",
    btnBorder: "rgba(56, 189, 248, 0.35)",
  };
}

const metricCardStyle = {
  background: "#111827",
  border: "1px solid rgba(148, 163, 184, 0.16)",
  borderRadius: 12,
  padding: "13px 15px",
  display: "flex",
  flexDirection: "column",
  gap: 6,
};

const sectionHeadingStyle = {
  display: "flex",
  alignItems: "center",
  gap: 7,
  fontSize: 11,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "#94a3b8",
  marginBottom: 10,
};

const metricRowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
};
