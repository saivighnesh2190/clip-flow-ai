"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ArrowUpRight } from "lucide-react";

const weeklyVelocity = [
  { day: "M", solved: 3 },
  { day: "T", solved: 5 },
  { day: "W", solved: 2 },
  { day: "T", solved: 6 },
  { day: "F", solved: 4 },
  { day: "S", solved: 7 },
  { day: "S", solved: 5 },
];

const domainMatrix = [
  { name: "Greedy & Invariants", pct: 88, tone: "dot-mint" },
  { name: "Trees & Graphs", pct: 82, tone: "dot-mint" },
  { name: "Dynamic Programming", pct: 64, tone: "bg-foreground" },
  { name: "Binary Search", pct: 58, tone: "dot-amber" },
  { name: "Monotonic Stack", pct: 31, tone: "dot-rose" },
];

export default function Features() {
  const [hintStep, setHintStep] = useState(1);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isDark = resolvedTheme !== "light";
  const barMint = isDark ? "#34d399" : "#047857";
  const barDim = isDark ? "#2a303c" : "#d4cdc0";
  const tickColor = isDark ? "#8f96a4" : "#59544b";

  return (
    <section id="features" className="py-20 md:py-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-aligned Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="index-label mb-3">01 // ARCHITECTURE</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.035em] text-foreground leading-[1.06]">
              Instruments built for
              <br />
              deliberate practice.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed lg:max-w-md lg:ml-auto">
              Every module reads directly from public LeetCode and Codeforces
              endpoints. No passwords, no stale sheets, no bloated fluff.
            </p>
          </div>
        </div>

        {/* Joined 1px Hairline Bento Frame */}
        <div className="bento-frame rounded-lg overflow-hidden grid-cols-1 md:grid-cols-2 lg:grid-cols-12">
          {/* Cell 1: Multi-platform Telemetry + Live Readout (7 cols) */}
          <div className="bento-cell lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="index-label">A // UNIFIED INGESTION</span>
                <span className="font-mono text-[10px] text-mint">
                  READ-ONLY
                </span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-2">
                Two competitive engines, one ledger.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                Pull solved counts, Easy/Medium/Hard ratios, contest ratings,
                and problem tags simultaneously using only public handles.
              </p>
            </div>

            <div className="font-mono text-xs bg-background border border-border rounded-[6px] p-4 space-y-2 overflow-x-auto">
              <div className="flex items-center justify-between text-muted-foreground gap-4">
                <span className="whitespace-nowrap">
                  <span className="text-mint">GET</span> /api/stats?platform=leetcode
                </span>
                <span className="text-mint shrink-0">200 OK</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground gap-4">
                <span className="whitespace-nowrap">
                  <span className="text-mint">GET</span> /api/stats?platform=codeforces
                </span>
                <span className="text-mint shrink-0">200 OK</span>
              </div>
              <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] gap-4">
                <span className="text-foreground">merged.total_solved</span>
                <span className="text-foreground font-semibold tabular-nums">
                  407 // difficulty + tags normalized
                </span>
              </div>
            </div>
          </div>

          {/* Cell 2: Real Recharts Weekly Velocity Bar Chart (5 cols) */}
          <div className="bento-cell lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="index-label">B // SOLVE VELOCITY</span>
                <span className="font-mono text-[10px] text-foreground tabular-nums">
                  32 / WK
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-foreground mb-2">
                See consistency, not vanity totals.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Daily snapshots build longitudinal velocity charts and real
                streak tracking.
              </p>
            </div>

            <div className="h-[132px] w-full pt-2">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={weeklyVelocity}
                    margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
                  >
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 10, fill: tickColor, fontFamily: "var(--font-mono)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)" }}
                      contentStyle={{
                        backgroundColor: isDark ? "#0e1015" : "#fbfaf6",
                        border: `1px solid ${isDark ? "#323846" : "#b4ab9a"}`,
                        borderRadius: "4px",
                        fontSize: "11px",
                        fontFamily: "var(--font-mono)",
                        color: isDark ? "#f2f0ea" : "#141310",
                      }}
                    />
                    <Bar dataKey="solved" radius={[3, 3, 0, 0]}>
                      {weeklyVelocity.map((entry, idx) => (
                        <Cell
                          key={idx}
                          fill={entry.solved >= 5 ? barMint : barDim}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Cell 3: Interactive 4-Tier Hint Stepper (4 cols) */}
          <div className="bento-cell lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <span className="index-label block mb-3">C // HINT PROTOCOL</span>
              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground mb-1.5">
                Zero-spoiler disclosure.
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Click through the exact 4-tier ladder used inside the AI drill
                coach.
              </p>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-1">
                {[1, 2, 3, 4].map((step) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setHintStep(step)}
                    className={`py-1.5 font-mono text-[10px] rounded-[3px] border transition-colors cursor-pointer ${
                      hintStep === step
                        ? "bg-foreground text-background border-foreground font-semibold"
                        : "bg-background text-muted-foreground border-border hover:border-[var(--line-strong)]"
                    }`}
                  >
                    T{step}
                  </button>
                ))}
              </div>

              <div className="p-3 bg-background border border-border rounded-[4px] min-h-[68px] flex flex-col justify-center">
                <span className="font-mono text-[10px] text-mint mb-1">
                  {hintStep === 1 && "TIER 01 // 0% SPOILER — INTUITION"}
                  {hintStep === 2 && "TIER 02 // 25% SPOILER — INVARIANT"}
                  {hintStep === 3 && "TIER 03 // 60% SPOILER — EDGE CASES"}
                  {hintStep === 4 && "TIER 04 // FULL — COMPLEXITY"}
                </span>
                <p className="text-xs text-foreground leading-snug">
                  {hintStep === 1 && "Compare physical boundaries before naming any data structure."}
                  {hintStep === 2 && "Define the strict monotonicity condition preserved across steps."}
                  {hintStep === 3 && "Stress-test duplicates, empty inputs, and boundary sentinels."}
                  {hintStep === 4 && "Verify amortized O(N) time and minimal auxiliary memory."}
                </p>
              </div>
            </div>
          </div>

          {/* Cell 4: Pattern Gap Matrix Bars (5 cols) */}
          <div className="bento-cell lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <span className="index-label block mb-3">D // SKILL MATRIX</span>
              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground mb-1.5">
                Spot weak domains at a glance.
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Six core competitive domains scored against your verified tag
                history.
              </p>
            </div>

            <div className="space-y-2.5 tabular-nums">
              {domainMatrix.map((d) => (
                <div key={d.name} className="grid grid-cols-12 items-center gap-2 font-mono text-[11px]">
                  <span className="col-span-6 text-foreground truncate">
                    {d.name}
                  </span>
                  <div className="col-span-4 h-[5px] bg-surface-2 overflow-hidden">
                    <div
                      className={`h-full ${d.tone}`}
                      style={{ width: `${d.pct}%` }}
                    />
                  </div>
                  <span className="col-span-2 text-right text-muted-foreground">
                    {d.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cell 5: Difficulty Ring Snapshot (3 cols) */}
          <div className="bento-cell md:col-span-2 lg:col-span-3 p-6 sm:p-7 flex flex-col justify-between gap-4">
            <span className="index-label">E // BALANCE</span>

            <div className="flex items-center justify-center my-1">
              <svg viewBox="0 0 100 100" className="w-28 h-28 -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--surface-2)" strokeWidth="9" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="var(--signal-mint)"
                  strokeWidth="9"
                  strokeDasharray="88 251"
                  strokeDashoffset="0"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="var(--signal-amber)"
                  strokeWidth="9"
                  strokeDasharray="128 251"
                  strokeDashoffset="-92"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="var(--signal-rose)"
                  strokeWidth="9"
                  strokeDasharray="24 251"
                  strokeDashoffset="-224"
                />
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-1 text-center font-mono text-[10px] tabular-nums">
              <div>
                <span className="text-mint block font-semibold">35%</span>
                <span className="text-muted-foreground">E</span>
              </div>
              <div>
                <span className="text-amber-signal block font-semibold">53%</span>
                <span className="text-muted-foreground">M</span>
              </div>
              <div>
                <span className="text-rose-signal block font-semibold">12%</span>
                <span className="text-muted-foreground">H</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <a
            href="/features"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground hover:text-mint transition-colors"
          >
            Inspect full capability spec
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
