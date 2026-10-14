import { XAIInputs, XAIResult, SHAPContribution } from "@/types/enterprise-ai";

/**
 * OptiRisk Two-Stage Explainable AI (XAI) Credit Underwriting Engine
 * Stage 1: Calibrated Logistic Sigmoid Default Probability (PD) + SHAP Feature Attribution
 * Stage 2: Constrained Dynamic Safe Limit Optimization + Adverse Reason Generation
 */
export function calculateXAIRisk(inputs: XAIInputs): XAIResult {
  const {
    cashFlowVelocity,       // RM 2,000 to RM 25,000
    inflowVolatility,       // 0% to 100%
    utilityConsistency,     // 50% to 100%
    debtServiceRatio,       // 10% to 70%
  } = inputs;

  // Normalized features (0 to 1 scale)
  // Higher velocity = lower risk
  const normVelocity = Math.min(Math.max((cashFlowVelocity - 2000) / 23000, 0), 1);
  // Higher volatility = higher risk
  const normVolatility = Math.min(Math.max(inflowVolatility / 100, 0), 1);
  // Higher consistency = lower risk
  const normConsistency = Math.min(Math.max((utilityConsistency - 50) / 50, 0), 1);
  // Higher DSR = higher risk
  const normDSR = Math.min(Math.max((debtServiceRatio - 10) / 60, 0), 1);

  // Linear log-odds model: z = w0 + sum(w_i * x_i)
  // Base intercept
  const baseIntercept = -1.2;

  // Weights
  const wVelocity = -1.8;      // Strongly mitigates risk
  const wVolatility = 2.4;     // Strongly drives risk
  const wConsistency = -1.2;   // Moderately mitigates risk
  const wDSR = 1.9;            // Moderately drives risk

  const contribVelocity = wVelocity * (normVelocity - 0.5);
  const contribVolatility = wVolatility * (normVolatility - 0.3);
  const contribConsistency = wConsistency * (normConsistency - 0.5);
  const contribDSR = wDSR * (normDSR - 0.3);

  const z = baseIntercept + contribVelocity + contribVolatility + contribConsistency + contribDSR;
  
  // Calibrated Sigmoid: PD = 1 / (1 + exp(-z))
  const rawPD = 1 / (1 + Math.exp(-z));
  const probabilityOfDefault = Math.min(Math.max(rawPD, 0.008), 0.92);

  // SHAP feature breakdown
  const shapBreakdown: SHAPContribution[] = [
    {
      feature: "Inflow Volatility",
      value: inflowVolatility,
      contribution: contribVolatility,
      category: contribVolatility > 0 ? "driver" : "mitigator",
      formattedContribution: (contribVolatility > 0 ? "+" : "") + contribVolatility.toFixed(3),
    },
    {
      feature: "Debt Service Ratio (DSR)",
      value: debtServiceRatio,
      contribution: contribDSR,
      category: contribDSR > 0 ? "driver" : "mitigator",
      formattedContribution: (contribDSR > 0 ? "+" : "") + contribDSR.toFixed(3),
    },
    {
      feature: "Cash Flow Velocity",
      value: cashFlowVelocity,
      contribution: contribVelocity,
      category: contribVelocity > 0 ? "driver" : "mitigator",
      formattedContribution: (contribVelocity > 0 ? "+" : "") + contribVelocity.toFixed(3),
    },
    {
      feature: "Utility Consistency",
      value: utilityConsistency,
      contribution: contribConsistency,
      category: contribConsistency > 0 ? "driver" : "mitigator",
      formattedContribution: (contribConsistency > 0 ? "+" : "") + contribConsistency.toFixed(3),
    },
  ];

  // Risk Tier Classification
  let riskTier: "Prime" | "Moderate" | "Subprime" | "Elevated Risk";
  let tierColor: string;

  if (probabilityOfDefault < 0.04) {
    riskTier = "Prime";
    tierColor = "var(--success-color, #10b981)";
  } else if (probabilityOfDefault < 0.12) {
    riskTier = "Moderate";
    tierColor = "var(--warning-color, #f59e0b)";
  } else if (probabilityOfDefault < 0.25) {
    riskTier = "Subprime";
    tierColor = "var(--orange-color, #f97316)";
  } else {
    riskTier = "Elevated Risk";
    tierColor = "var(--danger-color, #ef4444)";
  }

  // Stage 2: Dynamic Safe Exposure Limit ($RM$)
  // Base capacity = Monthly Velocity * (1 - DSR) * Multiple
  const unconstrainedLimit = cashFlowVelocity * (1 - (debtServiceRatio / 100)) * 4.5;
  // Risk haircut = (1 - PD^0.75)
  const riskHaircut = Math.max(0, 1 - Math.pow(probabilityOfDefault, 0.75));
  const safeExposureLimit = Math.round((unconstrainedLimit * riskHaircut) / 100) * 100;

  // Adverse Reason Codes (Required under Malaysian Bank Negara / Credit reporting standards)
  const adverseCodes: { code: string; title: string; description: string }[] = [];

  if (inflowVolatility > 45) {
    adverseCodes.push({
      code: "CODE 104",
      title: "Inflow Volatility Exceeds Threshold",
      description: `Current account variance of ${inflowVolatility}% indicates irregular revenue cycles, requiring collateral buffer.`,
    });
  }

  if (debtServiceRatio > 40) {
    adverseCodes.push({
      code: "CODE 209",
      title: "Elevated Debt Service Ratio (DSR)",
      description: `Committed obligations consume ${debtServiceRatio}% of monthly cash velocity, constraining disposable coverage.`,
    });
  }

  if (utilityConsistency < 80) {
    adverseCodes.push({
      code: "CODE 312",
      title: "Sub-Optimal Payment Consistency",
      description: `Recurring operational utility settlement scored at ${utilityConsistency}%, below 85% tier benchmark.`,
    });
  }

  if (cashFlowVelocity < 6000) {
    adverseCodes.push({
      code: "CODE 402",
      title: "Low Velocity Liquidity Reserve",
      description: `Monthly cash flow velocity of RM${cashFlowVelocity.toLocaleString()} limits max exposure under underwriting guidelines.`,
    });
  }

  return {
    probabilityOfDefault,
    riskTier,
    tierColor,
    safeExposureLimit: Math.max(safeExposureLimit, 0),
    shapBreakdown,
    adverseCodes,
  };
}
