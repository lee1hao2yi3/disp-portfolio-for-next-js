# Implementation Plan: Enterprise AI Systems & Live Showcase Portfolio

Build a production-grade, interactive portfolio and live demo suite showcasing three enterprise AI systems tailored for Cradle grant evaluators, venture partners, and Malaysian corporate secretarial/fintech stakeholders:
1. **Flagship Demo: CoSecAI** – Autonomous Malaysian Corporate Secretarial & SSM Compliance Resolution Playground (Companies Act 2016 Section 297).
2. **Project 2: OptiRisk** – Two-Stage Explainable AI (XAI) Credit Risk & Dynamic Limit Optimizer with real-time SHAP feature contribution visualization.
3. **Project 3: Telemetry Engine** – Distributed Streaming Ingestion & Anomaly Detection Pipeline with real-time metric simulation and DuckDB query explorer.

---

## Architecture & Project Structure

```
portfolio website building/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.mjs
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Global layout with meta, fonts, analytics wrapper
│   │   ├── page.tsx                # Hero, project filter tabs, flagship highlight, showcase grid
│   │   └── globals.css             # Tailwind base, dark theme variables, A4 document styling
│   ├── components/
│   │   ├── navbar.tsx              # Sticky header with project filters, Cradle/Grant badge, CTA
│   │   ├── hero.tsx                # Enterprise AI Systems hero with architecture overview
│   │   ├── cosec-demo.tsx          # [FLAGSHIP] CA2016 Section 297 Circular Resolution Generator
│   │   ├── xai-credit-demo.tsx     # [PROJECT 2] Explainable AI Credit Underwriting & SHAP Engine
│   │   ├── telemetry-demo.tsx      # [PROJECT 3] Streaming Telemetry & DuckDB SQL Explorer
│   │   ├── pilot-modal.tsx         # "Join Early Access Pilot" Lead Capture Modal + Confetti
│   │   ├── guardrails-modal.tsx    # CA2016 & SSM MBRS 2.0 Guardrails Inspector
│   │   └── footer.tsx              # Technical specifications, architecture references, contact
│   ├── lib/
│   │   ├── templates.ts            # CA2016 statutory legal resolution templates & formatting logic
│   │   ├── xai-math.ts             # PD calculation, SHAP decomposition, dynamic limit boundary
│   │   └── telemetry-sim.ts        # Synthetic telemetry stream generator & DuckDB query mock
│   └── types/
│       └── index.ts                # TypeScript interfaces for CoSec, XAI, and Telemetry models
```

---

## Component Specifications

### 1. Flagship: CoSecAI (`src/components/cosec-demo.tsx`)
- **Left Panel (Inputs & Controls)**:
  - Template selector:
    1. *Change of Director (Section 58 Notice reference)*
    2. *Opening of Commercial Banking Account (Mandate & Signatories)*
    3. *Allotment of Ordinary Shares (Section 75/78)*
  - Dynamic fields: Company Name (auto-formats with "Sdn. Bhd." badge), Date of Resolution, Director / Member Names & MyKad / Passport numbers, Bank & Branch selection, Authorized signing conditions (Sole / Any Two / Joint).
  - "Generate Statutory Resolution" trigger with a 1.2s synthetic streaming state and stage-by-stage generation status (Reading CA2016 Section -> Structuring Recitals -> Checking SSM MBRS 2.0 XBRL compatibility -> Document Finalized).
- **Right Panel (Live A4 Document Preview)**:
  - Realistic white A4 sheet styling with authentic Malaysian statutory formatting:
    `"DIRECTORS' CIRCULAR RESOLUTION PASSED PURSUANT TO SECTION 297 OF THE COMPANIES ACT 2016"`
  - Authentic statutory clauses with proper legal citations (Section 58, Section 75, Section 78, Section 297).
  - Authorized Secretary lodging clause (direct SSM myCOID integration readiness).
  - Floating Action Bar:
    - `Copy Plain Text`
    - `Download Resolution (.doc / .txt)`
    - `Verify CA2016 Guardrails` (opens live regulatory checklist modal)
- **Badges**:
  - `CA2016 Grounded RAG`, `SSM MBRS 2.0 Taxonomy Ready`, `PDPA Enclave compliant`.

### 2. Project 2: OptiRisk XAI Engine (`src/components/xai-credit-demo.tsx`)
- **Stage 1 (Default Probability & SHAP)**:
  - Interactive sliders: Cash Flow Velocity (RM2,000 - RM20,000), Inflow Volatility (0% - 100%), Utility Payment Consistency (50% - 100%).
  - Real-time logistic sigmoid calibration computing Default Probability ($PD$).
  - SHAP value breakdown: visual horizontal waterfall bar chart contrasting positive risk mitigators (green) and negative risk drivers (rose).
- **Stage 2 (Dynamic Safe Limit Optimizer)**:
  - Constrained optimization calculating safe credit exposure limit ($RM$).
  - Adverse reason codes (e.g., `Code 104: Inflow volatility exceeds risk threshold`).

### 3. Project 3: Distributed Telemetry Pipeline (`src/components/telemetry-demo.tsx`)
- **Streaming Telemetry Simulation**:
  - High-throughput ingestion ticker (~25k events/sec), real-time animated pulse canvas, micro-batch latency meter (<15ms).
  - Anomaly detection alert stream (Z-score calculation with threshold triggers).
  - Interactive DuckDB/SQL Query Explorer: inspect and filter synthetic streaming tables directly in a simulated SQL terminal.

### 4. Lead Capture & Traction Modal (`src/components/pilot-modal.tsx`)
- Target audience: Boutique CoSec firms and corporate service providers.
- Form inputs: Law/Secretarial Firm Name, Contact Email, Current Annual SSM Return volume.
- Interactive submission trigger with `canvas-confetti` celebration.

---

## Verification Plan

### Automated Verification
1. `npm run lint` / TypeScript check (`npx tsc --noEmit`) to verify zero type errors.
2. `npm run build` to confirm production static bundle compiles successfully.

### Manual Verification via Local Preview
1. Start dev server `npm run dev` and test responsiveness across desktop and mobile screen sizes.
2. Verify all 3 templates in CoSecAI generate accurate statutory resolutions and switch inputs properly.
3. Verify Copy and Download buttons function as expected.
4. Verify XAI Credit Risk sliders dynamically recalculate $PD$, SHAP bars, and credit limits in real time.
5. Verify Telemetry Pipeline live simulation runs smoothly and SQL query explorer toggles views.
6. Verify "Join Early Access Pilot" modal opens, submits, and triggers confetti.
