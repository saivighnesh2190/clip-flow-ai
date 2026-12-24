"use client";

import { useState } from "react";
import { AlertTriangle, Lightbulb, Clock } from "lucide-react";

interface TopicDiagnostic {
  topic: string;
  category: string;
  interviewWeight: string;
  typicalMistake: string;
  optimalMindset: string;
  targetDrills: {
    id: string;
    title: string;
    difficulty: "MEDIUM" | "HARD";
    timeTarget: string;
    keyIdea: string;
  }[];
}

const diagnosticsData: Record<string, TopicDiagnostic> = {
  "monotonic-stack": {
    topic: "Monotonic Stack & Deque",
    category: "Arrays & Stacks",
    interviewWeight: "High (Google, Meta, Uber)",
    typicalMistake:
      "Falling back to O(N²) nested loops because indices were not stored alongside values.",
    optimalMindset:
      "Maintain the invariant that elements inside the stack stay strictly increasing or decreasing. Each pop resolves a boundary or next-greater element.",
    targetDrills: [
      {
        id: "LC 739",
        title: "Daily Temperatures",
        difficulty: "MEDIUM",
        timeTarget: "15 min",
        keyIdea: "Decreasing monotonic stack storing index differences",
      },
      {
        id: "LC 84",
        title: "Largest Rectangle in Histogram",
        difficulty: "HARD",
        timeTarget: "25 min",
        keyIdea: "Compute left and right smaller boundaries in a single pass",
      },
      {
        id: "LC 239",
        title: "Sliding Window Maximum",
        difficulty: "HARD",
        timeTarget: "25 min",
        keyIdea: "Monotonic deque evicting out-of-window front indices",
      },
    ],
  },
  "binary-search": {
    topic: "Binary Search on Answer Space",
    category: "Searching & Optimization",
    interviewWeight: "Very High (Google, Amazon, Bloomberg)",
    typicalMistake:
      "Confining binary search to sorted arrays instead of spotting monotonic predicate functions f(x) -> boolean.",
    optimalMindset:
      "Whenever a feasible answer x stays feasible for larger values, search the minimum valid answer in O(log(High - Low)).",
    targetDrills: [
      {
        id: "LC 875",
        title: "Koko Eating Bananas",
        difficulty: "MEDIUM",
        timeTarget: "15 min",
        keyIdea: "Search speed k in [1, max(piles)], verify feasibility in O(N)",
      },
      {
        id: "LC 1011",
        title: "Capacity To Ship Packages Within D Days",
        difficulty: "MEDIUM",
        timeTarget: "18 min",
        keyIdea: "Predicate checks whether shipping days remain ≤ D",
      },
      {
        id: "LC 410",
        title: "Split Array Largest Sum",
        difficulty: "HARD",
        timeTarget: "25 min",
        keyIdea: "Binary search max subarray sum using greedy partitioning",
      },
    ],
  },
  "dynamic-programming": {
    topic: "Multidimensional & State DP",
    category: "Dynamic Programming",
    interviewWeight: "Critical (Goldman Sachs, Google, Atlassian)",
    typicalMistake:
      "Jumping straight into bottom-up tables before defining the recurrence relation and base cases.",
    optimalMindset:
      "Write the recursive state f(i, j, state) first, add memoization to verify transitions, then invert to an iterative table to reduce space.",
    targetDrills: [
      {
        id: "LC 1143",
        title: "Longest Common Subsequence",
        difficulty: "MEDIUM",
        timeTarget: "20 min",
        keyIdea: "2D grid state dp[i][j] advancing matching string heads",
      },
      {
        id: "LC 300",
        title: "Longest Increasing Subsequence",
        difficulty: "MEDIUM",
        timeTarget: "18 min",
        keyIdea: "O(N log N) patience sorting via binary search on tails",
      },
      {
        id: "LC 72",
        title: "Edit Distance",
        difficulty: "HARD",
        timeTarget: "30 min",
        keyIdea: "Three-way transition: insert, delete, or replace character",
      },
    ],
  },
  graphs: {
    topic: "Topological Sort & Disjoint Set Union",
    category: "Graph Theory",
    interviewWeight: "High (Microsoft, Amazon, Apple)",
    typicalMistake:
      "Running naive DFS for cycle detection in directed graphs without tracking the active recursion stack.",
    optimalMindset:
      "Use Kahn's in-degree BFS for dependency ordering. Use DSU with path compression and union by rank for dynamic connectivity.",
    targetDrills: [
      {
        id: "LC 207",
        title: "Course Schedule",
        difficulty: "MEDIUM",
        timeTarget: "18 min",
        keyIdea: "Cycle detection via in-degree reduction in Kahn's algorithm",
      },
      {
        id: "LC 684",
        title: "Redundant Connection",
        difficulty: "MEDIUM",
        timeTarget: "15 min",
        keyIdea: "DSU find-parent check: matching roots reveal a cycle",
      },
      {
        id: "LC 269",
        title: "Alien Dictionary",
        difficulty: "HARD",
        timeTarget: "28 min",
        keyIdea: "Build directed edges from adjacent words, then topo sort",
      },
    ],
  },
};

const topicTabs = [
  { id: "monotonic-stack", label: "Monotonic Stack" },
  { id: "binary-search", label: "Binary Search" },
  { id: "dynamic-programming", label: "State DP" },
  { id: "graphs", label: "Topo Sort & DSU" },
];

export default function LiveDiagnosticDemo() {
  const [selectedKey, setSelectedKey] = useState<string>("monotonic-stack");
  const diagnostic = diagnosticsData[selectedKey];

  return (
    <section
      id="diagnostic-demo"
      className="py-20 md:py-28 border-b border-border/60"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Interactive Preview
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-4">
            Test the diagnostic engine.
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Pick an algorithmic pattern below to inspect how ClipFlow pinpoints
            common mistakes and builds a focused drill ladder.
          </p>
        </div>

        {/* Segmented Topic Switcher */}
        <div className="flex justify-center mb-8">
          <div
            className="tactical-switcher inline-flex flex-wrap items-center justify-center gap-1"
            role="tablist"
            aria-label="Diagnostic topics"
          >
            {topicTabs.map((topic) => {
              const active = selectedKey === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedKey(topic.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "apple-button-prominent text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Output Surface Card */}
        <div
          key={selectedKey}
          className="surface-card rounded-2xl p-6 sm:p-8 animate-fade-in"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <h3 className="text-lg font-semibold text-foreground tracking-tight">
                  {diagnostic.topic}
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                  {diagnostic.category}
                </span>
              </div>
              <p className="text-xs text-primary font-medium">
                Interview weight: {diagnostic.interviewWeight}
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-600 dark:text-emerald-400 self-start sm:self-auto shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Drill Ready
            </span>
          </div>

          {/* Pitfall vs Intuitive Model */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-6 border-b border-border">
            <div className="p-4 rounded-xl surface-inset space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Common Pitfall</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {diagnostic.typicalMistake}
              </p>
            </div>

            <div className="p-4 rounded-xl surface-inset space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Optimal Mental Model</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {diagnostic.optimalMindset}
              </p>
            </div>
          </div>

          {/* Drill Ladder */}
          <div className="pt-6">
            <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
              Targeted 3-Problem Progression
            </h4>

            <div className="space-y-2.5">
              {diagnostic.targetDrills.map((drill, idx) => (
                <div
                  key={drill.id}
                  className="p-4 rounded-xl surface-inset flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-primary/35 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <span className="text-xs font-mono font-semibold text-muted-foreground w-6 tabular-nums pt-0.5 sm:pt-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">
                          <span className="font-mono text-muted-foreground font-medium mr-1.5">
                            {drill.id}
                          </span>
                          {drill.title}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold ${
                            drill.difficulty === "HARD"
                              ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                          }`}
                        >
                          {drill.difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {drill.keyIdea}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground tabular-nums self-end sm:self-center shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {drill.timeTarget}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
