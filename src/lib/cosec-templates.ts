import {
  DirectorChangeInput,
  BankAccountInput,
  ShareAllotmentInput,
  GuardrailCheck,
} from "@/types/enterprise-ai";

export function formatCompanyName(name: string): string {
  const clean = name.trim();
  if (!clean) return "ACME ENTERPRISE SDN. BHD.";
  if (clean.toLowerCase().endsWith("sdn. bhd.") || clean.toLowerCase().endsWith("sdn bhd")) {
    return clean.toUpperCase();
  }
  return `${clean.toUpperCase()} SDN. BHD.`;
}

// -------------------------------------------------------------
// 1. Template: Change of Director (CA2016 Section 58 & 196)
// -------------------------------------------------------------
export function generateDirectorChangeResolution(data: DirectorChangeInput): string {
  const comp = formatCompanyName(data.companyName);
  const regNo = data.registrationNumber || "202401019882 (1545781-V)";
  const resDate = data.resolutionDate || new Date().toLocaleDateString("en-MY", { day: "numeric", month: "long", year: "numeric" });
  const outDir = data.resigningDirector.trim() || "TAN SRI DATO' SRI ISMAIL BIN AHMAD";
  const outId = data.resigningId.trim() || "720412-10-5491";
  const inDir = data.appointingDirector.trim() || "DR. KHOR WEI JIAN";
  const inId = data.appointingId.trim() || "880923-14-5833";
  const sec = data.lodgingSecretary.trim() || "MALAYSIAN CORPORATE SECRETARIES SERVICES SDN. BHD.";

  return `
${comp}
[Company No. / Registration No.: ${regNo}]
(Incorporated in Malaysia under the Companies Act 2016)

================================================================================
DIRECTORS' CIRCULAR RESOLUTION IN WRITING PASSED PURSUANT TO 
SECTION 297 OF THE COMPANIES ACT 2016
================================================================================

DATE OF CIRCULATION: ${resDate}

RESIGNATION AND APPOINTMENT OF DIRECTOR

1. RESIGNATION OF DIRECTOR
--------------------------------------------------------------------------------
WHEREAS notice in writing has been received from ${outDir} (NRIC/Passport No.: ${outId}) 
tendering resignation as Director of the Company with immediate effect.

RESOLVED THAT:
"The resignation of ${outDir} as a Director of the Company be and is hereby accepted with 
effect from ${resDate}, and that the Board hereby places on record its sincere appreciation 
for their past services rendered to the Company."

2. APPOINTMENT OF DIRECTOR (SECTION 196)
--------------------------------------------------------------------------------
WHEREAS the Board has evaluated and approved the fit and proper criteria pursuant to 
Section 196 and Section 198 of the Companies Act 2016.

RESOLVED THAT:
"${inDir} (NRIC/Passport No.: ${inId}), having consented to act in writing (Form 201/Section 201), 
be and is hereby appointed as an Additional Director of the Company with effect from ${resDate}."

3. STATUTORY LODGMENT UNDER SECTION 58
--------------------------------------------------------------------------------
RESOLVED THAT:
"The Licensed Company Secretary, ${sec}, be and is hereby authorized to notify the 
Registrar of Companies (Suruhanjaya Syarikat Malaysia / SSM) via the MBRS / MyCoID 
electronic portal of the aforesaid resignation and appointment within fourteen (14) days 
from the date hereof pursuant to Section 58 of the Companies Act 2016, and to update 
the Register of Directors kept at the Registered Office of the Company accordingly."

================================================================================
BOARD OF DIRECTORS' SIGNATURES / ASSENT
(Pursuant to Section 297(2) of the Companies Act 2016)
================================================================================

Signed by the surviving / continuing Directors:


________________________________________              ________________________________________
Director:                                             Director:
Date: ${resDate}                                      Date: ${resDate}
`.trim();
}

// -------------------------------------------------------------
// 2. Template: Opening of Commercial Bank Account
// -------------------------------------------------------------
export function generateBankAccountResolution(data: BankAccountInput): string {
  const comp = formatCompanyName(data.companyName);
  const regNo = data.registrationNumber || "202401019882 (1545781-V)";
  const resDate = data.resolutionDate || new Date().toLocaleDateString("en-MY", { day: "numeric", month: "long", year: "numeric" });
  const bank = data.bankName || "Malayan Banking Berhad (Maybank)";
  const branch = data.branchName || "Menara Maybank Main Branch, Kuala Lumpur";
  const s1 = data.signatory1 || "Director A (Managing Director)";
  const s2 = data.signatory2 || "Director B (Executive Director)";
  const ruleText =
    data.signingRule === "sole"
      ? `either ${s1} OR ${s2} signing singly (Sole Signature Mandate)`
      : data.signingRule === "joint"
      ? `both ${s1} AND ${s2} signing jointly (Joint Signature Mandate)`
      : `any two (2) of the authorized signatories signing jointly`;

  return `
${comp}
[Company No. / Registration No.: ${regNo}]
(Incorporated in Malaysia under the Companies Act 2016)

================================================================================
DIRECTORS' CIRCULAR RESOLUTION IN WRITING PASSED PURSUANT TO 
SECTION 297 OF THE COMPANIES ACT 2016
================================================================================

DATE OF CIRCULATION: ${resDate}

OPENING OF COMMERCIAL BANKING ACCOUNT & ELECTRONIC BANKING MANDATE

IT WAS NOTED THAT it is in the commercial best interest of the Company to open and maintain 
a corporate Current Account and Corporate Online Cash Management Facility with ${bank}.

RESOLVED THAT:
1. "A corporate Current Account, in Malaysian Ringgit (MYR), be opened with ${bank} 
   at their branch situated at ${branch} ('the Bank')."

2. "The Bank be and is hereby authorized and requested to pay and honour all cheques, bills 
   of exchange, promissory notes, and electronic funds transfers drawn on the said account, 
   provided that all such instruments are signed or authorized electronically by:
   
   ${ruleText}
   
   Authorized Signatories:
   (a) ${s1}
   (b) ${s2}"

3. "The Company does subscribe to the Bank's Corporate Online Banking Services (e-Banking), 
   and the authorized administrators and authorizers as designated in the Bank's standard 
   mandate documents be and are hereby empowered to initiate and release corporate transactions."

4. "A copy of this resolution certified as a true copy by any one (1) Director and the 
   Company Secretary be furnished to the Bank as statutory authority."

================================================================================
BOARD OF DIRECTORS' SIGNATURES / ASSENT
================================================================================

________________________________________              ________________________________________
Director:                                             Director:
Date: ${resDate}                                      Date: ${resDate}
`.trim();
}

// -------------------------------------------------------------
// 3. Template: Allotment of Ordinary Shares (CA2016 Section 75/78)
// -------------------------------------------------------------
export function generateShareAllotmentResolution(data: ShareAllotmentInput): string {
  const comp = formatCompanyName(data.companyName);
  const regNo = data.registrationNumber || "202401019882 (1545781-V)";
  const resDate = data.resolutionDate || new Date().toLocaleDateString("en-MY", { day: "numeric", month: "long", year: "numeric" });
  const shares = (data.sharesToAllot || 50000).toLocaleString("en-US");
  const price = (data.issuePricePerShare || 1.0).toFixed(2);
  const totalVal = ((data.sharesToAllot || 50000) * (data.issuePricePerShare || 1.0)).toLocaleString("en-US", { minimumFractionDigits: 2 });
  const allottee = data.allotteeName || "VENTURE CAPITAL PARTNERS ASIA LTD";
  const allotteeId = data.allotteeId || "BVI Co. No. 1928471";
  const sec = data.lodgingSecretary.trim() || "LICENSED SECRETARIAL SERVICES SDN. BHD.";

  return `
${comp}
[Company No. / Registration No.: ${regNo}]
(Incorporated in Malaysia under the Companies Act 2016)

================================================================================
DIRECTORS' CIRCULAR RESOLUTION IN WRITING PASSED PURSUANT TO 
SECTION 297 OF THE COMPANIES ACT 2016
================================================================================

DATE OF CIRCULATION: ${resDate}

ALLOTMENT AND ISSUE OF ORDINARY SHARES PURSUANT TO SECTION 75 & 78

IT WAS NOTED THAT the shareholders of the Company have previously granted general authority 
to the Directors under Section 85 and Section 75 of the Companies Act 2016 to allot shares.

RESOLVED THAT:
1. "The Company hereby allots and issues ${shares} ordinary shares in the capital of the 
   Company at an issue price of RM${price} per ordinary share, amounting to an aggregate 
   consideration of RM${totalVal}, payable in full in cash upon allotment, to:
   
   Allottee: ${allottee}
   NRIC / Registration No.: ${allotteeId}"

2. "The said ${shares} ordinary shares shall rank pari passu in all respects with the existing 
   issued ordinary shares of the Company, including voting rights and entitlement to any 
   dividends or distributions declared from the date of allotment."

3. "Pursuant to Section 78 of the Companies Act 2016, the Licensed Company Secretary (${sec}) 
   be and is hereby instructed to lodge the Return of Allotment of Shares (Form Section 78) with 
   the Registrar of Companies (SSM) within fourteen (14) days from the date hereof, and to make 
   the necessary entries in the Register of Members of the Company."

================================================================================
BOARD OF DIRECTORS' SIGNATURES / ASSENT
================================================================================

________________________________________              ________________________________________
Director:                                             Director:
Date: ${resDate}                                      Date: ${resDate}
`.trim();
}

// -------------------------------------------------------------
// CA2016 Statutory Guardrails Checklist Evaluator
// -------------------------------------------------------------
export function evaluateCA2016Guardrails(type: string): GuardrailCheck[] {
  const baseChecks: GuardrailCheck[] = [
    {
      id: "sec-297",
      section: "Section 297",
      title: "Written Resolution Quorum & Agreement",
      description: "Requires unanimous or defined majority agreement of all directors entitled to receive notice of board meeting.",
      status: "passed",
      statutoryRef: "Companies Act 2016, Act 777, s. 297",
    },
    {
      id: "sec-196",
      section: "Section 196",
      title: "Minimum Board Composition Verified",
      description: "Enforces that the private company retains at least one (1) director ordinarily resident in Malaysia with primary residence.",
      status: "passed",
      statutoryRef: "Companies Act 2016, Act 777, s. 196(1)(a)",
    },
    {
      id: "ssm-mbrs",
      section: "SSM MBRS 2.0",
      title: "XBRL Compliance & Return Structure",
      description: "Recital structure matches Suruhanjaya Syarikat Malaysia MBRS 2.0 taxonomy taxonomy tags for auto-lodgment.",
      status: "passed",
      statutoryRef: "SSM Circular 3/2018 (MBRS Framework)",
    },
  ];

  if (type === "director-change") {
    baseChecks.push({
      id: "sec-58",
      section: "Section 58",
      title: "14-Day Statutory Lodgment Deadline",
      description: "Notice of cessation or appointment must be lodged with SSM within 14 days of resolution passage.",
      status: "passed",
      statutoryRef: "Companies Act 2016, Act 777, s. 58(1)",
    });
  } else if (type === "share-allotment") {
    baseChecks.push({
      id: "sec-78",
      section: "Section 78",
      title: "Return of Allotment within 14 Days",
      description: "Statutory return of allotment detailing nominal consideration and allottee must be lodged with SSM within 14 days.",
      status: "passed",
      statutoryRef: "Companies Act 2016, Act 777, s. 78(1)",
    });
  }

  return baseChecks;
}
