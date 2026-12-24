"use client";

import { useState } from "react";
import {
  Flame,
  Sparkles,
  Lightbulb,
  Lock,
  Unlock,
  Terminal,
  TrendingUp,
  Layers,
  Activity,
} from "lucide-react";

const heatmapData = [
  [0, 1, 2, 3, 2, 4, 3],
  [1, 2, 4, 2, 3, 1, 0],
  [2, 3, 3, 4, 4, 2, 3],
  [0, 1, 3, 2, 1, 3, 4],
  [2, 4, 3, 1, 4, 3, 2],
  [3, 2, 4, 4, 3, 2, 4],
  [1, 3, 2, 4, 3, 4, 3],
  [2, 3, 4, 3, 2, 4, 4],
  [1, 2, 3, 2, 3, 1, 2],
  [3, 4, 3, 4, 2, 3, 4],
];

const topicBreakdown = [
  { name: "Dynamic Programming", solved: 82, total: 120, color: "bg-primary" },
  { name: "Graphs & BFS/DFS", solved: 94, total: 110, color: "bg-emerald-500" },
  { name: "Binary Search", solved: 41, total: 60, color: "bg-primary" },
  {
    name: "Monotonic Stack (Gap)",
    solved: 14,
    total: 45,
    color: "bg-rose-500",
    isGap: true,
  },
];

const recentActivity = [
  {
    id: "LC 739",
    title: "Daily Temperatures",
    platform: "LeetCode",
    difficulty: "Medium",
    verdict: "Accepted",
    time: "2h ago",
  },
  {
    id: "CF 1985D",
    title: "Manhattan Circle",
    platform: "Codeforces",
    difficulty: "1100",
    verdict: "Accepted",
    time: "5h ago",
  },
  {
    id: "LC 239",
    title: "Sliding Window Maximum",
    platform: "LeetCode",
    difficulty: "Hard",
    verdict: "TLE → Reviewed",
    time: "Yesterday",
  },
  {
    id: "CF 1974C",
    title: "Beautiful Triple Pairs",
    platform: "Codeforces",
    difficulty: "1400",
    verdict: "Accepted",
    time: "2d ago",
  },
];

export default function CommandCenterMockup() {
  const [activeTab, setActiveTab] = useState<"insights" | "drill" | "activity">(
    "insights"
  );
  const [hintOpen, setHintOpen] = useState(false);

  return (
    <div className="relative mx-auto max-w-5xl rounded-2xl surface-elevated overflow-hidden">
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-border bg-secondary/40 select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground hidden sm:inline-flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-primary" />
            clipflow / workspace
          </span>
        </div>

        {/* Interactive Tab Switcher */}
        <div
          className="tactical-switcher inline-flex items-center"
          role="tablist"
          aria-label="Preview workspace tabs"
        >
          {(
            [
              { id: "insights", label: "Diagnostic", icon: Sparkles },
              { id: "drill", label: "Hint Ladder", icon: Layers },
              { id: "activity", label: "Activity", icon: Activity },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-card text-foreground shadow-xs border border-border/80"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            LC Synced
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 tabular-nums">
            CF 1,620
          </span>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Unified Summary (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Profile Summary */}
          <div className="flex items-center justify-between p-3.5 rounded-xl surface-inset">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center font-mono text-xs font-semibold text-primary">
                SV
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground leading-tight">
                  saivighnesh
                </p>
                <p className="text-xs font-mono text-muted-foreground tabular-nums mt-0.5">
                  LC 1,842 • CF Specialist
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[11px] font-mono text-amber-600 dark:text-amber-400 font-medium tabular-nums">
              <Flame className="w-3 h-3" />
              48d
            </div>
          </div>

          {/* Solved Distribution */}
          <div className="p-4 rounded-xl surface-inset space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Unified Solved
              </span>
              <span className="text-sm font-mono font-semibold text-foreground tabular-nums">
                407{" "}
                <span className="text-xs text-muted-foreground font-normal">
                  problems
                </span>
              </span>
            </div>

            <div className="h-2 rounded-full bg-background overflow-hidden flex gap-0.5 p-0.5 border border-border/60">
              <div
                className="h-full bg-emerald-500 rounded-l-full"
                style={{ width: "35%" }}
                title="Easy: 142"
              />
              <div
                className="h-full bg-amber-500"
                style={{ width: "53%" }}
                title="Medium: 218"
              />
              <div
                className="h-full bg-rose-500 rounded-r-full"
                style={{ width: "12%" }}
                title="Hard: 47"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-0.5 text-center tabular-nums">
              <div>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium block">
                  Easy
                </span>
                <span className="text-sm font-mono font-semibold text-foreground">
                  142
                </span>
              </div>
              <div>
                <span className="text-[11px] text-amber-600 dark:text-amber-400 font-medium block">
                  Medium
                </span>
                <span className="text-sm font-mono font-semibold text-foreground">
                  218
                </span>
              </div>
              <div>
                <span className="text-[11px] text-rose-600 dark:text-rose-400 font-medium block">
                  Hard
                </span>
                <span className="text-sm font-mono font-semibold text-foreground">
                  47
                </span>
              </div>
            </div>
          </div>

          {/* Topic Coverage */}
          <div className="p-4 rounded-xl surface-inset space-y-3">
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground block">
              Pattern Coverage
            </span>

            <div className="space-y-2.5 text-xs">
              {topicBreakdown.map((topic) => {
                const pct = Math.round((topic.solved / topic.total) * 100);
                return (
                  <div key={topic.name}>
                    <div className="flex justify-between mb-1 tabular-nums">
                      <span
                        className={
                          topic.isGap
                            ? "text-rose-600 dark:text-rose-400 font-medium"
                            : "text-muted-foreground"
                        }
                      >
                        {topic.name}
                      </span>
                      <span
                        className={`font-mono ${
                          topic.isGap
                            ? "text-rose-600 dark:text-rose-400 font-semibold"
                            : "text-foreground"
                        }`}
                      >
                        {topic.solved}/{topic.total}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-background overflow-hidden border border-border/50">
                      <div
                        className={`h-full rounded-full ${topic.color}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Tab View (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          {activeTab === "insights" && (
            <div className="flex-1 flex flex-col justify-between gap-4 animate-fade-in">
              <div className="p-5 rounded-xl surface-inset border-primary/20 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      Pattern Gap Diagnostic
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    High Priority
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-foreground">
                    Monotonic Stack &amp; Sliding Window Minimums
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Recent submissions show 3 timeout failures on range-maximum
                    problems. Replacing nested scans with a monotonic deque cuts
                    time complexity from O(N·K) down to O(N).
                  </p>
                </div>

                {/* Targeted Problem */}
                <div className="p-3.5 rounded-lg bg-card border border-border space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-semibold">
                          HARD
                        </span>
                        <span className="text-xs font-semibold text-foreground">
                          84. Largest Rectangle in Histogram
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-muted-foreground">
                        Target: 25 min • Expected Space: O(N)
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setHintOpen(!hintOpen)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-full apple-glass-pill text-foreground cursor-pointer"
                      aria-expanded={hintOpen}
                    >
                      <Lightbulb className="w-3 h-3 text-amber-500" />
                      {hintOpen ? "Hide Hint" : "Show Hint"}
                    </button>
                  </div>

                  {hintOpen && (
                    <div className="pt-2.5 border-t border-border text-xs text-muted-foreground leading-relaxed animate-fade-in">
                      Keep indices in the stack so heights stay strictly
                      increasing. When a shorter bar arrives, pop and compute
                      area using the popped height as the bottleneck.
                    </div>
                  )}
                </div>
              </div>

              {/* Submission Heatmap */}
              <div className="p-4 rounded-xl surface-inset">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Recent Consistency (Sample)
                  </span>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-medium tabular-nums">
                    +4 solved today
                  </span>
                </div>

                <div className="grid grid-flow-col grid-rows-7 gap-1.5 justify-start overflow-x-auto pb-1">
                  {heatmapData.map((col, colIdx) =>
                    col.map((val, rowIdx) => {
                      const colors = [
                        "bg-background border border-border/70",
                        "bg-emerald-500/25",
                        "bg-emerald-500/50",
                        "bg-emerald-500/75",
                        "bg-emerald-500",
                      ];
                      return (
                        <div
                          key={`${colIdx}-${rowIdx}`}
                          className={`w-3.5 h-3.5 rounded-[3px] ${colors[val]}`}
                          title={`${val * 2} submissions`}
                        />
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "drill" && (
            <div className="flex-1 p-5 rounded-xl surface-inset space-y-3 animate-fade-in">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-foreground">
                  4-Tier Progressive Hint Ladder
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  LC 84 • Monotonic Stack
                </span>
              </div>

              {[
                {
                  tier: "T1",
                  title: "Core Intuition",
                  level: "0% Spoiler",
                  unlocked: true,
                  text: "For each bar, the widest rectangle using its full height extends until a shorter bar blocks it on the left or right.",
                },
                {
                  tier: "T2",
                  title: "Invariant",
                  level: "25% Spoiler",
                  unlocked: true,
                  text: "Maintain a stack of bar indices with increasing heights so each pop immediately resolves its right boundary.",
                },
                {
                  tier: "T3",
                  title: "Edge Cases",
                  level: "60% Spoiler",
                  unlocked: false,
                  text: "Flush remaining stack bars with a sentinel height of 0.",
                },
                {
                  tier: "T4",
                  title: "Pseudocode",
                  level: "Full Reveal",
                  unlocked: false,
                  text: "O(N) time, O(N) auxiliary space.",
                },
              ].map((item) => (
                <div
                  key={item.tier}
                  className="p-3 rounded-lg bg-card border border-border flex items-start gap-3"
                >
                  <span
                    className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-semibold shrink-0 mt-0.5 ${
                      item.unlocked
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "bg-secondary text-muted-foreground border border-border"
                    }`}
                  >
                    {item.tier}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        {item.title}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                        {item.unlocked ? (
                          <Unlock className="w-3 h-3 text-emerald-500" />
                        ) : (
                          <Lock className="w-3 h-3" />
                        )}
                        {item.level}
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        item.unlocked
                          ? "text-muted-foreground"
                          : "text-muted-foreground/50 italic"
                      }`}
                    >
                      {item.unlocked
                        ? item.text
                        : "Locked until requested inside Workspace."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "activity" && (
            <div className="flex-1 p-5 rounded-xl surface-inset flex flex-col justify-between gap-3 animate-fade-in">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-foreground">
                    Recent Synchronized Submissions
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                    <TrendingUp className="w-3 h-3" />
                    +42 this month
                  </span>
                </div>

                <div className="divide-y divide-border rounded-lg border border-border bg-card overflow-hidden">
                  {recentActivity.map((item) => (
                    <div
                      key={item.id}
                      className="px-3.5 py-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-foreground truncate">
                          <span className="font-mono text-muted-foreground mr-2">
                            {item.id}
                          </span>
                          {item.title}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {item.platform} • {item.difficulty}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${
                            item.verdict === "Accepted"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          }`}
                        >
                          {item.verdict}
                        </span>
                        <span className="block text-[10px] text-muted-foreground font-mono mt-0.5">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Illustrative sample telemetry. Connect your own handles in
                Workspace to pull live data.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
