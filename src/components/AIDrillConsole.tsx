"use client";

import { useState, useRef, useEffect, type ElementType } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { getGeminiApiKey } from "@/lib/profile";
import {
  Sparkles,
  Send,
  KeyRound,
  Lock,
  Unlock,
  AlertTriangle,
  Terminal,
  Layers,
  Compass,
  ArrowRight,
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
      spoilerLevel: "0% Spoiler",
      description: "How to conceptualize the problem before writing code.",
      content:
        "Think about arranging intervals on a timeline. Picking the event that finishes earliest leaves the most room for future compatible events.",
      unlocked: true,
      icon: Lightbulb,
    },
    {
      tier: 2,
      title: "Algorithmic Invariant",
      spoilerLevel: "25% Spoiler",
      description: "The key property that guarantees optimality.",
      content:
        "Sort intervals by end time ascending. Track `last_end_time = -infinity`. Accept an interval if `start_time >= last_end_time`.",
      unlocked: false,
      icon: Compass,
    },
    {
      tier: 3,
      title: "Edge Cases & Pitfalls",
      spoilerLevel: "60% Spoiler",
      description: "Constraints that often cause Wrong Answer or TLE.",
      content:
        "Check intervals sharing endpoints `[a, b]` and `[b, c]` (inclusive vs. strict overlap). Test empty input, single interval, and negative values.",
      unlocked: false,
      icon: AlertTriangle,
    },
    {
      tier: 4,
      title: "Complexity & Pseudocode",
      spoilerLevel: "Full Reveal",
      description: "Optimal time/space blueprint and core steps.",
      content:
        "Time: O(N log N) dominated by sorting.\nSpace: O(1) auxiliary (ignoring sort stack).\n\n1. Sort intervals by `interval[1]`\n2. Loop through intervals:\n   if `interval[0] >= current_end`:\n      count++\n      current_end = interval[1]\n3. return count",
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
        "Hint coach ready. Enter a problem name to build a 4-tier hint ladder, or ask a targeted question without spoiling the full solution.",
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
      } catch (error) {
        console.error("Error loading key:", error);
        setHasApiKey(false);
      } finally {
        setCheckingKey(false);
      }
    };
    loadApiKey();
  }, []);

  useEffect(() => {
    if (initialTopic) {
      setProblemQuery(`${initialTopic} pattern`);
    }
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
      const prompt = `You are a competitive programming coach. A student is practicing: "${problemQuery}".
Provide a strict 4-tier zero-spoiler progressive hint ladder in JSON format with keys:
"tier1": "Core high-level intuition and analogy without mentioning specific data structures or code (0% spoiler)",
"tier2": "Algorithmic invariant, property, or pattern to apply (25% spoiler)",
"tier3": "Tricky edge cases and traps that cause Wrong Answer or TLE (60% spoiler)",
"tier4": "Optimal time & space complexity and pseudocode outline (full reveal)"

Output strictly JSON with these 4 keys.`;

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          message: prompt,
          stats,
          history: [],
          apiKey,
        }),
      });

      const data = await response.json();
      const text = data.response || "";
      const jsonMatch = text.match(/\{[\s\S]*\}/);

      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setHintLadder([
          {
            tier: 1,
            title: "Core Intuition & Analogy",
            spoilerLevel: "0% Spoiler",
            description: "How to conceptualize the problem before writing code.",
            content:
              parsed.tier1 || "Consider how choices propagate sequentially.",
            unlocked: true,
            icon: Lightbulb,
          },
          {
            tier: 2,
            title: "Algorithmic Invariant",
            spoilerLevel: "25% Spoiler",
            description: "The key property that guarantees optimality.",
            content:
              parsed.tier2 || "Identify the monotonic invariant across states.",
            unlocked: false,
            icon: Compass,
          },
          {
            tier: 3,
            title: "Edge Cases & Pitfalls",
            spoilerLevel: "60% Spoiler",
            description: "Constraints that often cause Wrong Answer or TLE.",
            content:
              parsed.tier3 || "Verify bounds on empty inputs and duplicates.",
            unlocked: false,
            icon: AlertTriangle,
          },
          {
            tier: 4,
            title: "Complexity & Pseudocode",
            spoilerLevel: "Full Reveal",
            description: "Optimal time/space blueprint and core steps.",
            content: parsed.tier4 || "Analyze the recurrence relation.",
            unlocked: false,
            icon: Cpu,
          },
        ]);
      } else {
        setHintLadder((prev) => [
          { ...prev[0], content: text.slice(0, 300), unlocked: true },
          { ...prev[1], content: text.slice(300, 600), unlocked: false },
          { ...prev[2], content: text.slice(600, 900), unlocked: false },
          { ...prev[3], content: text.slice(900), unlocked: false },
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
          message: `Context: Active problem query: "${problemQuery}". Student question: ${query}. Answer concisely in coach mode without giving full code unless explicitly asked.`,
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
        {
          role: "assistant",
          content: "Unable to reach the Gemini API. Please check your key.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  if (checkingKey) {
    return (
      <div className="p-12 surface-card rounded-2xl flex items-center justify-center gap-3 text-muted-foreground text-sm">
        <RefreshCw className="w-4 h-4 animate-spin text-primary" />
        <span>Checking Gemini API key...</span>
      </div>
    );
  }

  if (!hasApiKey) {
    return (
      <div className="p-8 surface-card rounded-2xl text-center max-w-lg mx-auto">
        <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
          <KeyRound className="w-6 h-6 text-amber-500" />
        </div>
        <h3 className="font-semibold text-lg text-foreground mb-2 tracking-tight">
          Gemini API Key Required
        </h3>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          Add your personal Gemini API key in Profile to generate progressive
          hint ladders and chat with the AI drill coach.
        </p>
        <Button
          asChild
          className="apple-button-prominent rounded-full text-xs font-medium px-6 h-9"
        >
          <Link href="/profile" className="inline-flex items-center gap-2">
            Configure API Key
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl surface-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Zero-Spoiler Coach
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Progressive Hint Ladder
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Unlock guidance step by step instead of revealing the full answer at
            once.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Problem name or topic..."
            value={problemQuery}
            onChange={(e) => setProblemQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generateHintLadder()}
            aria-label="Problem name or topic"
            className="flex-1 md:w-72 h-9 px-3.5 rounded-full surface-input text-xs font-mono"
          />
          <Button
            onClick={generateHintLadder}
            disabled={loadingHintLadder || !problemQuery.trim()}
            size="sm"
            className="apple-button-prominent h-9 px-4 rounded-full text-xs font-medium shrink-0"
          >
            {loadingHintLadder ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Building...</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5" />
                <span>Generate</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between px-0.5">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-primary" />
              Hint Tiers
            </span>
            <span className="text-xs font-mono text-muted-foreground tabular-nums">
              {hintLadder.filter((h) => h.unlocked).length} / 4 unlocked
            </span>
          </div>

          <div className="space-y-3">
            {hintLadder.map((tier, idx) => (
              <div
                key={tier.tier}
                className={`rounded-2xl p-5 transition-colors ${
                  tier.unlocked ? "surface-card" : "surface-inset opacity-90"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-semibold shrink-0 border ${
                        tier.unlocked
                          ? "bg-primary/10 text-primary border-primary/25"
                          : "bg-card text-muted-foreground border-border"
                      }`}
                    >
                      T{tier.tier}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-foreground tracking-tight">
                        {tier.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {tier.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Badge
                      variant="outline"
                      className={`text-[10px] font-mono px-2 py-0.5 ${
                        tier.tier === 1
                          ? "border-emerald-500/25 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                          : tier.tier === 2
                          ? "border-primary/25 text-primary bg-primary/10"
                          : tier.tier === 3
                          ? "border-amber-500/25 text-amber-600 dark:text-amber-400 bg-amber-500/10"
                          : "border-rose-500/25 text-rose-600 dark:text-rose-400 bg-rose-500/10"
                      }`}
                    >
                      {tier.spoilerLevel}
                    </Badge>

                    {!tier.unlocked && (
                      <Button
                        onClick={() => unlockTier(idx)}
                        size="sm"
                        variant="outline"
                        className="h-7 px-2.5 text-[11px] rounded-full apple-glass-pill text-foreground"
                      >
                        <Unlock className="w-3 h-3 text-primary" />
                        Unlock
                      </Button>
                    )}
                  </div>
                </div>

                {tier.unlocked ? (
                  <div className="mt-3.5 p-3.5 rounded-xl surface-inset text-xs text-foreground font-mono leading-relaxed whitespace-pre-wrap animate-fade-in">
                    {tier.content}
                  </div>
                ) : (
                  <div className="mt-3 p-3 rounded-xl bg-card/60 border border-dashed border-border flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Locked — unlock when you want the next nudge.</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Console */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="flex items-center gap-1.5 px-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Terminal className="w-3.5 h-3.5 text-emerald-500" />
            <span>Coach Console</span>
          </div>

          <div className="surface-card rounded-2xl p-4 flex flex-col h-[520px]">
            <div className="flex flex-wrap gap-1.5 pb-3 border-b border-border">
              {[
                {
                  label: "/diagnose-tle",
                  prompt:
                    "Analyze why my approach might get Time Limit Exceeded (TLE) on N=10^5",
                },
                {
                  label: "/edge-cases",
                  prompt:
                    "Generate 3 adversarial edge cases that break naive implementations",
                },
                {
                  label: "/space-o1",
                  prompt:
                    "How can I optimize auxiliary space from O(N) down to O(1)?",
                },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => sendTerminalChat(chip.prompt)}
                  className="text-[11px] px-2.5 py-1 rounded-full surface-inset hover:border-primary/40 text-muted-foreground hover:text-foreground font-mono transition-colors cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div
              ref={terminalEndRef}
              className="flex-1 overflow-y-auto py-3 space-y-2.5 text-xs pr-1"
            >
              {terminalMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl border ${
                    msg.role === "assistant"
                      ? "surface-inset text-foreground"
                      : "bg-primary/10 border-primary/25 text-foreground ml-6"
                  }`}
                >
                  <div className="text-[10px] font-mono text-muted-foreground mb-1 uppercase tracking-wider">
                    {msg.role === "assistant" ? "Coach" : "You"}
                  </div>
                  <p className="leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </p>
                </div>
              ))}
              {chatLoading && (
                <div className="p-3 rounded-xl surface-inset flex items-center gap-2 text-xs text-muted-foreground font-mono">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-primary" />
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
                aria-label="Ask the AI drill coach"
                className="flex-1 h-9 px-3.5 rounded-full surface-input text-xs"
              />
              <Button
                onClick={() => sendTerminalChat()}
                disabled={chatLoading || !chatInput.trim()}
                size="sm"
                className="h-9 w-9 p-0 rounded-full apple-button-prominent shrink-0"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
