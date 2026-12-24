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
  Brain,
  ArrowRight,
  Loader2,
  Lightbulb,
  ChevronRight,
} from "lucide-react";

interface AIInsightsProps {
  stats: Record<string, unknown>;
}

export default function AIInsights({ stats }: AIInsightsProps) {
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
  }>({
    insight: false,
    recommendation: false,
    analysis: false,
  });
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
      } catch (error) {
        console.error("Error loading API key:", error);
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
      setQuickInsight(
        "Unable to generate diagnostic. Please check your Gemini API key."
      );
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
      setDetailedAnalysis("Unable to generate comprehensive analysis.");
    } finally {
      setLoading((prev) => ({ ...prev, analysis: false }));
    }
  };

  useEffect(() => {
    if (hasStats && apiKey) {
      fetchQuickInsight();
      fetchRecommendation();
    }
  }, [hasStats, apiKey, fetchQuickInsight, fetchRecommendation]);

  if (checkingKey) {
    return (
      <div className="p-6 surface-card rounded-2xl text-center">
        <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs">
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
          <span>Checking AI configuration...</span>
        </div>
      </div>
    );
  }

  if (!hasApiKey) {
    return (
      <div className="p-6 surface-card rounded-2xl apple-intelligence-aura">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-foreground tracking-tight">
              Gemini AI Insights
            </h3>
            <p className="text-xs text-muted-foreground">API key required</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed mb-5">
          Add your free Gemini API key in Profile to unlock personalized topic
          recommendations and progressive zero-spoiler hints.
        </p>

        <Button
          size="sm"
          className="w-full h-9 rounded-full apple-button-prominent text-xs font-medium"
          asChild
        >
          <Link
            href="/profile"
            className="flex items-center justify-center gap-1.5"
          >
            Add API Key
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Button>
      </div>
    );
  }

  if (!hasStats) {
    return (
      <div className="p-6 surface-card rounded-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-foreground tracking-tight">
              Awaiting Stats
            </h3>
            <p className="text-xs text-muted-foreground">Connect a platform</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Link your LeetCode or Codeforces handle above to generate tailored
          practice insights.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="p-5 surface-card rounded-2xl apple-intelligence-aura">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-foreground tracking-tight">
                Quick Insight
              </h4>
              <p className="text-[11px] text-muted-foreground">Gemini Analysis</p>
            </div>
          </div>
          <Badge variant="blue" className="text-[10px] py-0 px-2">
            Live
          </Badge>
        </div>

        {loading.insight ? (
          <div className="flex items-center gap-2 py-3 text-xs text-muted-foreground">
            <Loader2 className="w-4 h-4 animate-spin text-primary" />
            <span>Analyzing profile...</span>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl surface-inset text-xs text-foreground leading-relaxed">
            {quickInsight ||
              "Solve two medium Greedy problems today to sharpen invariant recognition."}
          </div>
        )}
      </div>

      <div className="p-5 surface-card rounded-2xl">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Brain className="w-4 h-4 text-amber-500" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-foreground tracking-tight">
                Recommended Focus
              </h4>
              <p className="text-[11px] text-muted-foreground">Next Practice</p>
            </div>
          </div>
          <Badge variant="gold" className="text-[10px] py-0 px-2">
            Daily
          </Badge>
        </div>

        {loading.recommendation ? (
          <div className="flex items-center gap-2 py-3 text-xs text-muted-foreground">
            <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
            <span>Generating recommendations...</span>
          </div>
        ) : recommendation ? (
          <div className="space-y-3">
            <div>
              <p className="font-semibold text-sm text-foreground tracking-tight">
                {recommendation.topic}
              </p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {recommendation.reason}
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Suggested Problems
              </span>
              <div className="flex flex-col gap-1.5">
                {recommendation.problems.map((problem, index) => (
                  <div
                    key={index}
                    className="p-2.5 rounded-lg surface-inset flex items-center justify-between text-xs text-foreground"
                  >
                    <span className="truncate pr-2 font-medium">{problem}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Keep solving to unlock focused topic suggestions.
          </p>
        )}
      </div>

      {!showAnalysis && (
        <Button
          onClick={fetchDetailedAnalysis}
          variant="outline"
          size="sm"
          className="w-full h-9 rounded-full apple-glass-pill text-xs font-medium text-foreground"
        >
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          Generate Full Report
        </Button>
      )}

      {showAnalysis && (
        <div className="p-5 surface-card rounded-2xl">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-sm text-foreground">
              Detailed Report
            </h4>
            <Badge variant="outline" className="text-[10px]">
              Gemini
            </Badge>
          </div>

          {loading.analysis ? (
            <div className="flex items-center gap-2 py-4 text-xs text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <span>Compiling report...</span>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl surface-inset text-xs text-foreground leading-relaxed max-h-80 overflow-y-auto whitespace-pre-wrap">
              {detailedAnalysis}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
