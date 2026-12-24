"use client";

import { Badge } from "@/components/ui/badge";
import { Trophy, Target, Award, Layers } from "lucide-react";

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
}

export default function StatsOverview({ stats }: StatsOverviewProps) {
  const cf = stats.codeforces;
  const lc = stats.leetcode;

  const totalSolved = (cf?.totalSolved || 0) + (lc?.totalSolved || 0);
  const hasStats = Boolean(cf || lc);

  if (!hasStats) {
    return (
      <div className="p-10 surface-card rounded-2xl text-center">
        <div className="w-12 h-12 mx-auto rounded-xl surface-inset flex items-center justify-center mb-4">
          <Target className="w-6 h-6 text-primary" />
        </div>
        <h3 className="font-semibold text-base text-foreground mb-1.5 tracking-tight">
          No platforms connected yet
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
          Enter your public Codeforces or LeetCode handle above to pull solved
          counts, difficulty balance, and rating history.
        </p>
      </div>
    );
  }

  const easyCount = lc?.easySolved || 0;
  const medCount = lc?.mediumSolved || 0;
  const hardCount = lc?.hardSolved || 0;
  const lcTotal = lc?.totalSolved || easyCount + medCount + hardCount || 1;

  const easyPct = Math.min(100, Math.round((easyCount / lcTotal) * 100));
  const medPct = Math.min(100, Math.round((medCount / lcTotal) * 100));
  const hardPct = Math.min(100, Math.round((hardCount / lcTotal) * 100));

  const cfRating = cf?.user?.rating || 0;
  const cfMaxRating = cf?.user?.maxRating || cfRating;
  const cfRank = cf?.user?.rank || "Unrated";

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
        .slice(0, 4)
    : [];

  return (
    <div className="space-y-5">
      {/* Main Overview Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div
          className={`${
            lc ? "md:col-span-7" : "md:col-span-12"
          } p-6 surface-card rounded-2xl flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Total Problems Solved
            </span>
            <Badge variant="blue" className="text-[11px]">
              Unified
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div>
              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="text-5xl font-semibold tracking-tight text-foreground">
                  {totalSolved}
                </span>
                <span className="text-sm text-muted-foreground">solved</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed tabular-nums">
                LeetCode ({lc?.totalSolved || 0}) + Codeforces (
                {cf?.totalSolved || 0})
              </p>
            </div>

            {lc && (
              <div className="flex flex-col items-center justify-center p-4 rounded-xl surface-inset">
                <div className="relative w-28 h-28 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="rgba(16, 185, 129, 0.18)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="28"
                      stroke="rgba(245, 158, 11, 0.18)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="16"
                      stroke="rgba(244, 63, 94, 0.18)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="#10b981"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * easyPct) / 100}
                      className="transition-all duration-700 ease-out"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="28"
                      stroke="#f59e0b"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray="175.9"
                      strokeDashoffset={175.9 - (175.9 * medPct) / 100}
                      className="transition-all duration-700 ease-out"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="16"
                      stroke="#f43f5e"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray="100.5"
                      strokeDashoffset={100.5 - (100.5 * hardPct) / 100}
                      className="transition-all duration-700 ease-out"
                    />
                  </svg>
                  <Trophy className="w-4 h-4 text-amber-500 absolute" />
                </div>

                <div className="flex items-center gap-3 mt-3 text-[11px] font-mono tabular-nums">
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {easyCount}E
                  </span>
                  <span className="text-amber-600 dark:text-amber-400">
                    {medCount}M
                  </span>
                  <span className="text-rose-600 dark:text-rose-400">
                    {hardCount}H
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* LeetCode Rating */}
        {lc && (
          <div className="md:col-span-5 p-6 surface-card rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  LeetCode Rating
                </span>
                {lc.user?.contestRating ? (
                  <Badge variant="gold" className="text-[11px]">
                    Contest
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-[11px]">
                    Global
                  </Badge>
                )}
              </div>

              <div className="text-4xl font-semibold tracking-tight text-foreground tabular-nums mt-2">
                {lc.user?.contestRating
                  ? Math.round(lc.user.contestRating)
                  : `#${lc.user?.ranking?.toLocaleString() || "N/A"}`}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {lc.user?.contestRating
                  ? "Contest ELO Rating"
                  : "Global Problem Ranking"}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-border space-y-2 text-xs tabular-nums">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Global Ranking</span>
                <span className="font-mono font-medium text-foreground">
                  #
                  {lc.user?.contestGlobalRank?.toLocaleString() ||
                    lc.user?.ranking?.toLocaleString() ||
                    "N/A"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Contests Attended</span>
                <span className="font-mono font-medium text-foreground">
                  {lc.user?.contestAttended ?? 0}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Codeforces Standing */}
      {cf?.user && (
        <div className="p-6 surface-card rounded-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl surface-inset flex items-center justify-center">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-foreground text-base tracking-tight">
                    Codeforces Standing
                  </h4>
                  <Badge variant="blue" className="text-[11px] capitalize">
                    {cfRank}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground tabular-nums">
                  Current:{" "}
                  <strong className="text-foreground">{cfRating}</strong> • Max:{" "}
                  <strong className="text-foreground">{cfMaxRating}</strong>
                </p>
              </div>
            </div>

            <span className="text-xs font-mono text-muted-foreground tabular-nums">
              Target:{" "}
              <strong className="text-foreground">
                {nextTierName} ({nextTierRating})
              </strong>
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground tabular-nums">
              <span>Rank Progression</span>
              <span className="font-mono text-primary font-semibold">
                {pointsNeeded > 0
                  ? `${pointsNeeded} pts to ${nextTierName}`
                  : "Milestone reached"}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-secondary overflow-hidden border border-border/60">
              <div
                className="h-full rounded-full bg-primary transition-all duration-700"
                style={{ width: `${cfTierProgress}%` }}
              />
            </div>
          </div>

          {tags.length > 0 && (
            <div className="mt-5 pt-4 border-t border-border flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground mr-1 inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" /> Top Tags:
              </span>
              {tags.map(([tag, count]) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="text-xs capitalize py-0.5 px-2.5"
                >
                  {tag}{" "}
                  <span className="font-mono text-muted-foreground ml-1 tabular-nums">
                    {count}
                  </span>
                </Badge>
              ))}
            </div>
          )}
        </div>
      )}

      {/* LeetCode Difficulty Cards */}
      {lc && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              label: "Easy",
              count: easyCount,
              pct: easyPct,
              badge: "jade" as const,
              text: "text-emerald-600 dark:text-emerald-400",
              bar: "bg-emerald-500",
            },
            {
              label: "Medium",
              count: medCount,
              pct: medPct,
              badge: "gold" as const,
              text: "text-amber-600 dark:text-amber-400",
              bar: "bg-amber-500",
            },
            {
              label: "Hard",
              count: hardCount,
              pct: hardPct,
              badge: "rose" as const,
              text: "text-rose-600 dark:text-rose-400",
              bar: "bg-rose-500",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 surface-card rounded-2xl tabular-nums"
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-medium ${item.text}`}>
                  {item.label}
                </span>
                <Badge variant={item.badge} className="text-[10px] py-0 px-2">
                  {item.pct}%
                </Badge>
              </div>
              <div className="text-2xl font-semibold text-foreground">
                {item.count}
              </div>
              <div className="w-full h-1.5 rounded-full bg-secondary mt-3 overflow-hidden border border-border/50">
                <div
                  className={`h-full rounded-full ${item.bar}`}
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
