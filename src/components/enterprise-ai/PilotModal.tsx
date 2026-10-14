"use client";

import { useState } from "react";
import { Column, Flex, Heading, Text, Button } from "@once-ui-system/core";
import { launchConfetti } from "@/lib/confetti";

interface PilotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PilotModal({ isOpen, onClose }: PilotModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firmName: "",
    email: "",
    volume: "50-250",
    role: "Corporate Secretary",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email) return;
    setSubmitted(true);
    launchConfetti();
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0, 0, 0, 0.75)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "var(--surface-color, #18181b)",
          border: "1px solid var(--neutral-border-medium, #27272a)",
          borderRadius: "1rem",
          maxWidth: "520px",
          width: "100%",
          padding: "2rem",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.6)",
          color: "var(--neutral-on-background-strong, #fafafa)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <Flex horizontal="space-between" vertical="center" marginBottom="16">
              <Column gap="4">
                <span
                  style={{
                    background: "rgba(6, 182, 212, 0.15)",
                    color: "#06b6d4",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    padding: "0.2rem 0.5rem",
                    borderRadius: "4px",
                    display: "inline-block",
                    width: "fit-content",
                  }}
                >
                  CRADLE GRANT / EARLY PILOT
                </span>
                <Heading variant="display-strong-s">Join Enterprise AI Early Access</Heading>
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  Designed for boutique Malaysian CoSec firms, credit committees, and partners.
                </Text>
              </Column>
              <Button variant="tertiary" size="s" onClick={onClose} type="button">✕</Button>
            </Flex>

            <Column gap="16" marginY="16">
              <div>
                <label style={{ display: "block", fontSize: "0.825rem", marginBottom: "6px", fontWeight: 500 }}>
                  Firm or Institution Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kenanga Secretarial / Cradle Evaluator"
                  value={formData.firmName}
                  onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    borderRadius: "8px",
                    background: "var(--neutral-alpha-medium, rgba(255,255,255,0.06))",
                    border: "1px solid var(--neutral-border-weak, #3f3f46)",
                    color: "inherit",
                    fontSize: "0.9rem",
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.825rem", marginBottom: "6px", fontWeight: 500 }}>
                  Official Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="partner@yourfirm.com.my"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    borderRadius: "8px",
                    background: "var(--neutral-alpha-medium, rgba(255,255,255,0.06))",
                    border: "1px solid var(--neutral-border-weak, #3f3f46)",
                    color: "inherit",
                    fontSize: "0.9rem",
                    outline: "none",
                  }}
                />
              </div>

              <Flex gap="12">
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.825rem", marginBottom: "6px", fontWeight: 500 }}>
                    Annual SSM Volume
                  </label>
                  <select
                    value={formData.volume}
                    onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "0.75rem 0.85rem",
                      borderRadius: "8px",
                      background: "var(--neutral-alpha-medium, rgba(255,255,255,0.06))",
                      border: "1px solid var(--neutral-border-weak, #3f3f46)",
                      color: "inherit",
                      fontSize: "0.85rem",
                      outline: "none",
                    }}
                  >
                    <option value="under-50" style={{ background: "#27272a" }}>&lt; 50 Companies</option>
                    <option value="50-250" style={{ background: "#27272a" }}>50 – 250 Companies</option>
                    <option value="250-plus" style={{ background: "#27272a" }}>250+ Companies</option>
                    <option value="grant-evaluator" style={{ background: "#27272a" }}>Grant / VC Evaluator</option>
                  </select>
                </div>

                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.825rem", marginBottom: "6px", fontWeight: 500 }}>
                    Stakeholder Role
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "0.75rem 0.85rem",
                      borderRadius: "8px",
                      background: "var(--neutral-alpha-medium, rgba(255,255,255,0.06))",
                      border: "1px solid var(--neutral-border-weak, #3f3f46)",
                      color: "inherit",
                      fontSize: "0.85rem",
                      outline: "none",
                    }}
                  >
                    <option value="Corporate Secretary" style={{ background: "#27272a" }}>Corporate Secretary</option>
                    <option value="Risk Officer" style={{ background: "#27272a" }}>Risk / Credit Officer</option>
                    <option value="Grant Evaluator" style={{ background: "#27272a" }}>Grant / VC Evaluator</option>
                    <option value="Software Engineer" style={{ background: "#27272a" }}>Software Engineer</option>
                  </select>
                </div>
              </Flex>
            </Column>

            <Flex horizontal="end" gap="12" marginTop="24">
              <Button variant="secondary" size="s" onClick={onClose} type="button">
                Cancel
              </Button>
              <Button variant="primary" size="s" type="submit">
                Request Pilot Access →
              </Button>
            </Flex>
          </form>
        ) : (
          <Column horizontal="center" gap="16" style={{ textAlign: "center", padding: "1.5rem 0" }}>
            <span style={{ fontSize: "3rem" }}>🎉</span>
            <Heading variant="display-strong-s">Pilot Request Registered!</Heading>
            <Text variant="body-default-m" onBackground="neutral-weak">
              Thank you for evaluating our Enterprise AI Systems. A confirmation packet with API documentation and SSM compliance sandbox credentials has been queued for <strong>{formData.email}</strong>.
            </Text>
            <Button variant="primary" size="m" onClick={handleReset} style={{ marginTop: "1rem" }}>
              Return to Showcase
            </Button>
          </Column>
        )}
      </div>
    </div>
  );
}
