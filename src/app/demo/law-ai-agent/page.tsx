import { Column, Heading, Text, Button, Flex } from "@once-ui-system/core";
import { LawBotDemo } from "@/components";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Demo: Malaysian Law AI Agent",
  description: "Interactive RAG assistant for Malaysian transportation law and constitutional rights.",
};

export default function LawBotDemoPage() {
  return (
    <Column
      as="section"
      maxWidth="m"
      horizontal="center"
      gap="l"
      paddingX="m"
      paddingBottom="64"
    >
      <Column maxWidth="s" gap="16" horizontal="center" style={{ textAlign: "center" }}>
        <Flex gap="12" horizontal="center">
          <Button
            data-border="rounded"
            href="/work/malaysian-law-ai-agent"
            variant="tertiary"
            size="s"
            prefixIcon="chevronLeft"
          >
            Project Case Study
          </Button>
          <Button
            data-border="rounded"
            href="/work"
            variant="secondary"
            size="s"
          >
            All Projects
          </Button>
        </Flex>

        <Heading variant="display-strong-s">Malaysian Law AI Agent</Heading>
        <Text variant="body-default-m" onBackground="neutral-weak">
          Interactive Retrieval-Augmented Generation (RAG) assistant indexing the Road Transport Act 1987, Land Public Transport Act 2010, and Bar Council Police Rights Red Book.
        </Text>
      </Column>

      <Column fillWidth maxWidth="s">
        <LawBotDemo />
      </Column>
    </Column>
  );
}
