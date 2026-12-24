"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { FlaskConical, ArrowUpRight } from "lucide-react";

interface StatsOverviewProps {
  stats: {
    codeforces?: {
      user?: { rating: number; maxRating: number; rank: string };
      totalSolved: number;
      problemsByTag?: Record<string, number>;
    };
    leetcode?: {
      user?: {
        ranking: number;
        contestRating?: number;
        contestGlobalRank?: number;
        contestAttended?: number;
      };
      totalSolved: number;
      easySolved: number;
      mediumSolved: number;
      hardSolved: number;
    };
  };
  isDemo?: boolean;
  onEnableDemo?: () => void;
}

const sampleTrend = [
  { r: "R952", rating: 1318 },
  { r: "R959", rating: 1364 },
  { r: "R965", rating: 1352 },
  { r: "R971", rating: 1418 },
  { r: "R978", rating: 1474 },
  { r: "R985", rating: 1462 },
  { r: "R992", rating: 1544 },
  { r: "R998", rating: 1620 },
];

export default function StatsOverview({
  stats,
  isDemo = false,
  onEnableDemo,
}: StatsOverviewProps) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const cf = stats.codeforces;
  const lc = stats.leetcode;
  const hasStats = Boolean(cf || lc);

  if (!hasStats) {
    return (
      <div className="panel crosshair-corner rounded-md p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
          <div>
            <p className="index-label mb-2">STANDBY // NO LIVE STREAM</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Connect a handle or inspect demo data.
            </h3>
            <p className="text-sm text-muted-foreground mt-1.5 max-w-lg">
              Link Codeforces or LeetCode above to pull real stats—or load a
              synthetic profile to preview rating curves, difficulty rings, and
              the Skill Matrix right now.
            </p>
          </div>
          {onEnableDemo && (
            <Button variant="mint" size="default" onClick={onEnableDemo}>
              <FlaskConical className="w-3.5 h-3.5" />
              Load Demo
            </Button>
          )}
        </div>

        {/* Architectural Onboarding Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              n: "01",
              t: "Link Public Handle",
              d: "Paste your LeetCode or Codeforces username above.",
            },
            {
              n: "02",
              t: "Audit Tag Gaps",
              d: "Switch to Matrix to see weak competitive domains.",
            },
            {
              n: "03",
              t: "Launch Hint Ladder",
              d: "Add a free Gemini key in Profile for guided drills.",
            },
          ].map((s) => (
            <div key={s.n} className="space-y-1.5">
              <span className="font-mono text-xs text-mint font-semibold">
                {s.n}
              </span>
              <h4 className="font-display text-sm font-semibold text-foreground">
                {s.t}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {s.d}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-border flex items-center justify-between font-mono text-[11px] text-muted-foreground">
          <span>Read-only public API sync</span>
          <a
            href="/profile"
            className="inline-flex items-center gap-1 text-foreground hover:text-mint transition-colors"
          >
            Gemini Key Setup
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    );
  }

  const isDark = resolvedTheme !== "light";
  const accentStroke = isDark ? "#34d399" : "#047857";
  const gridStroke = isDark ? "#20242d" : "#d4cdc0";
  const tickFill = isDark ? "#8f96a4" : "#59544b";

  const totalSolved = (cf?.totalSolved || 0) + (lc?.totalSolved || 0);
  const easyCount = lc?.easySolved || 0;
  const medCount = lc?.mediumSolved || 0;
  const hardCount = lc?.hardSolved || 0;
  const lcTotal = lc?.totalSolved || easyCount + medCount + hardCount || 1;
  const easyPct = Math.min(100, Math.round((easyCount / lcTotal) * 100));
  const medPct = Math.min(100, Math.round((medCount / lcTotal) * 100));
  const hardPct = Math.min(100, Math.round((hardCount / lcTotal) * 100));

  const cfRating = cf?.user?.rating || 0;
  const cfMaxRating = cf?.user?.maxRating || cfRating;
  const cfRank = cf?.user?.rank || "unrated";

  let nextTierName = "Pupil";
  let nextTierRating = 1200;
  let tierBase = 0;
  if (cfRating >= 1200 && cfRating < 1400) {
    nextTierName = "Specialist";
    nextTierRating = 1400;
    tierBase = 1200;
  } else if (cfRating >= 1400 && cfRating < 1600) {
    nextTierName = "Expert";
    nextTierRating = 1600;
    tierBase = 1400;
  } else if (cfRating >= 1600 && cfRating < 1900) {
    nextTierName = "Candidate Master";
    nextTierRating = 1900;
    tierBase = 1600;
  }
  const cfTierProgress = Math.min(
    100,
    Math.max(0, Math.round(((cfRating - tierBase) / (nextTierRating - tierBase)) * 100))
  );
  const pointsNeeded = Math.max(0, nextTierRating - cfRating);

  const tags = cf?.problemsByTag
    ? Object.entries(cf.problemsByTag)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
    : [];

  return (
    <div className="space-y-4">
      {/* Hairline KPI Ribbon */}
      <div className="bento-frame rounded-md overflow-hidden grid-cols-2 sm:grid-cols-4 tabular-nums">
        <div className="bento-cell p-4">
          <p className="index-label mb-1.5">Total Solved</p>
          <p className="font-mono text-2xl font-bold text-foreground">
            {totalSolved}
          </p>
          <p className="font-mono text-[10px] text-muted-foreground mt-1">
            LC {lc?.totalSolved || 0} / CF {cf?.totalSolved || 0}
          </p>
        </div>
        <div className="bento-cell p-4">
          <p className="index-label mb-1.5">LC Rating</p>
          <p className="font-mono text-2xl font-bold text-foreground">
            {lc?.user?.contestRating
              ? Math.round(lc.user.contestRating)
              : lc?.user?.ranking
              ? `#${lc.user.ranking.toLocaleString()}`
              : "—"}
          </p>
          <p className="font-mono text-[10px] text-amber-signal mt-1">
            {lc?.user?.contestAttended ?? 0} CONTESTS
          </p>
        </div>
        <div className="bento-cell p-4">
          <p className="index-label mb-1.5">CF Rating</p>
          <p className="font-mono text-2xl font-bold text-mint">
            {cfRating || "—"}
          </p>
          <p className="font-mono text-[10px] text-muted-foreground uppercase mt-1">
            {cfRank}
          </p>
        </div>
        <div className="bento-cell p-4">
          <p className="index-label mb-1.5">Peak CF</p>
          <p className="font-mono text-2xl font-bold text-foreground">
            {cfMaxRating || "—"}
          </p>
          <p className="font-mono text-[10px] text-muted-foreground mt-1">
            {pointsNeeded > 0 && cfRating > 0
              ? `-${pointsNeeded} TO ${nextTierName.toUpperCase()}`
              : "ACTIVE"}
          </p>
        </div>
      </div>

      {/* Main Chart + Difficulty Ring Split */}
      <div className="bento-frame rounded-md overflow-hidden grid-cols-1 md:grid-cols-12">
        <div className="bento-cell md:col-span-7 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="index-label">
              {isDemo ? "Rating Trajectory (Demo)" : "Codeforces Rank Progress"}
            </span>
            <span className="font-mono text-[10px] text-mint">
              {cfTierProgress}% TO {nextTierName.toUpperCase()}
            </span>
          </div>

          {isDemo && mounted ? (
            <div className="h-[176px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={sampleTrend}
                  margin={{ top: 6, right: 6, left: -24, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="dashMintFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={accentStroke} stopOpacity={0.28} />
                      <stop offset="100%" stopColor={accentStroke} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="2 4" stroke={gridStroke} vertical={false} />
                  <XAxis
                    dataKey="r"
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
                    fill="url(#dashMintFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="space-y-4 py-4">
              <div className="h-2.5 bg-surface-2 overflow-hidden border border-border">
                <div
                  className="h-full dot-mint transition-all duration-700"
                  style={{ width: `${cfTierProgress}%` }}
                />
              </div>
              <p className="font-mono text-xs text-muted-foreground">
                {cf?.user
                  ? `${pointsNeeded} rating points remaining to reach ${nextTierName} (${nextTierRating}).`
                  : "Connect Codeforces to track contest rank milestones."}
              </p>
            </div>
          )}
        </div>

        {/* Difficulty Balance */}
        <div className="bento-cell md:col-span-5 p-5 flex flex-col justify-between gap-4">
          <span className="index-label">Difficulty Balance</span>
          {lc ? (
            <>
              <div className="flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-28 h-28 -rotate-90">
                  <circle cx="50" cy="50" r="40" stroke="var(--surface-2)" strokeWidth="9" fill="none" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="var(--signal-mint)"
                    strokeWidth="9"
                    fill="none"
                    strokeDasharray={`${(easyPct / 100) * 251.2} 251.2`}
                    strokeDashoffset="0"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="var(--signal-amber)"
                    strokeWidth="9"
                    fill="none"
                    strokeDasharray={`${(medPct / 100) * 251.2} 251.2`}
                    strokeDashoffset={`-${(easyPct / 100) * 251.2}`}
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="var(--signal-rose)"
                    strokeWidth="9"
                    fill="none"
                    strokeDasharray={`${(hardPct / 100) * 251.2} 251.2`}
                    strokeDashoffset={`-${((easyPct + medPct) / 100) * 251.2}`}
                  />
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center tabular-nums">
                <div className="p-2 bg-background border border-border rounded-[4px]">
                  <span className="text-mint font-bold block">{easyCount}</span>
                  <span className="text-[10px] text-muted-foreground">EASY</span>
                </div>
                <div className="p-2 bg-background border border-border rounded-[4px]">
                  <span className="text-amber-signal font-bold block">{medCount}</span>
                  <span className="text-[10px] text-muted-foreground">MED</span>
                </div>
                <div className="p-2 bg-background border border-border rounded-[4px]">
                  <span className="text-rose-signal font-bold block">{hardCount}</span>
                  <span className="text-[10px] text-muted-foreground">HARD</span>
                </div>
              </div>
            </>
          ) : (
            <p className="font-mono text-xs text-muted-foreground py-8 text-center">
              Link LeetCode to view difficulty split.
            </p>
          )}
        </div>
      </div>

      {/* Top Tags Strip */}
      {tags.length > 0 && (
        <div className="panel rounded-md p-4 flex flex-wrap items-center gap-2">
          <span className="index-label mr-2">TOP TAGS:</span>
          {tags.map(([tag, count]) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-[3px] border border-border bg-surface-2 font-mono text-[11px] text-foreground capitalize tabular-nums"
            >
              {tag} <span className="text-mint font-semibold ml-1">{count}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
