"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { getGeminiApiKey } from "@/lib/profile";
import {
  Sparkles,
  KeyRound,
  Compass,
  ArrowUpRight,
  Loader2,
  Lightbulb,
} from "lucide-react";

interface AIInsightsProps {
  stats: Record<string, unknown>;
  isDemo?: boolean;
}

export default function AIInsights({ stats, isDemo = false }: AIInsightsProps) {
  const [quickInsight, setQuickInsight] = useState<string>("");
  const [recommendation, setRecommendation] = useState<{
    topic: string;
    reason: string;
    problems: string[];
  } | null>(null);
  const [detailedAnalysis, setDetailedAnalysis] = useState<string>("");
  const [loading, setLoading] = useState<{
    insight: boolean;
    recommendation: boolean;
    analysis: boolean;
  }>({ insight: false, recommendation: false, analysis: false });
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [checkingKey, setCheckingKey] = useState(true);

  const hasStats = Object.keys(stats).length > 0;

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

  const fetchQuickInsight = useCallback(async () => {
    if (!hasStats || !apiKey) return;
    setLoading((prev) => ({ ...prev, insight: true }));
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "quick_insight", stats, apiKey }),
      });
      const data = await response.json();
      setQuickInsight(data.insight || "");
    } catch {
      setQuickInsight("Unable to generate diagnostic. Verify your Gemini key.");
    } finally {
      setLoading((prev) => ({ ...prev, insight: false }));
    }
  }, [stats, hasStats, apiKey]);

  const fetchRecommendation = useCallback(async () => {
    if (!hasStats || !apiKey) return;
    setLoading((prev) => ({ ...prev, recommendation: true }));
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "daily_recommendation", stats, apiKey }),
      });
      const data = await response.json();
      setRecommendation(data.recommendation);
    } catch {
      setRecommendation(null);
    } finally {
      setLoading((prev) => ({ ...prev, recommendation: false }));
    }
  }, [stats, hasStats, apiKey]);

  const fetchDetailedAnalysis = async () => {
    if (!hasStats || !apiKey) return;
    setLoading((prev) => ({ ...prev, analysis: true }));
    setShowAnalysis(true);
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "detailed_analysis", stats, apiKey }),
      });
      const data = await response.json();
      setDetailedAnalysis(data.analysis || "");
    } catch {
      setDetailedAnalysis("Unable to generate full report.");
    } finally {
      setLoading((prev) => ({ ...prev, analysis: false }));
    }
  };

  useEffect(() => {
    if (hasStats && apiKey && !isDemo) {
      fetchQuickInsight();
      fetchRecommendation();
    }
  }, [hasStats, apiKey, isDemo, fetchQuickInsight, fetchRecommendation]);

  if (isDemo) {
    return (
      <div className="space-y-4">
        <div className="panel rounded-md p-5 space-y-3 border-[var(--signal-mint)]/35">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-mint uppercase tracking-wider font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Diagnostic Preview
            </span>
            <Badge variant="gold">DEMO</Badge>
          </div>
          <p className="text-sm font-medium text-foreground leading-relaxed">
            Strong graph and greedy foundation (1,620 CF), but bitmasks and
            monotonic stack volume lag behind peers at Expert.
          </p>
        </div>

        <div className="panel rounded-md p-5 space-y-3">
          <span className="index-label block">PRESCRIBED FOCUS</span>
          <p className="font-display font-semibold text-foreground text-base">
            Bitmasks &amp; Monotonic Stacks
          </p>
          <div className="space-y-1.5 font-mono text-xs">
            {[
              "LC-739  Daily Temperatures",
              "LC-84   Largest Rectangle",
              "CF-1895C Torn Lucky Ticket",
            ].map((item) => (
              <div
                key={item}
                className="px-3 py-2 rounded-[4px] bg-background border border-border text-foreground"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (checkingKey) {
    return (
      <div className="p-6 panel rounded-md text-center">
        <div className="flex items-center justify-center gap-2 text-muted-foreground font-mono text-xs">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-mint" />
          <span>Checking key status...</span>
        </div>
      </div>
    );
  }

  if (!hasApiKey) {
    return (
      <div className="p-5 panel rounded-md space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-[4px] border border-[var(--signal-amber)]/35 bg-amber-soft flex items-center justify-center shrink-0">
            <KeyRound className="w-4 h-4 text-amber-signal" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground">
              Gemini Key Standby
            </h3>
            <p className="font-mono text-[10px] text-muted-foreground uppercase">
              BYOK // ENCRYPTED
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed">
          Add your free Gemini API key in Profile to unlock live gap analysis
          and the 4-tier zero-spoiler hint ladder.
        </p>

        <Button size="sm" variant="default" className="w-full" asChild>
          <Link href="/profile">
            Configure Key
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Button>
      </div>
    );
  }

  if (!hasStats) {
    return (
      <div className="p-5 panel rounded-md space-y-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <Compass className="w-4 h-4 text-mint" />
          <span>AWAITING DATA</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Link a public handle to generate personalized diagnostics.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="p-5 panel rounded-md border-[var(--signal-mint)]/35 space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-mint uppercase tracking-wider font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Quick Diagnostic
          </span>
          <Badge variant="jade">LIVE</Badge>
        </div>

        {loading.insight ? (
          <div className="flex items-center gap-2 py-2 font-mono text-xs text-muted-foreground">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-mint" />
            <span>Analyzing...</span>
          </div>
        ) : (
          <p className="text-xs text-foreground leading-relaxed">
            {quickInsight || "Solve two medium Greedy problems today."}
          </p>
        )}
      </div>

      <div className="p-5 panel rounded-md space-y-3">
        <span className="index-label block">DAILY FOCUS</span>
        {loading.recommendation ? (
          <div className="flex items-center gap-2 py-2 font-mono text-xs text-muted-foreground">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-signal" />
            <span>Generating...</span>
          </div>
        ) : recommendation ? (
          <div className="space-y-2.5">
            <p className="font-display font-semibold text-sm text-foreground">
              {recommendation.topic}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {recommendation.reason}
            </p>
            <div className="space-y-1.5 pt-1 font-mono text-xs">
              {recommendation.problems.map((p, i) => (
                <div
                  key={i}
                  className="px-3 py-2 rounded-[4px] bg-background border border-border text-foreground truncate"
                >
                  {p}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Keep solving to unlock recommendations.
          </p>
        )}
      </div>

      {!showAnalysis ? (
        <Button
          onClick={fetchDetailedAnalysis}
          variant="outline"
          size="sm"
          className="w-full"
        >
          <Lightbulb className="w-3.5 h-3.5 text-amber-signal" />
          Full Report
        </Button>
      ) : (
        <div className="p-5 panel rounded-md space-y-2.5">
          <span className="index-label block">FULL REPORT</span>
          {loading.analysis ? (
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-mint" />
              <span>Compiling...</span>
            </div>
          ) : (
            <div className="p-3 rounded-[4px] bg-background border border-border text-xs text-foreground leading-relaxed max-h-72 overflow-y-auto whitespace-pre-wrap">
              {detailedAnalysis}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
