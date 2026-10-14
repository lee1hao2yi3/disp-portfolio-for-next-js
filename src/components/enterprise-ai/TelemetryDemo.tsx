"use client";

import { useState, useEffect, useRef } from "react";
import { Column, Flex, Heading, Text, Button } from "@once-ui-system/core";
import { TelemetryPoint, SQLQueryResult } from "@/types/enterprise-ai";
import {
  generateTelemetryBatch,
  DUCKDB_PRESET_QUERIES,
  executeMockDuckDBQuery,
} from "@/lib/telemetry-sim";

export function TelemetryDemo() {
  const [data, setData] = useState<TelemetryPoint[]>([]);
  const [activeQueryId, setActiveQueryId] = useState<string>("latest");
  const [queryResult, setQueryResult] = useState<SQLQueryResult | null>(null);
  const [running, setRunning] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Initialize data on mount
  useEffect(() => {
    const initial = generateTelemetryBatch(12);
    setData(initial);
    setQueryResult(executeMockDuckDBQuery("latest", initial));
  }, []);

  // Periodic streaming ingestion ticker
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setData((prev) => {
        const nextBatch = generateTelemetryBatch(1);
        const updated = [...prev.slice(-18), ...nextBatch];
        return updated;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [running]);

  // Keep query results fresh
  useEffect(() => {
    if (data.length > 0) {
      setQueryResult(executeMockDuckDBQuery(activeQueryId, data));
    }
  }, [data, activeQueryId]);

  // Animated canvas pulse
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame: number;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Draw subtle grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Draw telemetry pulse sine wave
      ctx.beginPath();
      ctx.strokeStyle = "#06b6d4";
      ctx.lineWidth = 2;

      for (let x = 0; x < w; x += 3) {
        const y = h / 2 + Math.sin((x + offset) * 0.04) * 22 + Math.cos((x + offset * 0.5) * 0.08) * 12;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      offset += 2;
      frame = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(frame);
  }, []);

  const latest = data[data.length - 1];

  return (
    <Column fillWidth gap="24">
      {/* Top badges */}
      <Flex wrap gap="8" horizontal="space-between" vertical="center">
        <Flex gap="8" wrap>
          <span
            style={{
              background: "rgba(6, 182, 212, 0.15)",
              color: "#06b6d4",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "0.25rem 0.65rem",
              borderRadius: "4px",
            }}
          >
            ⚡ Ingestion: ~25,200 events/sec
          </span>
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
            ⏱ Micro-Batch Latency: 12.8ms
          </span>
          <span
            style={{
              background: "rgba(245, 158, 11, 0.15)",
              color: "#f59e0b",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "0.25rem 0.65rem",
              borderRadius: "4px",
            }}
          >
            🦆 Embedded DuckDB Analytical Engine
          </span>
        </Flex>

        <Button
          variant="tertiary"
          size="s"
          onClick={() => setRunning(!running)}
        >
          {running ? "⏸ Pause Stream" : "▶ Resume Stream"}
        </Button>
      </Flex>

      {/* Real-Time Telemetry Monitor Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
        }}
      >
        <div
          style={{
            background: "var(--neutral-alpha-weak, rgba(255,255,255,0.03))",
            border: "1px solid var(--neutral-border-weak, #27272a)",
            borderRadius: "12px",
            padding: "1rem 1.25rem",
          }}
        >
          <Text variant="body-default-xs" onBackground="neutral-weak">Live Ingestion Throughput</Text>
          <div style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.25rem", color: "#06b6d4" }}>
            {latest ? `${latest.throughput.toLocaleString()} eps` : "24,800 eps"}
          </div>
          <span style={{ fontSize: "0.7rem", opacity: 0.6 }}>Distributed edge clusters</span>
        </div>

        <div
          style={{
            background: "var(--neutral-alpha-weak, rgba(255,255,255,0.03))",
            border: "1px solid var(--neutral-border-weak, #27272a)",
            borderRadius: "12px",
            padding: "1rem 1.25rem",
          }}
        >
          <Text variant="body-default-xs" onBackground="neutral-weak">Pipeline Transit Latency</Text>
          <div style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.25rem", color: "#10b981" }}>
            {latest ? `${latest.latency} ms` : "12.4 ms"}
          </div>
          <span style={{ fontSize: "0.7rem", opacity: 0.6 }}>p99 Sub-18ms SLA</span>
        </div>

        <div
          style={{
            background: "var(--neutral-alpha-weak, rgba(255,255,255,0.03))",
            border: "1px solid var(--neutral-border-weak, #27272a)",
            borderRadius: "12px",
            padding: "1rem 1.25rem",
          }}
        >
          <Text variant="body-default-xs" onBackground="neutral-weak">Z-Score Anomaly Score</Text>
          <div style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.25rem", color: latest && latest.anomalyScore > 2.5 ? "#ef4444" : "#10b981" }}>
            {latest ? latest.anomalyScore : "0.45"}
          </div>
          <span style={{ fontSize: "0.7rem", opacity: 0.6 }}>Threshold: 2.50</span>
        </div>
      </div>

      {/* Live Animated Pulse Canvas */}
      <div
        style={{
          background: "var(--neutral-alpha-weak, rgba(255,255,255,0.02))",
          border: "1px solid var(--neutral-border-weak, #27272a)",
          borderRadius: "12px",
          padding: "1rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Flex horizontal="space-between" vertical="center" marginBottom="8">
          <Text variant="body-strong-xs" style={{ textTransform: "uppercase", letterSpacing: "0.05em", opacity: 0.8 }}>
            Real-Time Stream Waveform Oscilloscope
          </Text>
          <span style={{ fontSize: "0.7rem", color: "#06b6d4" }}>● LIVE FEED</span>
        </Flex>
        <canvas
          ref={canvasRef}
          width={600}
          height={80}
          style={{ width: "100%", height: "80px", display: "block" }}
        />
      </div>

      {/* Embedded DuckDB / SQL Terminal Section */}
      <Column
        gap="16"
        style={{
          background: "var(--neutral-alpha-weak, rgba(255,255,255,0.02))",
          border: "1px solid var(--neutral-border-weak, #27272a)",
          borderRadius: "1rem",
          padding: "1.5rem",
        }}
      >
        <Flex horizontal="space-between" vertical="center" wrap gap="8">
          <Column gap="2">
            <Heading variant="display-strong-xs">DuckDB SQL In-Process Analytics Terminal</Heading>
            <Text variant="body-default-xs" onBackground="neutral-weak">
              Query streaming columnar memory frames in sub-millisecond execution times.
            </Text>
          </Column>

          {queryResult && (
            <span
              style={{
                background: "rgba(16, 185, 129, 0.15)",
                color: "#10b981",
                padding: "0.25rem 0.65rem",
                borderRadius: "4px",
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              ⚡ Query Executed in {queryResult.executionTimeMs}ms
            </span>
          )}
        </Flex>

        {/* Query selector buttons */}
        <Flex gap="8" wrap>
          {DUCKDB_PRESET_QUERIES.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setActiveQueryId(q.id)}
              style={{
                padding: "0.5rem 0.85rem",
                borderRadius: "6px",
                fontSize: "0.75rem",
                fontWeight: 500,
                cursor: "pointer",
                border: activeQueryId === q.id ? "1px solid #06b6d4" : "1px solid var(--neutral-border-weak, #3f3f46)",
                background: activeQueryId === q.id ? "rgba(6, 182, 212, 0.15)" : "transparent",
                color: activeQueryId === q.id ? "#06b6d4" : "inherit",
              }}
            >
              {q.title}
            </button>
          ))}
        </Flex>

        {/* SQL Code Box */}
        {queryResult && (
          <div
            style={{
              background: "#09090b",
              border: "1px solid #27272a",
              borderRadius: "8px",
              padding: "0.85rem 1rem",
              fontFamily: "monospace",
              fontSize: "0.8rem",
              color: "#38bdf8",
              whiteSpace: "pre-wrap",
            }}
          >
            {queryResult.query}
          </div>
        )}

        {/* SQL Results Table */}
        {queryResult && (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "0.8rem",
                textAlign: "left",
              }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid #3f3f46", color: "var(--neutral-on-background-weak)" }}>
                  {queryResult.columns.map((c, i) => (
                    <th key={i} style={{ padding: "0.5rem 0.75rem", fontWeight: 600 }}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {queryResult.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                      background: rIdx % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
                    }}
                  >
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={{ padding: "0.5rem 0.75rem", fontFamily: "monospace" }}>
                        {cell === "ANOMALY" ? (
                          <span style={{ color: "#ef4444", fontWeight: 700 }}>⚠️ ANOMALY</span>
                        ) : cell === "HEALTHY" ? (
                          <span style={{ color: "#10b981" }}>✓ HEALTHY</span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Column>
    </Column>
  );
}
