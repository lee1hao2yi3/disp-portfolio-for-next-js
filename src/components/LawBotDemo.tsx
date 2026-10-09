"use client";

import { useState, useRef, useEffect } from "react";
import {
  Column,
  Row,
  Flex,
  Heading,
  Text,
  Button,
  Spinner,
} from "@once-ui-system/core";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  source?: string;
  citations?: string[];
  timestamp: string;
}

const PRESET_PROMPTS = [
  { label: "🚔 Police Roadblock Rights", query: "What are my rights at a police roadblock in Malaysia?" },
  { label: "🚗 Traffic Accident Protocol", query: "What should I do immediately after a traffic accident?" },
  { label: "📋 Compoundable Summons", query: "What is the difference between compoundable and non-compoundable summons?" },
  { label: "📱 E-Hailing Rights (Grab)", query: "What are passenger rights and regulations for e-hailing services?" },
  { label: "⚠️ Reckless & DUI Penalties", query: "What are the penalties for reckless or drunk driving under Act 333?" },
];

export function LawBotDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      sender: "bot",
      text: "Selamat sejahtera! I am the Malaysian Law AI Agent. I specialize in Malaysian transportation law (Road Transport Act 1987, Land Public Transport Act 2010) and police procedure rights (Bar Council Red Book). Select a quick prompt or type your question below.",
      source: "RAG Legal Knowledge System",
      citations: ["Act 333", "Act 715", "Red Book Guidelines"],
      timestamp: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (messageText?: string) => {
    const query = (messageText || input).trim();
    if (!query || loading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/demo/law-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }

      const data = await res.json();
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.response || "No response received.",
        source: data.source || "Malaysian Law Engine",
        citations: data.citations || [],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "An error occurred while connecting to the AI legal engine. Please try again or select one of the preset prompts.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Column
      fillWidth
      style={{
        borderRadius: "1rem",
        border: "1px solid var(--neutral-border-weak)",
        background: "var(--surface-translucent)",
        backdropFilter: "blur(12px)",
        overflow: "hidden",
        boxShadow: "0 20px 40px -15px rgba(0,0,0,0.3)",
      }}
    >
      {/* Header */}
      <Row
        fillWidth
        horizontal="space-between"
        vertical="center"
        paddingX="l"
        paddingY="m"
        style={{
          borderBottom: "1px solid var(--neutral-border-weak)",
          background: "var(--neutral-alpha-weak)",
        }}
      >
        <Flex gap="12" vertical="center">
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#10b981",
              boxShadow: "0 0 10px #10b981",
            }}
          />
          <Heading variant="heading-strong-s">Malaysian Law AI Agent Demo</Heading>
        </Flex>
        <Flex gap="8" vertical="center">
          <span
            style={{
              fontSize: "0.75rem",
              padding: "0.25rem 0.6rem",
              borderRadius: "9999px",
              background: "var(--brand-alpha-medium)",
              color: "var(--brand-on-background-strong)",
              fontWeight: 500,
            }}
          >
            RAG • Act 333 & 715
          </span>
        </Flex>
      </Row>

      {/* Preset Prompts */}
      <Row
        fillWidth
        gap="8"
        paddingX="m"
        paddingY="s"
        style={{
          overflowX: "auto",
          borderBottom: "1px solid var(--neutral-border-weak)",
          background: "rgba(0,0,0,0.15)",
        }}
      >
        {PRESET_PROMPTS.map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(p.query)}
            disabled={loading}
            style={{
              whiteSpace: "nowrap",
              fontSize: "0.8rem",
              padding: "0.4rem 0.8rem",
              borderRadius: "9999px",
              border: "1px solid var(--neutral-border-weak)",
              background: "var(--neutral-alpha-weak)",
              color: "var(--neutral-on-background-strong)",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--brand-border-strong)";
              e.currentTarget.style.background = "var(--brand-alpha-weak)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--neutral-border-weak)";
              e.currentTarget.style.background = "var(--neutral-alpha-weak)";
            }}
          >
            {p.label}
          </button>
        ))}
      </Row>

      {/* Chat Messages */}
      <Column
        fillWidth
        gap="16"
        padding="l"
        style={{
          minHeight: "420px",
          maxHeight: "560px",
          overflowY: "auto",
        }}
      >
        {messages.map((m) => (
          <Flex
            key={m.id}
            fillWidth
            horizontal={m.sender === "user" ? "end" : "start"}
          >
            <div
              style={{
                maxWidth: "85%",
                borderRadius: m.sender === "user" ? "1.2rem 1.2rem 0.2rem 1.2rem" : "1.2rem 1.2rem 1.2rem 0.2rem",
                padding: "1rem 1.25rem",
                background:
                  m.sender === "user"
                    ? "var(--brand-background-strong)"
                    : "var(--neutral-alpha-medium)",
                color:
                  m.sender === "user"
                    ? "var(--brand-on-background-strong)"
                    : "var(--neutral-on-background-strong)",
                border: "1px solid var(--neutral-border-weak)",
                fontSize: "0.925rem",
                lineHeight: "1.6",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <div style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>

              {m.source && (
                <div
                  style={{
                    marginTop: "0.75rem",
                    paddingTop: "0.5rem",
                    borderTop: "1px solid var(--neutral-border-weak)",
                    fontSize: "0.75rem",
                    opacity: 0.85,
                  }}
                >
                  <Text variant="body-default-xs">📚 <strong>Source:</strong> {m.source}</Text>
                  {m.citations && m.citations.length > 0 && (
                    <Flex gap="4" marginTop="4" wrap>
                      {m.citations.map((c, i) => (
                        <span
                          key={i}
                          style={{
                            background: "var(--neutral-alpha-strong)",
                            padding: "0.15rem 0.4rem",
                            borderRadius: "4px",
                            fontSize: "0.7rem",
                          }}
                        >
                          {c}
                        </span>
                      ))}
                    </Flex>
                  )}
                </div>
              )}

              <div
                style={{
                  fontSize: "0.7rem",
                  marginTop: "0.35rem",
                  textAlign: m.sender === "user" ? "right" : "left",
                  opacity: 0.6,
                }}
              >
                {m.timestamp}
              </div>
            </div>
          </Flex>
        ))}

        {loading && (
          <Flex fillWidth horizontal="start" gap="8" vertical="center" paddingY="s">
            <Spinner size="s" />
            <Text variant="body-default-s" onBackground="neutral-weak">
              Consulting Malaysian legal knowledge base (FAISS vector store)...
            </Text>
          </Flex>
        )}

        <div ref={messagesEndRef} />
      </Column>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        style={{
          display: "flex",
          gap: "0.75rem",
          padding: "1rem 1.25rem",
          borderTop: "1px solid var(--neutral-border-weak)",
          background: "var(--neutral-alpha-weak)",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about Malaysian road transport laws or police rights..."
          disabled={loading}
          style={{
            flex: 1,
            padding: "0.75rem 1rem",
            borderRadius: "0.75rem",
            border: "1px solid var(--neutral-border-weak)",
            background: "var(--surface-translucent)",
            color: "var(--neutral-on-background-strong)",
            fontSize: "0.9rem",
            outline: "none",
          }}
        />
        <Button
          type="submit"
          variant="primary"
          weight="default"
          size="m"
          disabled={loading || !input.trim()}
        >
          Send
        </Button>
      </form>

      {/* Footer Disclaimer */}
      <Flex
        fillWidth
        horizontal="center"
        paddingY="xs"
        paddingX="m"
        style={{
          background: "rgba(0,0,0,0.2)",
          borderTop: "1px solid var(--neutral-border-weak)",
        }}
      >
        <Text variant="body-default-xs" onBackground="neutral-weak" style={{ textAlign: "center" }}>
          ⚖️ General legal information assistant. Sourced from Act 333, Act 715, and Bar Council Red Book. Not formal legal advice.
        </Text>
      </Flex>
    </Column>
  );
}
