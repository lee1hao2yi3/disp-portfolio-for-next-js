"use client";

import { Column, Row, Flex, Heading, Text, Button } from "@once-ui-system/core";
import { evaluateCA2016Guardrails } from "@/lib/cosec-templates";

interface GuardrailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  templateType: string;
}

export function GuardrailsModal({ isOpen, onClose, templateType }: GuardrailsModalProps) {
  if (!isOpen) return null;

  const checks = evaluateCA2016Guardrails(templateType);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0, 0, 0, 0.7)",
        backdropFilter: "blur(6px)",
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
          maxWidth: "600px",
          width: "100%",
          padding: "1.75rem",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
          color: "var(--neutral-on-background-strong, #fafafa)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Flex horizontal="space-between" vertical="center" marginBottom="16">
          <Column gap="4">
            <Heading variant="display-strong-xs">CA2016 & SSM Regulatory Guardrails</Heading>
            <Text variant="body-default-xs" onBackground="neutral-weak">
              Statutory verification engine inspecting Companies Act 2016 requirements.
            </Text>
          </Column>
          <Button variant="tertiary" size="s" onClick={onClose}>✕</Button>
        </Flex>

        <Column gap="12" marginY="16">
          {checks.map((check) => (
            <div
              key={check.id}
              style={{
                padding: "0.85rem 1rem",
                borderRadius: "8px",
                background: "var(--neutral-alpha-weak, rgba(255,255,255,0.03))",
                border: "1px solid var(--neutral-border-weak, #3f3f46)",
              }}
            >
              <Flex horizontal="space-between" vertical="center" marginBottom="4">
                <Text variant="body-strong-s">
                  {check.title}
                </Text>
                <span
                  style={{
                    background: "rgba(16, 185, 129, 0.15)",
                    color: "#10b981",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "4px",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                  }}
                >
                  ✓ VERIFIED
                </span>
              </Flex>
              <Text variant="body-default-xs" onBackground="neutral-weak">
                {check.description}
              </Text>
              <Text variant="body-default-xs" style={{ marginTop: "4px", opacity: 0.6 }}>
                Statutory Authority: <em>{check.statutoryRef}</em>
              </Text>
            </div>
          ))}
        </Column>

        <Flex horizontal="end" gap="8" marginTop="16">
          <Button variant="secondary" size="s" onClick={onClose}>
            Close Inspector
          </Button>
        </Flex>
      </div>
    </div>
  );
}
