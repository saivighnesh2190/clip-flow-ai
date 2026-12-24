"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Lock, Unlock, Terminal, Lightbulb } from "lucide-react";

const ratingSeries = [
  { round: "R952", rating: 1318 },
  { round: "R958", rating: 1364 },
  { round: "R962", rating: 1349 },
  { round: "R969", rating: 1412 },
  { round: "R974", rating: 1468 },
  { round: "R981", rating: 1451 },
  { round: "R986", rating: 1524 },
  { round: "R993", rating: 1582 },
  { round: "R998", rating: 1620 },
];

const topicGaps = [
  { label: "Graphs / DSU", pct: 86, tone: "dot-mint", value: "94/110" },
  { label: "Dynamic Prog", pct: 68, tone: "bg-foreground", value: "82/120" },
  { label: "Binary Search", pct: 62, tone: "dot-amber", value: "37/60" },
  { label: "Monotonic Stack", pct: 31, tone: "dot-rose", value: "14/45", gap: true },
];

const miniHeatmap = [
  [1, 2, 0, 3, 2, 4, 3],
  [2, 1, 3, 2, 4, 2, 1],
  [0, 3, 2, 4, 3, 3, 4],
  [2, 2, 4, 1, 3, 2, 3],
  [3, 4, 2, 3, 4, 4, 2],
  [1, 3, 3, 4, 2, 3, 4],
  [2, 1, 2, 3, 4, 2, 3],
  [3, 4, 3, 2, 3, 4, 4],
  [1, 2, 4, 3, 2, 1, 3],
  [2, 3, 3, 4, 4, 3, 4],
  [0, 2, 3, 2, 3, 4, 2],
  [3, 4, 4, 3, 4, 3, 4],
];

const submissionLog = [
  { id: "LC-739", title: "Daily Temperatures", tag: "STACK", verdict: "AC", ms: "14ms", ok: true },
  { id: "CF-1985D", title: "Manhattan Circle", tag: "MATH", verdict: "AC", ms: "46ms", ok: true },
  { id: "LC-239", title: "Sliding Window Max", tag: "DEQUE", verdict: "TLE", ms: "—", ok: false },
  { id: "CF-1974C", title: "Beautiful Triple Pairs", tag: "HASH", verdict: "AC", ms: "62ms", ok: true },
];

export default function CommandCenterMockup() {
  const [tab, setTab] = useState<"telemetry" | "hints" | "log">("telemetry");
  const [unlockedTiers, setUnlockedTiers] = useState<number>(1);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isDark = resolvedTheme !== "light";
  const accentStroke = isDark ? "#34d399" : "#047857";
  const gridStroke = isDark ? "#20242d" : "#d4cdc0";
  const tickFill = isDark ? "#8f96a4" : "#59544b";

  const hints = [
    {
      t: "T1",
      name: "Intuition",
      spoiler: "0%",
      body: "Each bar expands left and right until blocked by a strictly shorter bar.",
    },
    {
      t: "T2",
      name: "Invariant",
      spoiler: "25%",
      body: "Keep stack indices sorted by increasing height; popping locks the right bound.",
    },
    {
      t: "T3",
      name: "Trap",
      spoiler: "60%",
      body: "Append a sentinel height of 0 so residual bars flush at the end in one pass.",
    },
    {
      t: "T4",
      name: "Complexity",
      spoiler: "FULL",
      body: "O(N) time amortized — each index pushes once and pops once. O(N) stack space.",
    },
  ];

  return (
    <div className="panel crosshair-corner rounded-lg overflow-hidden">
      {/* Terminal Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-border bg-surface-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <Terminal className="w-3.5 h-3.5 text-mint" />
          <span className="text-foreground font-medium">clipflow</span>
          <span className="opacity-50">/</span>
          <span>sample-telemetry</span>
        </div>

        {/* Sharp Segmented Switcher */}
        <div
          className="inline-flex border border-border rounded-[4px] overflow-hidden bg-background"
          role="tablist"
          aria-label="Preview modes"
        >
          {(
            [
              { id: "telemetry", label: "TELEMETRY" },
              { id: "hints", label: "HINTS" },
              { id: "log", label: "LOG" },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`px-2.5 py-1 font-mono text-[10px] tracking-wider transition-colors cursor-pointer ${
                  active
                    ? "bg-foreground text-background font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] text-mint">
          <span className="w-1.5 h-1.5 rounded-full dot-mint" />
          SAMPLE FEED
        </span>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5">
        {tab === "telemetry" && (
          <div className="space-y-4 animate-fade-in">
            {/* Top Metric Trio */}
            <div className="grid grid-cols-3 border border-border rounded-[6px] divide-x divide-border bg-surface-2/60 tabular-nums">
              <div className="p-3">
                <p className="index-label mb-1.5">Solved</p>
                <p className="font-mono text-xl sm:text-2xl font-bold text-foreground">
                  407
                </p>
                <p className="font-mono text-[10px] text-mint mt-0.5">+18 wk</p>
              </div>
              <div className="p-3">
                <p className="index-label mb-1.5">CF Rating</p>
                <p className="font-mono text-xl sm:text-2xl font-bold text-foreground">
                  1,620
                </p>
                <p className="font-mono text-[10px] text-mint mt-0.5">
                  +302 delta
                </p>
              </div>
              <div className="p-3">
                <p className="index-label mb-1.5">Gap Alert</p>
                <p className="font-mono text-xl sm:text-2xl font-bold text-rose-signal">
                  31%
                </p>
                <p className="font-mono text-[10px] text-muted-foreground mt-0.5 truncate">
                  Mono Stack
                </p>
              </div>
            </div>

            {/* Real Recharts Area Curve */}
            <div className="border border-border rounded-[6px] p-3.5 bg-background/40">
              <div className="flex items-center justify-between mb-2">
                <span className="index-label">Rating Trajectory (9 Rounds)</span>
                <span className="font-mono text-[10px] text-mint">
                  PEAK 1,620 • EXPERT
                </span>
              </div>
              <div className="h-[148px] w-full">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={ratingSeries}
                      margin={{ top: 6, right: 6, left: -24, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="mintAreaFill"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor={accentStroke}
                            stopOpacity={0.28}
                          />
                          <stop
                            offset="100%"
                            stopColor={accentStroke}
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="2 4"
                        stroke={gridStroke}
                        vertical={false}
                      />
                      <XAxis
                        dataKey="round"
                        tick={{ fontSize: 10, fill: tickFill, fontFamily: "var(--font-mono)" }}
                        axisLine={{ stroke: gridStroke }}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[1250, 1680]}
                        tick={{ fontSize: 10, fill: tickFill, fontFamily: "var(--font-mono)" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: isDark ? "#0e1015" : "#fbfaf6",
                          border: `1px solid ${isDark ? "#323846" : "#b4ab9a"}`,
                          borderRadius: "4px",
                          fontSize: "11px",
                          fontFamily: "var(--font-mono)",
                          color: isDark ? "#f2f0ea" : "#141310",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="rating"
                        stroke={accentStroke}
                        strokeWidth={2}
                        fill="url(#mintAreaFill)"
                        activeDot={{ r: 4, fill: accentStroke, strokeWidth: 0 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Bottom Split: Domain Bars + Mini Heatmap */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="border border-border rounded-[6px] p-3 space-y-2 bg-background/40">
                <span className="index-label block">Pattern Coverage</span>
                {topicGaps.map((t) => (
                  <div key={t.label} className="space-y-1 tabular-nums">
                    <div className="flex justify-between font-mono text-[10px]">
                      <span
                        className={
                          t.gap ? "text-rose-signal font-semibold" : "text-muted-foreground"
                        }
                      >
                        {t.label}
                      </span>
                      <span className="text-foreground">{t.value}</span>
                    </div>
                    <div className="h-[4px] bg-surface-2 overflow-hidden">
                      <div
                        className={`h-full ${t.tone}`}
                        style={{ width: `${t.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-border rounded-[6px] p-3 flex flex-col justify-between bg-background/40">
                <div className="flex items-center justify-between mb-2">
                  <span className="index-label">12-Wk Cadence</span>
                  <span className="font-mono text-[10px] text-amber-signal">
                    48d streak
                  </span>
                </div>
                <div className="grid grid-flow-col grid-rows-7 gap-1 justify-between">
                  {miniHeatmap.map((col, ci) =>
                    col.map((v, ri) => {
                      const cls =
                        v === 0
                          ? "bg-surface-2"
                          : v === 1
                          ? "bg-[var(--signal-mint)]/25"
                          : v === 2
                          ? "bg-[var(--signal-mint)]/50"
                          : v === 3
                          ? "bg-[var(--signal-mint)]/75"
                          : "bg-[var(--signal-mint)]";
                      return (
                        <div
                          key={`${ci}-${ri}`}
                          className={`w-2.5 h-2.5 rounded-[2px] ${cls}`}
                        />
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "hints" && (
          <div className="space-y-3 animate-fade-in">
            <div className="flex items-center justify-between pb-2.5 border-b border-border">
              <div>
                <p className="font-mono text-xs font-semibold text-foreground">
                  LC-84 // Largest Rectangle in Histogram
                </p>
                <p className="font-mono text-[10px] text-muted-foreground mt-0.5">
                  Click any locked tier to reveal progressively
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-[4px] bg-rose-soft text-rose-signal font-mono text-[10px] font-semibold">
                HARD
              </span>
            </div>

            <div className="space-y-2">
              {hints.map((h, i) => {
                const open = i < unlockedTiers;
                return (
                  <button
                    key={h.t}
                    type="button"
                    onClick={() => setUnlockedTiers(Math.max(unlockedTiers, i + 1))}
                    className={`w-full text-left p-3 rounded-[6px] border transition-colors cursor-pointer ${
                      open
                        ? "border-[var(--signal-mint)]/40 bg-surface-2"
                        : "border-border bg-background/50 hover:border-[var(--line-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="flex items-center gap-2 font-semibold text-foreground">
                        <span className={open ? "text-mint" : "text-muted-foreground"}>
                          {h.t}
                        </span>
                        <span>{h.name}</span>
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        {open ? (
                          <Unlock className="w-3 h-3 text-mint" />
                        ) : (
                          <Lock className="w-3 h-3" />
                        )}
                        {h.spoiler}
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed ${
                        open
                          ? "text-foreground/90"
                          : "text-muted-foreground/60 font-mono"
                      }`}
                    >
                      {open ? h.body : "[ click to unlock tier ]"}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Lightbulb className="w-3 h-3 text-amber-signal" />
                {unlockedTiers}/4 unlocked
              </span>
              {unlockedTiers > 1 && (
                <button
                  type="button"
                  onClick={() => setUnlockedTiers(1)}
                  className="text-mint hover:underline cursor-pointer"
                >
                  reset ladder
                </button>
              )}
            </div>
          </div>
        )}

        {tab === "log" && (
          <div className="space-y-3 animate-fade-in">
            <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground pb-2 border-b border-border">
              <span>RECENT SUBMISSIONS // SAMPLE</span>
              <span className="text-mint">75% AC RATE</span>
            </div>

            <div className="divide-y divide-border border border-border rounded-[6px] overflow-hidden bg-background/40">
              {submissionLog.map((row) => (
                <div
                  key={row.id}
                  className="px-3.5 py-3 flex items-center justify-between gap-3 font-mono text-xs"
                >
                  <div className="min-w-0 flex items-center gap-3">
                    <span className="text-muted-foreground shrink-0 text-[11px]">
                      {row.id}
                    </span>
                    <span className="text-foreground font-sans font-medium truncate">
                      {row.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0 text-[10px]">
                    <span className="hidden sm:inline px-1.5 py-0.5 border border-border rounded-[3px] text-muted-foreground">
                      {row.tag}
                    </span>
                    <span className="text-muted-foreground w-9 text-right tabular-nums">
                      {row.ms}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded-[3px] font-semibold w-9 text-center ${
                        row.ok
                          ? "bg-mint-soft text-mint"
                          : "bg-amber-soft text-amber-signal"
                      }`}
                    >
                      {row.verdict}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="font-mono text-[10px] text-muted-foreground">
              &gt; Connect your public handles in Workspace for live sync.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
