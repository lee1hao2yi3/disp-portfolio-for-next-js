"use client";

import { useState, useMemo } from "react";
import { Column, Flex, Heading, Text } from "@once-ui-system/core";
import { XAIInputs } from "@/types/enterprise-ai";
import { calculateXAIRisk } from "@/lib/xai-math";

export function OptiRiskDemo() {
  const [inputs, setInputs] = useState<XAIInputs>({
    cashFlowVelocity: 14500,
    inflowVolatility: 22,
    utilityConsistency: 94,
    debtServiceRatio: 28,
  });

  const result = useMemo(() => calculateXAIRisk(inputs), [inputs]);

  return (
    <Column fillWidth gap="24">
      {/* Top Header & Badges */}
      <Flex wrap gap="8" horizontal="space-between" vertical="center">
        <Flex gap="8" wrap>
          <span
            style={{
              background: "rgba(16, 185, 129, 0.15)",
              color: "#10b981",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "0.25rem 0.65rem",
              borderRadius: "4px",
            }}
          >
            ✓ Two-Stage Constrained Optimization
          </span>
          <span
            style={{
              background: "rgba(59, 130, 246, 0.15)",
              color: "#60a5fa",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "0.25rem 0.65rem",
              borderRadius: "4px",
            }}
          >
            ✓ Marginal SHAP Value Decomposition
          </span>
          <span
            style={{
              background: "rgba(245, 158, 11, 0.15)",
              color: "#fbbf24",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "0.25rem 0.65rem",
              borderRadius: "4px",
            }}
          >
            ✓ Adverse Reason Codes (Bank Negara Ready)
          </span>
        </Flex>
      </Flex>

      {/* Main Grid: Controls on Left, Live XAI Metrics on Right */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1.5rem",
          alignItems: "start",
        }}
      >
        {/* Left Column: Interactive Feature Sliders */}
        <Column
          gap="20"
          style={{
            background: "var(--neutral-alpha-weak, rgba(255,255,255,0.02))",
            border: "1px solid var(--neutral-border-weak, #27272a)",
            borderRadius: "1rem",
            padding: "1.5rem",
          }}
        >
          <Heading variant="display-strong-xs">Underwriting Feature Vector</Heading>
          <Text variant="body-default-xs" onBackground="neutral-weak">
            Adjust real-time borrower financial metrics to observe instantaneous Probability of Default ($PD$) shifts and SHAP feature attributions.
          </Text>

          {/* Slider 1: Cash Flow Velocity */}
          <div>
            <Flex horizontal="space-between" vertical="center" marginBottom="4">
              <span style={{ fontSize: "0.8rem", fontWeight: 500 }}>Monthly Cash Flow Velocity</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#06b6d4" }}>
                RM {inputs.cashFlowVelocity.toLocaleString()}
              </span>
            </Flex>
            <input
              type="range"
              min="2000"
              max="25000"
              step="500"
              value={inputs.cashFlowVelocity}
              onChange={(e) => setInputs({ ...inputs, cashFlowVelocity: Number(e.target.value) })}
              style={{ width: "100%", accentColor: "#06b6d4", cursor: "pointer" }}
            />
            <Flex horizontal="space-between" style={{ fontSize: "0.7rem", opacity: 0.5, marginTop: "2px" }}>
              <span>RM 2,000 (Micro)</span>
              <span>RM 25,000 (SME Prime)</span>
            </Flex>
          </div>

          {/* Slider 2: Inflow Volatility */}
          <div>
            <Flex horizontal="space-between" vertical="center" marginBottom="4">
              <span style={{ fontSize: "0.8rem", fontWeight: 500 }}>Inflow Volatility (Coefficient of Variance)</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: inputs.inflowVolatility > 40 ? "#ef4444" : "#10b981" }}>
                {inputs.inflowVolatility}%
              </span>
            </Flex>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={inputs.inflowVolatility}
              onChange={(e) => setInputs({ ...inputs, inflowVolatility: Number(e.target.value) })}
              style={{ width: "100%", accentColor: inputs.inflowVolatility > 40 ? "#ef4444" : "#10b981", cursor: "pointer" }}
            />
            <Flex horizontal="space-between" style={{ fontSize: "0.7rem", opacity: 0.5, marginTop: "2px" }}>
              <span>0% (Stable Subscription)</span>
              <span>100% (High Volatility)</span>
            </Flex>
          </div>

          {/* Slider 3: Utility Consistency */}
          <div>
            <Flex horizontal="space-between" vertical="center" marginBottom="4">
              <span style={{ fontSize: "0.8rem", fontWeight: 500 }}>Operational Utility Payment Consistency</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: inputs.utilityConsistency < 80 ? "#f59e0b" : "#10b981" }}>
                {inputs.utilityConsistency}%
              </span>
            </Flex>
            <input
              type="range"
              min="50"
              max="100"
              step="1"
              value={inputs.utilityConsistency}
              onChange={(e) => setInputs({ ...inputs, utilityConsistency: Number(e.target.value) })}
              style={{ width: "100%", accentColor: "#10b981", cursor: "pointer" }}
            />
            <Flex horizontal="space-between" style={{ fontSize: "0.7rem", opacity: 0.5, marginTop: "2px" }}>
              <span>50% (Delinquency Risk)</span>
              <span>100% (Flawless Tenaga / Telco Settlement)</span>
            </Flex>
          </div>

          {/* Slider 4: Debt Service Ratio (DSR) */}
          <div>
            <Flex horizontal="space-between" vertical="center" marginBottom="4">
              <span style={{ fontSize: "0.8rem", fontWeight: 500 }}>Committed Debt Service Ratio (DSR)</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: inputs.debtServiceRatio > 45 ? "#ef4444" : "#06b6d4" }}>
                {inputs.debtServiceRatio}%
              </span>
            </Flex>
            <input
              type="range"
              min="10"
              max="70"
              step="1"
              value={inputs.debtServiceRatio}
              onChange={(e) => setInputs({ ...inputs, debtServiceRatio: Number(e.target.value) })}
              style={{ width: "100%", accentColor: inputs.debtServiceRatio > 45 ? "#ef4444" : "#06b6d4", cursor: "pointer" }}
            />
            <Flex horizontal="space-between" style={{ fontSize: "0.7rem", opacity: 0.5, marginTop: "2px" }}>
              <span>10% (Low Leverage)</span>
              <span>70% (Heavily Leveraged)</span>
            </Flex>
          </div>
        </Column>

        {/* Right Column: Stage 1 & Stage 2 XAI Output Panels */}
        <Column gap="16">
          {/* Stage 1: PD and Dynamic Safe Limit Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            {/* Probability of Default (PD) */}
            <div
              style={{
                background: "var(--neutral-alpha-weak, rgba(255,255,255,0.03))",
                border: "1px solid var(--neutral-border-weak, #27272a)",
                borderRadius: "12px",
                padding: "1.25rem",
              }}
            >
              <Text variant="body-default-xs" onBackground="neutral-weak">Stage 1: Default Probability ($PD$)</Text>
              <div style={{ fontSize: "2rem", fontWeight: 800, marginTop: "0.25rem", color: result.tierColor }}>
                {(result.probabilityOfDefault * 100).toFixed(2)}%
              </div>
              <span
                style={{
                  display: "inline-block",
                  marginTop: "0.35rem",
                  padding: "0.15rem 0.5rem",
                  borderRadius: "4px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  background: `${result.tierColor}20`,
                  color: result.tierColor,
                }}
              >
                {result.riskTier.toUpperCase()}
              </span>
            </div>

            {/* Stage 2: Dynamic Safe Exposure Limit */}
            <div
              style={{
                background: "var(--neutral-alpha-weak, rgba(255,255,255,0.03))",
                border: "1px solid var(--neutral-border-weak, #27272a)",
                borderRadius: "12px",
                padding: "1.25rem",
              }}
            >
              <Text variant="body-default-xs" onBackground="neutral-weak">Stage 2: Safe Credit Exposure</Text>
              <div style={{ fontSize: "2rem", fontWeight: 800, marginTop: "0.25rem", color: "#10b981" }}>
                RM {result.safeExposureLimit.toLocaleString()}
              </div>
              <span style={{ fontSize: "0.7rem", opacity: 0.6, display: "block", marginTop: "0.35rem" }}>
                Constrained by debt service headroom
              </span>
            </div>
          </div>

          {/* SHAP Marginal Value Waterfall */}
          <div
            style={{
              background: "var(--neutral-alpha-weak, rgba(255,255,255,0.03))",
              border: "1px solid var(--neutral-border-weak, #27272a)",
              borderRadius: "12px",
              padding: "1.25rem",
            }}
          >
            <Flex horizontal="space-between" vertical="center" marginBottom="12">
              <Text variant="body-strong-s">SHAP Feature Contribution Waterfall</Text>
              <span style={{ fontSize: "0.7rem", opacity: 0.6 }}>
                🟢 Mitigates Risk | 🔴 Drives Risk
              </span>
            </Flex>

            <Column gap="12">
              {result.shapBreakdown.map((s, idx) => {
                const isDriver = s.category === "driver";
                const barWidth = Math.min(Math.abs(s.contribution) * 45, 100);

                return (
                  <div key={idx}>
                    <Flex horizontal="space-between" style={{ fontSize: "0.75rem", marginBottom: "4px" }}>
                      <span>{s.feature}</span>
                      <span style={{ fontWeight: 600, color: isDriver ? "#ef4444" : "#10b981" }}>
                        {s.formattedContribution}
                      </span>
                    </Flex>
                    <div
                      style={{
                        height: "8px",
                        width: "100%",
                        background: "rgba(255,255,255,0.06)",
                        borderRadius: "4px",
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${barWidth}%`,
                          background: isDriver ? "#ef4444" : "#10b981",
                          borderRadius: "4px",
                          transition: "width 0.2s ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </Column>
          </div>

          {/* Adverse Reason Codes */}
          {result.adverseCodes.length > 0 && (
            <div
              style={{
                background: "rgba(239, 68, 68, 0.05)",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                borderRadius: "12px",
                padding: "1.25rem",
              }}
            >
              <Text variant="body-strong-s" style={{ color: "#f87171", marginBottom: "8px" }}>
                ⚠️ Adverse Reason Codes (Underwriting Transparency)
              </Text>
              <Column gap="8">
                {result.adverseCodes.map((ac) => (
                  <div key={ac.code} style={{ fontSize: "0.75rem" }}>
                    <strong>{ac.code}:</strong> {ac.title} – <span style={{ opacity: 0.8 }}>{ac.description}</span>
                  </div>
                ))}
              </Column>
            </div>
          )}
        </Column>
      </div>
    </Column>
  );
}
