"use client";

import { useState } from "react";
import { Column, Flex, Heading, Text, Button } from "@once-ui-system/core";
import { CoSecDemo, OptiRiskDemo, TelemetryDemo, PilotModal } from "@/components";

export default function EnterpriseAIPage() {
  const [activeTab, setActiveTab] = useState<"cosec" | "optirisk" | "telemetry">("cosec");
  const [pilotOpen, setPilotOpen] = useState(false);

  return (
    <Column
      as="section"
      maxWidth="m"
      horizontal="center"
      gap="l"
      paddingX="m"
      paddingBottom="64"
    >
      {/* Top Navigation & Grant Badge */}
      <Flex horizontal="space-between" vertical="center" fillWidth wrap gap="12">
        <Flex gap="8" vertical="center">
          <Button
            data-border="rounded"
            href="/work"
            variant="tertiary"
            size="s"
            prefixIcon="chevronLeft"
          >
            All Projects
          </Button>
          <span
            style={{
              background: "rgba(6, 182, 212, 0.15)",
              color: "#06b6d4",
              fontSize: "0.75rem",
              fontWeight: 700,
              padding: "0.3rem 0.65rem",
              borderRadius: "6px",
              letterSpacing: "0.02em",
            }}
          >
            🇲🇾 CRADLE GRANT & ENTERPRISE SUITE
          </span>
        </Flex>

        <Button
          variant="primary"
          size="s"
          onClick={() => setPilotOpen(true)}
        >
          Join Early Access Pilot 🚀
        </Button>
      </Flex>

      {/* Hero Header */}
      <Column maxWidth="s" gap="16" horizontal="center" style={{ textAlign: "center" }}>
        <Heading variant="display-strong-m">Enterprise AI Systems Suite</Heading>
        <Text variant="body-default-m" onBackground="neutral-weak">
          Interactive enterprise prototypes designed for Malaysian statutory compliance, explainable fintech underwriting, and high-throughput real-time telemetry.
        </Text>
      </Column>

      {/* Tab Switcher */}
      <Flex
        fillWidth
        gap="8"
        horizontal="center"
        wrap
        style={{
          background: "var(--neutral-alpha-weak, rgba(255,255,255,0.02))",
          padding: "0.4rem",
          borderRadius: "12px",
          border: "1px solid var(--neutral-border-weak, #27272a)",
          maxWidth: "680px",
          margin: "0 auto",
        }}
      >
        <button
          type="button"
          onClick={() => setActiveTab("cosec")}
          style={{
            flex: 1,
            minWidth: "160px",
            padding: "0.75rem 1rem",
            borderRadius: "8px",
            border: activeTab === "cosec" ? "1px solid #06b6d4" : "none",
            background: activeTab === "cosec" ? "rgba(6, 182, 212, 0.15)" : "transparent",
            color: activeTab === "cosec" ? "#06b6d4" : "inherit",
            fontWeight: activeTab === "cosec" ? 700 : 500,
            fontSize: "0.85rem",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
        >
          📜 CoSecAI (SSM CA2016)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("optirisk")}
          style={{
            flex: 1,
            minWidth: "160px",
            padding: "0.75rem 1rem",
            borderRadius: "8px",
            border: activeTab === "optirisk" ? "1px solid #10b981" : "none",
            background: activeTab === "optirisk" ? "rgba(16, 185, 129, 0.15)" : "transparent",
            color: activeTab === "optirisk" ? "#10b981" : "inherit",
            fontWeight: activeTab === "optirisk" ? 700 : 500,
            fontSize: "0.85rem",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
        >
          📊 OptiRisk (XAI Credit)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("telemetry")}
          style={{
            flex: 1,
            minWidth: "160px",
            padding: "0.75rem 1rem",
            borderRadius: "8px",
            border: activeTab === "telemetry" ? "1px solid #f59e0b" : "none",
            background: activeTab === "telemetry" ? "rgba(245, 158, 11, 0.15)" : "transparent",
            color: activeTab === "telemetry" ? "#f59e0b" : "inherit",
            fontWeight: activeTab === "telemetry" ? 700 : 500,
            fontSize: "0.85rem",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
        >
          ⚡ Telemetry & DuckDB
        </button>
      </Flex>

      {/* Tab Panels */}
      <Column fillWidth style={{ minHeight: "500px" }}>
        {activeTab === "cosec" && <CoSecDemo />}
        {activeTab === "optirisk" && <OptiRiskDemo />}
        {activeTab === "telemetry" && <TelemetryDemo />}
      </Column>

      {/* Lead Capture Modal */}
      <PilotModal isOpen={pilotOpen} onClose={() => setPilotOpen(false)} />
    </Column>
  );
}
