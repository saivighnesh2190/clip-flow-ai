"use client";

import { useState, useRef, useEffect, type ElementType } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { getGeminiApiKey } from "@/lib/profile";
import {
  Send,
  KeyRound,
  Lock,
  Unlock,
  AlertTriangle,
  Terminal,
  Compass,
  ArrowUpRight,
  RefreshCw,
  Lightbulb,
  Zap,
  Cpu,
} from "lucide-react";

interface AIDrillConsoleProps {
  stats: Record<string, unknown>;
  initialTopic?: string | null;
}

interface HintTier {
  tier: number;
  title: string;
  spoilerLevel: string;
  description: string;
  content: string;
  unlocked: boolean;
  icon: ElementType;
}

export default function AIDrillConsole({
  stats,
  initialTopic,
}: AIDrillConsoleProps) {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [checkingKey, setCheckingKey] = useState(true);

  const [problemQuery, setProblemQuery] = useState(
    initialTopic ? `${initialTopic} problem drill` : ""
  );
  const [loadingHintLadder, setLoadingHintLadder] = useState(false);

  const [hintLadder, setHintLadder] = useState<HintTier[]>([
    {
      tier: 1,
      title: "Core Intuition & Analogy",
      spoilerLevel: "0% SPOILER",
      description: "How to conceptualize the problem before writing code.",
      content:
        "Think about arranging intervals on a timeline. Picking the event that finishes earliest leaves the most room for future compatible events.",
      unlocked: true,
      icon: Lightbulb,
    },
    {
      tier: 2,
      title: "Algorithmic Invariant",
      spoilerLevel: "25% SPOILER",
      description: "The key property that guarantees optimality.",
      content:
        "Sort intervals by end time ascending. Track `last_end_time = -infinity`. Accept an interval if `start_time >= last_end_time`.",
      unlocked: false,
      icon: Compass,
    },
    {
      tier: 3,
      title: "Edge Cases & Pitfalls",
      spoilerLevel: "60% SPOILER",
      description: "Constraints that often cause Wrong Answer or TLE.",
      content:
        "Check intervals sharing endpoints `[a, b]` and `[b, c]`. Test empty input, single interval, and negative values.",
      unlocked: false,
      icon: AlertTriangle,
    },
    {
      tier: 4,
      title: "Complexity & Pseudocode",
      spoilerLevel: "FULL REVEAL",
      description: "Optimal time/space blueprint and core steps.",
      content:
        "Time: O(N log N) dominated by sorting.\nSpace: O(1) auxiliary.\n\n1. Sort intervals by `interval[1]`\n2. Loop through intervals:\n   if `interval[0] >= current_end`:\n      count++\n      current_end = interval[1]\n3. return count",
      unlocked: false,
      icon: Cpu,
    },
  ]);

  const [terminalMessages, setTerminalMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([
    {
      role: "assistant",
      content:
        "Hint coach ready. Enter a problem name to build a 4-tier ladder, or ask a targeted question without spoiling full code.",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadApiKey = async () => {
      try {
        const key = await getGeminiApiKey();
        setApiKey(key);
        setHasApiKey(Boolean(key));
      } catch {
        setHasApiKey(false);
      } finally {
        setCheckingKey(false);
      }
    };
    loadApiKey();
  }, []);

  useEffect(() => {
    if (initialTopic) setProblemQuery(`${initialTopic} pattern`);
  }, [initialTopic]);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollTop = terminalEndRef.current.scrollHeight;
    }
  }, [terminalMessages]);

  const unlockTier = (tierIndex: number) => {
    setHintLadder((prev) =>
      prev.map((tier, idx) =>
        idx === tierIndex ? { ...tier, unlocked: true } : tier
      )
    );
  };

  const generateHintLadder = async () => {
    if (!problemQuery.trim() || !apiKey) return;
    setLoadingHintLadder(true);
    try {
      const prompt = `You are a competitive programming coach. Problem/topic: "${problemQuery}".
Provide a strict 4-tier zero-spoiler progressive hint ladder in JSON format with keys:
"tier1": "Core high-level intuition (0% spoiler)",
"tier2": "Algorithmic invariant (25% spoiler)",
"tier3": "Tricky edge cases & WA/TLE traps (60% spoiler)",
"tier4": "Optimal complexity & pseudocode (full reveal)"
Output strictly JSON.`;

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "chat", message: prompt, stats, history: [], apiKey }),
      });

      const data = await response.json();
      const text = data.response || "";
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setHintLadder((prev) => [
          { ...prev[0], content: parsed.tier1 || prev[0].content, unlocked: true },
          { ...prev[1], content: parsed.tier2 || prev[1].content, unlocked: false },
          { ...prev[2], content: parsed.tier3 || prev[2].content, unlocked: false },
          { ...prev[3], content: parsed.tier4 || prev[3].content, unlocked: false },
        ]);
      }
    } catch (error) {
      console.error("Error generating hint ladder:", error);
    } finally {
      setLoadingHintLadder(false);
    }
  };

  const sendTerminalChat = async (presetText?: string) => {
    const query = (presetText || chatInput).trim();
    if (!query || chatLoading || !apiKey) return;
    setChatInput("");
    setTerminalMessages((prev) => [...prev, { role: "user", content: query }]);
    setChatLoading(true);
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          message: `Context: "${problemQuery}". Student: ${query}. Answer concisely without full code unless asked.`,
          stats,
          history: terminalMessages.slice(-6),
          apiKey,
        }),
      });
      const data = await response.json();
      setTerminalMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response || "No response received." },
      ]);
    } catch {
      setTerminalMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Unable to reach Gemini API." },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  if (checkingKey) {
    return (
      <div className="p-12 panel rounded-md flex items-center justify-center gap-2.5 text-muted-foreground font-mono text-xs">
        <RefreshCw className="w-3.5 h-3.5 animate-spin text-mint" />
        <span>Verifying Gemini API key...</span>
      </div>
    );
  }

  if (!hasApiKey) {
    return (
      <div className="p-8 panel crosshair-corner rounded-md max-w-lg space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[4px] border border-[var(--signal-amber)]/35 bg-amber-soft flex items-center justify-center">
            <KeyRound className="w-5 h-5 text-amber-signal" />
          </div>
          <div>
            <p className="index-label">AUTH REQUIRED</p>
            <h3 className="font-display text-lg font-bold text-foreground">
              Gemini API Key Missing
            </h3>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Add your free personal Gemini API key in Profile to generate custom
          4-tier hint ladders and chat with the zero-spoiler drill coach.
        </p>
        <Button variant="mint" size="sm" asChild>
          <Link href="/profile">
            Configure Key in Profile
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="panel rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="index-label block mb-1">ZERO-SPOILER COACH</span>
          <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
            Progressive Hint Ladder
          </h2>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Problem name or topic..."
            value={problemQuery}
            onChange={(e) => setProblemQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generateHintLadder()}
            className="flex-1 md:w-72 h-9 px-3 rounded-[4px] field-input font-mono text-xs"
          />
          <Button
            onClick={generateHintLadder}
            disabled={loadingHintLadder || !problemQuery.trim()}
            variant="mint"
            size="sm"
            className="h-9"
          >
            {loadingHintLadder ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Zap className="w-3.5 h-3.5" />
            )}
            Generate
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-2.5">
          {hintLadder.map((tier, idx) => (
            <div
              key={tier.tier}
              className={`p-4 rounded-md border ${
                tier.unlocked
                  ? "bg-surface-1 border-[var(--signal-mint)]/35"
                  : "bg-surface-2/60 border-border"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2 py-1 rounded-[3px] font-mono text-[10px] font-bold ${
                      tier.unlocked
                        ? "bg-mint-soft text-mint"
                        : "border border-border text-muted-foreground"
                    }`}
                  >
                    T{tier.tier}
                  </span>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-foreground">
                      {tier.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {tier.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={tier.tier === 1 ? "jade" : tier.tier === 4 ? "rose" : "gold"}>
                    {tier.spoilerLevel}
                  </Badge>
                  {!tier.unlocked && (
                    <Button
                      onClick={() => unlockTier(idx)}
                      size="sm"
                      variant="outline"
                      className="h-7 px-2.5"
                    >
                      <Unlock className="w-3 h-3" />
                      Open
                    </Button>
                  )}
                </div>
              </div>

              {tier.unlocked ? (
                <div className="mt-3 p-3 rounded-[4px] bg-background border border-border font-mono text-xs text-foreground whitespace-pre-wrap leading-relaxed">
                  {tier.content}
                </div>
              ) : (
                <div className="mt-3 p-2.5 rounded-[4px] border border-dashed border-border font-mono text-[11px] text-muted-foreground flex items-center justify-center gap-2">
                  <Lock className="w-3 h-3" />
                  <span>Locked — reveal when stuck.</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 panel rounded-md p-4 flex flex-col h-[500px]">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <Terminal className="w-3.5 h-3.5 text-mint" />
              Coach Console
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 py-2.5 border-b border-border font-mono text-[10px]">
            {[
              { label: "/tle-check", prompt: "Why might this get TLE on N=10^5?" },
              { label: "/edge-cases", prompt: "Generate 3 tricky edge cases." },
              { label: "/o1-space", prompt: "How to optimize auxiliary space to O(1)?" },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => sendTerminalChat(chip.prompt)}
                className="px-2 py-1 rounded-[3px] border border-border bg-surface-2 hover:border-[var(--signal-mint)] text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div
            ref={terminalEndRef}
            className="flex-1 overflow-y-auto py-3 space-y-2.5 font-mono text-xs"
          >
            {terminalMessages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-[4px] border ${
                  msg.role === "assistant"
                    ? "bg-background border-border text-foreground"
                    : "bg-mint-soft border-[var(--signal-mint)]/30 text-foreground ml-5"
                }`}
              >
                <span className="text-[9px] text-muted-foreground block mb-1 uppercase">
                  {msg.role === "assistant" ? "COACH" : "YOU"}
                </span>
                <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            ))}
            {chatLoading && (
              <div className="p-3 rounded-[4px] bg-background border border-border flex items-center gap-2 text-muted-foreground">
                <RefreshCw className="w-3 h-3 animate-spin text-mint" />
                <span>Thinking...</span>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-border flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask a hint question..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendTerminalChat()}
              className="flex-1 h-9 px-3 rounded-[4px] field-input font-mono text-xs"
            />
            <Button
              onClick={() => sendTerminalChat()}
              disabled={chatLoading || !chatInput.trim()}
              variant="mint"
              size="icon"
              className="h-9 w-9 shrink-0"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
