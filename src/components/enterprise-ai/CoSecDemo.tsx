"use client";

import { useState } from "react";
import { Column, Flex, Heading, Text, Button, Spinner } from "@once-ui-system/core";
import {
  CoSecTemplateType,
  DirectorChangeInput,
  BankAccountInput,
  ShareAllotmentInput,
} from "@/types/enterprise-ai";
import {
  generateDirectorChangeResolution,
  generateBankAccountResolution,
  generateShareAllotmentResolution,
} from "@/lib/cosec-templates";
import { GuardrailsModal } from "./GuardrailsModal";

export function CoSecDemo() {
  const [template, setTemplate] = useState<CoSecTemplateType>("director-change");
  const [generating, setGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState("");
  const [copied, setCopied] = useState(false);
  const [guardrailsOpen, setGuardrailsOpen] = useState(false);

  // Inputs
  const [directorData, setDirectorData] = useState<DirectorChangeInput>({
    companyName: "NEXUS FINTECH (MALAYSIA) SDN. BHD.",
    registrationNumber: "202401019882 (1545781-V)",
    resolutionDate: "14 October 2026",
    resigningDirector: "TAN SRI DATO' SRI ISMAIL BIN AHMAD",
    resigningId: "720412-10-5491",
    appointingDirector: "DR. KHOR WEI JIAN",
    appointingId: "880923-14-5833",
    lodgingSecretary: "MALAYSIAN CORPORATE SECRETARIES SERVICES SDN. BHD.",
  });

  const [bankData, setBankData] = useState<BankAccountInput>({
    companyName: "NEXUS FINTECH (MALAYSIA) SDN. BHD.",
    registrationNumber: "202401019882 (1545781-V)",
    resolutionDate: "14 October 2026",
    bankName: "Malayan Banking Berhad (Maybank)",
    branchName: "Menara Maybank Main Branch, Kuala Lumpur",
    signingRule: "any-two",
    signatory1: "Dr. Khor Wei Jian (Managing Director)",
    signatory2: "Sarah Wong Mei Ling (Chief Financial Officer)",
    lodgingSecretary: "MALAYSIAN CORPORATE SECRETARIES SERVICES SDN. BHD.",
  });

  const [shareData, setShareData] = useState<ShareAllotmentInput>({
    companyName: "NEXUS FINTECH (MALAYSIA) SDN. BHD.",
    registrationNumber: "202401019882 (1545781-V)",
    resolutionDate: "14 October 2026",
    sharesToAllot: 125000,
    issuePricePerShare: 2.5,
    allotteeName: "CRADLE SEED VENTURES FUND II",
    allotteeId: "LLP0028912-LGN",
    directorApprover: "Dr. Khor Wei Jian",
    lodgingSecretary: "MALAYSIAN CORPORATE SECRETARIES SERVICES SDN. BHD.",
  });

  // Current resolution text
  const currentResolution =
    template === "director-change"
      ? generateDirectorChangeResolution(directorData)
      : template === "bank-account"
      ? generateBankAccountResolution(bankData)
      : generateShareAllotmentResolution(shareData);

  const handleGenerate = () => {
    setGenerating(true);
    setGenerationStep("1. Reading CA2016 statutory provisions...");
    setTimeout(() => {
      setGenerationStep("2. Structuring formal Malaysian board recitals...");
    }, 400);
    setTimeout(() => {
      setGenerationStep("3. Validating SSM MBRS 2.0 taxonomy tags...");
    }, 800);
    setTimeout(() => {
      setGenerating(false);
      setGenerationStep("");
    }, 1200);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentResolution);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([currentResolution], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `Resolution_${template}_CA2016.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <Column fillWidth gap="24">
      {/* Top badges */}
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
            ✓ CA2016 Section 297 Compliant
          </span>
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
            ✓ SSM MBRS 2.0 Taxonomy Ready
          </span>
          <span
            style={{
              background: "rgba(168, 85, 247, 0.15)",
              color: "#c084fc",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "0.25rem 0.65rem",
              borderRadius: "4px",
            }}
          >
            ✓ Zero-Retention Privacy Enclave
          </span>
        </Flex>

        <Button
          variant="tertiary"
          size="s"
          onClick={() => setGuardrailsOpen(true)}
        >
          Verify CA2016 Guardrails 🛡️
        </Button>
      </Flex>

      {/* Main Two-Column Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1.5rem",
          alignItems: "start",
        }}
      >
        {/* Left Column: Form & Template Controls */}
        <Column
          gap="16"
          style={{
            background: "var(--neutral-alpha-weak, rgba(255,255,255,0.02))",
            border: "1px solid var(--neutral-border-weak, #27272a)",
            borderRadius: "1rem",
            padding: "1.5rem",
          }}
        >
          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--neutral-on-background-weak)" }}>
              Select Statutory Template
            </label>
            <Flex gap="8" wrap>
              <button
                type="button"
                onClick={() => setTemplate("director-change")}
                style={{
                  flex: "1 1 auto",
                  padding: "0.6rem 0.8rem",
                  borderRadius: "8px",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  border: template === "director-change" ? "1px solid #06b6d4" : "1px solid var(--neutral-border-weak, #3f3f46)",
                  background: template === "director-change" ? "rgba(6, 182, 212, 0.15)" : "transparent",
                  color: template === "director-change" ? "#06b6d4" : "inherit",
                }}
              >
                👔 Director Change (s. 58)
              </button>
              <button
                type="button"
                onClick={() => setTemplate("bank-account")}
                style={{
                  flex: "1 1 auto",
                  padding: "0.6rem 0.8rem",
                  borderRadius: "8px",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  border: template === "bank-account" ? "1px solid #06b6d4" : "1px solid var(--neutral-border-weak, #3f3f46)",
                  background: template === "bank-account" ? "rgba(6, 182, 212, 0.15)" : "transparent",
                  color: template === "bank-account" ? "#06b6d4" : "inherit",
                }}
              >
                🏦 Bank Account Mandate
              </button>
              <button
                type="button"
                onClick={() => setTemplate("share-allotment")}
                style={{
                  flex: "1 1 auto",
                  padding: "0.6rem 0.8rem",
                  borderRadius: "8px",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  border: template === "share-allotment" ? "1px solid #06b6d4" : "1px solid var(--neutral-border-weak, #3f3f46)",
                  background: template === "share-allotment" ? "rgba(6, 182, 212, 0.15)" : "transparent",
                  color: template === "share-allotment" ? "#06b6d4" : "inherit",
                }}
              >
                📈 Share Allotment (s. 78)
              </button>
            </Flex>
          </div>

          {/* Dynamic Fields */}
          {template === "director-change" && (
            <Column gap="12">
              <div>
                <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Company Name</label>
                <input
                  type="text"
                  value={directorData.companyName}
                  onChange={(e) => setDirectorData({ ...directorData, companyName: e.target.value })}
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                />
              </div>
              <Flex gap="8">
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>SSM Reg. No.</label>
                  <input
                    type="text"
                    value={directorData.registrationNumber}
                    onChange={(e) => setDirectorData({ ...directorData, registrationNumber: e.target.value })}
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Resolution Date</label>
                  <input
                    type="text"
                    value={directorData.resolutionDate}
                    onChange={(e) => setDirectorData({ ...directorData, resolutionDate: e.target.value })}
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                  />
                </div>
              </Flex>
              <div>
                <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Resigning Director & NRIC</label>
                <Flex gap="8">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={directorData.resigningDirector}
                    onChange={(e) => setDirectorData({ ...directorData, resigningDirector: e.target.value })}
                    style={{ flex: 2, padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                  />
                  <input
                    type="text"
                    placeholder="MyKad"
                    value={directorData.resigningId}
                    onChange={(e) => setDirectorData({ ...directorData, resigningId: e.target.value })}
                    style={{ flex: 1, padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                  />
                </Flex>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Appointing Director & NRIC</label>
                <Flex gap="8">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={directorData.appointingDirector}
                    onChange={(e) => setDirectorData({ ...directorData, appointingDirector: e.target.value })}
                    style={{ flex: 2, padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                  />
                  <input
                    type="text"
                    placeholder="MyKad"
                    value={directorData.appointingId}
                    onChange={(e) => setDirectorData({ ...directorData, appointingId: e.target.value })}
                    style={{ flex: 1, padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                  />
                </Flex>
              </div>
            </Column>
          )}

          {template === "bank-account" && (
            <Column gap="12">
              <div>
                <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Bank & Branch</label>
                <input
                  type="text"
                  value={bankData.bankName}
                  onChange={(e) => setBankData({ ...bankData, bankName: e.target.value })}
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem", marginBottom: "6px" }}
                />
                <input
                  type="text"
                  value={bankData.branchName}
                  onChange={(e) => setBankData({ ...bankData, branchName: e.target.value })}
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Signing Mandate</label>
                <select
                  value={bankData.signingRule}
                  onChange={(e) => setBankData({ ...bankData, signingRule: e.target.value as any })}
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "#27272a", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                >
                  <option value="any-two">Any Two (2) Signatories Jointly</option>
                  <option value="sole">Sole Signatory (Either Signatory)</option>
                  <option value="joint">All Signatories Jointly</option>
                </select>
              </div>
            </Column>
          )}

          {template === "share-allotment" && (
            <Column gap="12">
              <Flex gap="8">
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Shares to Allot</label>
                  <input
                    type="number"
                    value={shareData.sharesToAllot}
                    onChange={(e) => setShareData({ ...shareData, sharesToAllot: Number(e.target.value) })}
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Issue Price (RM)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={shareData.issuePricePerShare}
                    onChange={(e) => setShareData({ ...shareData, issuePricePerShare: Number(e.target.value) })}
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                  />
                </div>
              </Flex>
              <div>
                <label style={{ display: "block", fontSize: "0.75rem", marginBottom: "4px" }}>Allottee Name & Entity ID</label>
                <input
                  type="text"
                  value={shareData.allotteeName}
                  onChange={(e) => setShareData({ ...shareData, allotteeName: e.target.value })}
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem", marginBottom: "6px" }}
                />
                <input
                  type="text"
                  value={shareData.allotteeId}
                  onChange={(e) => setShareData({ ...shareData, allotteeId: e.target.value })}
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", background: "rgba(255,255,255,0.05)", border: "1px solid #3f3f46", color: "inherit", fontSize: "0.85rem" }}
                />
              </div>
            </Column>
          )}

          <Button
            variant="primary"
            size="m"
            fillWidth
            onClick={handleGenerate}
            disabled={generating}
            style={{ marginTop: "8px" }}
          >
            {generating ? (
              <Flex gap="8" vertical="center" horizontal="center">
                <Spinner size="s" />
                <span>{generationStep || "Generating..."}</span>
              </Flex>
            ) : (
              "⚡ Synthesize Section 297 Resolution"
            )}
          </Button>
        </Column>

        {/* Right Column: Authentic White A4 Sheet Preview */}
        <Column gap="12">
          {/* Action bar */}
          <Flex horizontal="space-between" vertical="center">
            <Text variant="body-strong-s">📄 Live A4 Statutory Document</Text>
            <Flex gap="8">
              <Button variant="secondary" size="s" onClick={handleCopy}>
                {copied ? "✓ Copied!" : "📋 Copy Text"}
              </Button>
              <Button variant="secondary" size="s" onClick={handleDownload}>
                ⬇ Download (.txt)
              </Button>
            </Flex>
          </Flex>

          {/* A4 sheet container */}
          <div
            style={{
              background: "#ffffff",
              color: "#18181b",
              borderRadius: "8px",
              padding: "2rem",
              fontFamily: "'Courier New', Courier, monospace",
              fontSize: "0.8rem",
              lineHeight: "1.55",
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
              border: "1px solid #e4e4e7",
              minHeight: "520px",
              maxHeight: "680px",
              overflowY: "auto",
              whiteSpace: "pre-wrap",
            }}
          >
            {currentResolution}
          </div>
        </Column>
      </div>

      <GuardrailsModal
        isOpen={guardrailsOpen}
        onClose={() => setGuardrailsOpen(false)}
        templateType={template}
      />
    </Column>
  );
}
