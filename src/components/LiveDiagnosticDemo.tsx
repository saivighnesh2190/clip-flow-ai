"use client";

import { useState } from "react";
import { Clock, AlertTriangle, Lightbulb, ArrowRight } from "lucide-react";

interface TopicDiagnostic {
  index: string;
  topic: string;
  category: string;
  complexityShift: string;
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

const diagnosticsList: { key: string; label: string; meta: string; data: TopicDiagnostic }[] = [
  {
    key: "monotonic-stack",
    label: "Monotonic Stack",
    meta: "31% GAP",
    data: {
      index: "01",
      topic: "Monotonic Stack & Deque",
      category: "ARRAYS & STACKS",
      complexityShift: "O(N²) → O(N)",
      interviewWeight: "Google, Meta, Uber",
      typicalMistake:
        "Falling back to nested loops because element indices were discarded instead of stored inside the stack.",
      optimalMindset:
        "Maintain strict increasing or decreasing order inside the stack. Each pop resolves a left/right boundary immediately.",
      targetDrills: [
        { id: "LC-739", title: "Daily Temperatures", difficulty: "MEDIUM", timeTarget: "15m", keyIdea: "Decreasing stack storing index deltas" },
        { id: "LC-84", title: "Largest Rectangle in Histogram", difficulty: "HARD", timeTarget: "25m", keyIdea: "Single-pass smaller bounds on both sides" },
        { id: "LC-239", title: "Sliding Window Maximum", difficulty: "HARD", timeTarget: "25m", keyIdea: "Monotonic deque evicting expired fronts" },
      ],
    },
  },
  {
    key: "binary-search",
    label: "Binary Search on Answer",
    meta: "HIGH YIELD",
    data: {
      index: "02",
      topic: "Binary Search on Answer Space",
      category: "SEARCH OPTIMIZATION",
      complexityShift: "O(N·R) → O(N log R)",
      interviewWeight: "Google, Amazon, Bloomberg",
      typicalMistake:
        "Restricting binary search to sorted arrays instead of noticing a monotonic feasibility predicate f(x) → boolean.",
      optimalMindset:
        "If feasibility holds for all values ≥ x, binary search the smallest valid x over the numeric answer range.",
      targetDrills: [
        { id: "LC-875", title: "Koko Eating Bananas", difficulty: "MEDIUM", timeTarget: "15m", keyIdea: "Search speed k in [1, max(piles)]" },
        { id: "LC-1011", title: "Capacity To Ship Packages", difficulty: "MEDIUM", timeTarget: "18m", keyIdea: "Greedy day count check against D" },
        { id: "LC-410", title: "Split Array Largest Sum", difficulty: "HARD", timeTarget: "25m", keyIdea: "Binary search threshold with chunk count" },
      ],
    },
  },
  {
    key: "dynamic-programming",
    label: "Multidimensional DP",
    meta: "CORE",
    data: {
      index: "03",
      topic: "Multidimensional & State DP",
      category: "DYNAMIC PROGRAMMING",
      complexityShift: "O(2^N) → O(N·M)",
      interviewWeight: "Goldman Sachs, Google, Atlassian",
      typicalMistake:
        "Writing bottom-up loops before stating the exact recursive state definition and base-case transitions.",
      optimalMindset:
        "Formulate f(i, j, state) top-down with memoization first. Once verified, invert into an iterative space-compressed table.",
      targetDrills: [
        { id: "LC-1143", title: "Longest Common Subsequence", difficulty: "MEDIUM", timeTarget: "20m", keyIdea: "2D prefix table over string heads" },
        { id: "LC-300", title: "Longest Increasing Subsequence", difficulty: "MEDIUM", timeTarget: "18m", keyIdea: "O(N log N) patience sorting tails" },
        { id: "LC-72", title: "Edit Distance", difficulty: "HARD", timeTarget: "30m", keyIdea: "Insert / delete / replace transitions" },
      ],
    },
  },
  {
    key: "graphs",
    label: "Topo Sort & DSU",
    meta: "GRAPH",
    data: {
      index: "04",
      topic: "Topological Sort & Disjoint Set Union",
      category: "GRAPH THEORY",
      complexityShift: "O(V·E) → O(V+E)",
      interviewWeight: "Microsoft, Amazon, Apple",
      typicalMistake:
        "Using plain visited-set DFS on directed graphs without separating the active recursion stack from finished nodes.",
      optimalMindset:
        "Use Kahn's in-degree BFS for dependency order and DSU with path compression + union by rank for connectivity.",
      targetDrills: [
        { id: "LC-207", title: "Course Schedule", difficulty: "MEDIUM", timeTarget: "18m", keyIdea: "In-degree reduction cycle detection" },
        { id: "LC-684", title: "Redundant Connection", difficulty: "MEDIUM", timeTarget: "15m", keyIdea: "Matching DSU roots expose a cycle" },
        { id: "LC-269", title: "Alien Dictionary", difficulty: "HARD", timeTarget: "28m", keyIdea: "Order edges from first mismatch char" },
      ],
    },
  },
];

export default function LiveDiagnosticDemo() {
  const [selectedKey, setSelectedKey] = useState("monotonic-stack");
  const current =
    diagnosticsList.find((item) => item.key === selectedKey) ||
    diagnosticsList[0];
  const d = current.data;

  return (
    <section
      id="diagnostic-demo"
      className="py-20 md:py-24 border-b border-border bg-surface-1/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="index-label mb-3">02 // DIAGNOSTIC WORKBENCH</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-foreground">
            Inspect a pattern audit.
          </h2>
        </div>

        {/* Split Workbench: Left Rail + Right Blueprint Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-border rounded-lg overflow-hidden bg-surface-1">
          {/* Left Vertical Selector Rail */}
          <div
            className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border flex flex-col divide-y divide-border"
            role="tablist"
            aria-label="Diagnostic patterns"
          >
            {diagnosticsList.map((item) => {
              const active = item.key === selectedKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedKey(item.key)}
                  className={`relative px-5 py-5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active
                      ? "bg-surface-2 text-foreground"
                      : "hover:bg-surface-2/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <span
                      className="absolute left-0 top-0 bottom-0 w-[3px] dot-mint"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] text-muted-foreground block mb-1">
                      {item.data.index} {"//"} {item.meta}
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold tracking-tight block">
                      {item.label}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      active ? "text-mint translate-x-0.5" : "opacity-30"
                    }`}
                  />
                </button>
              );
            })}

            <div className="p-5 mt-auto bg-background/40 hidden lg:block">
              <p className="font-mono text-[11px] text-muted-foreground leading-relaxed">
                &gt; Live workspace audits pull your actual Codeforces tag
                distribution &amp; pass context directly into Gemini.
              </p>
            </div>
          </div>

          {/* Right Diagnostic Output Sheet */}
          <div
            key={selectedKey}
            className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6 animate-fade-in"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-border">
              <div>
                <p className="font-mono text-[10px] text-mint tracking-wider uppercase mb-1.5">
                  {d.category} • {d.interviewWeight}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  {d.topic}
                </h3>
              </div>

              <div className="px-3 py-1.5 rounded-[4px] border border-border bg-surface-2 font-mono text-xs font-semibold text-foreground tabular-nums">
                {d.complexityShift}
              </div>
            </div>

            {/* Misconception vs Invariant */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-[6px] border border-border bg-background/50 space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-rose-signal font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Common Pitfall
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {d.typicalMistake}
                </p>
              </div>
              <div className="p-4 rounded-[6px] border border-[var(--signal-mint)]/30 bg-mint-soft/40 space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-mint font-semibold">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Target Invariant
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {d.optimalMindset}
                </p>
              </div>
            </div>

            {/* Numbered Drill Ledger */}
            <div>
              <p className="index-label mb-3">PRESCRIBED 3-PROBLEM LADDER</p>
              <div className="divide-y divide-border border border-border rounded-[6px] overflow-hidden">
                {d.targetDrills.map((drill, idx) => (
                  <div
                    key={drill.id}
                    className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-background/40 hover:bg-surface-2/60 transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-3 min-w-0">
                      <span className="font-mono text-[11px] text-muted-foreground tabular-nums w-5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-muted-foreground">
                            {drill.id}
                          </span>
                          <span className="text-sm font-semibold text-foreground">
                            {drill.title}
                          </span>
                          <span
                            className={`font-mono text-[9px] px-1.5 py-0.5 rounded-[3px] font-semibold ${
                              drill.difficulty === "HARD"
                                ? "bg-rose-soft text-rose-signal"
                                : "bg-amber-soft text-amber-signal"
                            }`}
                          >
                            {drill.difficulty}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {drill.keyIdea}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground shrink-0 self-end sm:self-center tabular-nums">
                      <Clock className="w-3 h-3" />
                      {drill.timeTarget}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
