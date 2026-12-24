"use client";

import {
  Terminal,
  Cpu,
  TrendingUp,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 border-b border-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-4">
            Engineered for deliberate practice.
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Replace stale spreadsheets with live multi-platform tracking,
            automated gap analysis, and guided hints.
          </p>
        </div>

        {/* Clean Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Card 1 */}
          <div className="lg:col-span-2 surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight mb-2">
                Unified Multi-Platform Sync
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mb-6">
                Connect your public handles from LeetCode and Codeforces.
                ClipFlow pulls solve counts, difficulty distributions, and
                contest standings into one workspace without asking for
                passwords.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-border/70 text-xs">
              <div className="p-3.5 rounded-xl surface-inset">
                <span className="text-muted-foreground block text-[11px] mb-0.5">
                  LeetCode
                </span>
                <span className="text-foreground font-semibold font-mono">
                  GraphQL API
                </span>
              </div>
              <div className="p-3.5 rounded-xl surface-inset">
                <span className="text-muted-foreground block text-[11px] mb-0.5">
                  Codeforces
                </span>
                <span className="text-foreground font-semibold font-mono">
                  Official REST API
                </span>
              </div>
              <div className="p-3.5 rounded-xl surface-inset">
                <span className="text-muted-foreground block text-[11px] mb-0.5">
                  CodeChef
                </span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold font-mono">
                  In Development
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight mb-2">
                Pattern Gap Diagnostics
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Gemini evaluates your solved tag distribution to flag weak
                domains like Monotonic Stacks, DP transitions, or graph cycles.
              </p>
            </div>

            <div className="p-3.5 rounded-xl surface-inset text-xs">
              <div className="flex items-center justify-between mb-2 tabular-nums">
                <span className="text-muted-foreground">Skill Tree Depth</span>
                <span className="text-primary font-mono font-semibold">
                  6 Core Domains
                </span>
              </div>
              <div className="w-full bg-background h-1.5 rounded-full overflow-hidden border border-border/50">
                <div className="bg-primary h-full rounded-full w-[78%]" />
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-5">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight mb-2">
                Contest Rating Trajectory
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Track rating changes across Codeforces rounds and LeetCode
                contests, plus daily consistency streaks in Analytics.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-border/70 flex items-center gap-2 text-xs font-mono tabular-nums">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                +142 rating delta
              </span>
              <span className="text-border">•</span>
              <span className="text-muted-foreground">Sample trend</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-5">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight mb-2">
                Progressive Hint Ladder
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Stuck on a hard problem? Unlock hints step by step: intuition
                first, invariant second, edge cases third, pseudocode last.
              </p>
            </div>

            <div className="mt-6 space-y-1.5 font-mono text-[11px]">
              <div className="px-3 py-1.5 rounded-lg surface-inset text-muted-foreground flex items-center justify-between">
                <span>T1 • Core Intuition</span>
                <span className="text-emerald-600 dark:text-emerald-400">0%</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg surface-inset text-muted-foreground flex items-center justify-between">
                <span>T2 • Invariant</span>
                <span className="text-primary">25%</span>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="lg:col-span-2 surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight mb-2">
                Domain Readiness Breakdown
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mb-6">
                Benchmark your topic distribution across the high-frequency
                patterns behind technical screens so your next practice hour
                targets the weakest link.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-border/70 text-xs tabular-nums">
              {[
                { label: "Greedy", value: "88%", color: "text-emerald-600 dark:text-emerald-400" },
                { label: "Graphs & DSU", value: "82%", color: "text-emerald-600 dark:text-emerald-400" },
                { label: "Dynamic Prog.", value: "68%", color: "text-amber-600 dark:text-amber-400" },
                { label: "Monotonic Stack", value: "31%", color: "text-rose-600 dark:text-rose-400" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-xl surface-inset text-center"
                >
                  <span className="text-muted-foreground block text-[11px] mb-0.5">
                    {item.label}
                  </span>
                  <span className={`font-mono font-semibold ${item.color}`}>
                    {item.value}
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
