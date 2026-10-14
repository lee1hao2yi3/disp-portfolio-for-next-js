// TypeScript definitions for Enterprise AI Systems Suite (CoSecAI, OptiRisk, Telemetry)

// ==========================================
// 1. CoSecAI Types
// ==========================================
export type CoSecTemplateType = "director-change" | "bank-account" | "share-allotment";

export interface DirectorChangeInput {
  companyName: string;
  registrationNumber: string;
  resolutionDate: string;
  resigningDirector: string;
  resigningId: string;
  appointingDirector: string;
  appointingId: string;
  lodgingSecretary: string;
}

export interface BankAccountInput {
  companyName: string;
  registrationNumber: string;
  resolutionDate: string;
  bankName: string;
  branchName: string;
  signingRule: "sole" | "any-two" | "joint";
  signatory1: string;
  signatory2: string;
  lodgingSecretary: string;
}

export interface ShareAllotmentInput {
  companyName: string;
  registrationNumber: string;
  resolutionDate: string;
  sharesToAllot: number;
  issuePricePerShare: number;
  allotteeName: string;
  allotteeId: string;
  directorApprover: string;
  lodgingSecretary: string;
}

export interface GuardrailCheck {
  id: string;
  section: string;
  title: string;
  description: string;
  status: "passed" | "warning" | "failed";
  statutoryRef: string;
}

// ==========================================
// 2. OptiRisk XAI Types
// ==========================================
export interface XAIInputs {
  cashFlowVelocity: number;       // RM 2,000 to RM 25,000 / month
  inflowVolatility: number;       // 0% to 100%
  utilityConsistency: number;     // 50% to 100%
  debtServiceRatio: number;       // 10% to 70%
}

export interface SHAPContribution {
  feature: string;
  value: number;
  contribution: number;           // positive = increases risk (bad), negative = mitigates risk (good)
  category: "mitigator" | "driver";
  formattedContribution: string;
}

export interface XAIResult {
  probabilityOfDefault: number;   // 0.0 to 1.0 (e.g. 0.042)
  riskTier: "Prime" | "Moderate" | "Subprime" | "Elevated Risk";
  tierColor: string;
  safeExposureLimit: number;      // in RM
  shapBreakdown: SHAPContribution[];
  adverseCodes: { code: string; title: string; description: string }[];
}

// ==========================================
// 3. Telemetry Engine Types
// ==========================================
export interface TelemetryPoint {
  id: string;
  timestamp: string;
  throughput: number;             // events/sec
  latency: number;                // ms
  nodeId: string;
  anomalyScore: number;
  status: "healthy" | "elevated" | "anomaly";
}

export interface SQLQueryResult {
  query: string;
  executionTimeMs: number;
  rowCount: number;
  columns: string[];
  rows: (string | number)[][];
}
