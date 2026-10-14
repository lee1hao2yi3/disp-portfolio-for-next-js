import { TelemetryPoint, SQLQueryResult } from "@/types/enterprise-ai";

export const SAMPLE_NODES = ["edge-kl-01", "edge-sg-02", "edge-penang-01", "edge-cyberjaya-04"];

export function generateTelemetryBatch(count = 10): TelemetryPoint[] {
  const points: TelemetryPoint[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const time = new Date(now - (count - i) * 1000).toLocaleTimeString("en-GB");
    const isAnomaly = Math.random() < 0.12;
    const throughput = isAnomaly ? Math.floor(18000 + Math.random() * 4000) : Math.floor(24500 + Math.random() * 2200);
    const latency = isAnomaly ? parseFloat((28.5 + Math.random() * 25).toFixed(1)) : parseFloat((11.2 + Math.random() * 4).toFixed(1));
    const anomalyScore = isAnomaly ? parseFloat((2.8 + Math.random() * 1.5).toFixed(2)) : parseFloat((0.2 + Math.random() * 0.9).toFixed(2));
    const node = SAMPLE_NODES[Math.floor(Math.random() * SAMPLE_NODES.length)];

    points.push({
      id: `evt-${now}-${i}`,
      timestamp: time,
      throughput,
      latency,
      nodeId: node,
      anomalyScore,
      status: anomalyScore > 2.5 ? "anomaly" : anomalyScore > 1.8 ? "elevated" : "healthy",
    });
  }

  return points;
}

export const DUCKDB_PRESET_QUERIES = [
  {
    id: "latest",
    title: "1. Latest Streaming Ingestion Records",
    sql: "SELECT timestamp, node_id, throughput_eps, latency_ms, anomaly_score, status\nFROM streaming_telemetry_duckdb\nORDER BY timestamp DESC\nLIMIT 6;",
  },
  {
    id: "anomalies",
    title: "2. Filter High Z-Score Anomalies (Score > 2.5)",
    sql: "SELECT timestamp, node_id, latency_ms, anomaly_score, status\nFROM streaming_telemetry_duckdb\nWHERE anomaly_score > 2.5\nORDER BY anomaly_score DESC;",
  },
  {
    id: "aggregate",
    title: "3. Real-Time Aggregate By Edge Cluster Node",
    sql: "SELECT node_id,\n       COUNT(*) AS total_events,\n       ROUND(AVG(latency_ms), 2) AS avg_latency_ms,\n       ROUND(AVG(throughput_eps), 0) AS avg_throughput_eps,\n       MAX(anomaly_score) AS peak_anomaly_score\nFROM streaming_telemetry_duckdb\nGROUP BY node_id\nORDER BY avg_latency_ms ASC;",
  },
];

export function executeMockDuckDBQuery(queryId: string, currentData: TelemetryPoint[]): SQLQueryResult {
  const start = performance.now();

  if (queryId === "anomalies") {
    const filtered = currentData.filter((d) => d.anomalyScore > 2.5);
    const execTime = parseFloat((performance.now() - start + 2.1).toFixed(2));
    return {
      query: DUCKDB_PRESET_QUERIES[1].sql,
      executionTimeMs: execTime,
      rowCount: filtered.length,
      columns: ["timestamp", "node_id", "latency_ms", "anomaly_score", "status"],
      rows: filtered.map((d) => [d.timestamp, d.nodeId, `${d.latency}ms`, d.anomalyScore, d.status.toUpperCase()]),
    };
  }

  if (queryId === "aggregate") {
    const nodeMap: Record<string, { count: number; sumLat: number; sumThroughput: number; maxScore: number }> = {};
    for (const d of currentData) {
      if (!nodeMap[d.nodeId]) {
        nodeMap[d.nodeId] = { count: 0, sumLat: 0, sumThroughput: 0, maxScore: 0 };
      }
      nodeMap[d.nodeId].count += 1;
      nodeMap[d.nodeId].sumLat += d.latency;
      nodeMap[d.nodeId].sumThroughput += d.throughput;
      nodeMap[d.nodeId].maxScore = Math.max(nodeMap[d.nodeId].maxScore, d.anomalyScore);
    }

    const rows = Object.entries(nodeMap).map(([node, s]) => [
      node,
      s.count,
      `${(s.sumLat / (s.count || 1)).toFixed(2)}ms`,
      Math.round(s.sumThroughput / (s.count || 1)).toLocaleString(),
      s.maxScore.toFixed(2),
    ]);

    const execTime = parseFloat((performance.now() - start + 1.8).toFixed(2));
    return {
      query: DUCKDB_PRESET_QUERIES[2].sql,
      executionTimeMs: execTime,
      rowCount: rows.length,
      columns: ["node_id", "total_events", "avg_latency_ms", "avg_throughput_eps", "peak_anomaly_score"],
      rows,
    };
  }

  // Default: latest
  const slice = currentData.slice(-6).reverse();
  const execTime = parseFloat((performance.now() - start + 1.4).toFixed(2));
  return {
    query: DUCKDB_PRESET_QUERIES[0].sql,
    executionTimeMs: execTime,
    rowCount: slice.length,
    columns: ["timestamp", "node_id", "throughput_eps", "latency_ms", "anomaly_score", "status"],
    rows: slice.map((d) => [
      d.timestamp,
      d.nodeId,
      d.throughput.toLocaleString(),
      `${d.latency}ms`,
      d.anomalyScore,
      d.status.toUpperCase(),
    ]),
  };
}
