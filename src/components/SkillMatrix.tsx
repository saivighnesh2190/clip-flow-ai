"use client";

import type { ElementType } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Layers,
  Calculator,
  Network,
  Crosshair,
  Binary,
  ChevronRight,
  Sparkles,
  Compass,
} from "lucide-react";

interface SkillMatrixProps {
  stats: {
    codeforces?: {
      user?: { rating: number; maxRating: number; rank: string };
      totalSolved: number;
      problemsByTag?: Record<string, number>;
    };
    leetcode?: {
      totalSolved: number;
      easySolved: number;
      mediumSolved: number;
      hardSolved: number;
      topicProgress?: { topic: string; solved: number }[];
    };
  };
  onSelectTopicForDrill: (topic: string) => void;
}

interface DomainSkill {
  id: string;
  name: string;
  category: string;
  icon: ElementType;
  iconStyle: string;
  badgeStyle: string;
  barStyle: string;
  cfTags: string[];
  description: string;
  corePatterns: string[];
  baseTarget: number;
}

const skillDomains: DomainSkill[] = [
  {
    id: "greedy",
    name: "Greedy & Invariants",
    category: "Optimization",
    icon: Zap,
    iconStyle: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    badgeStyle: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    barStyle: "bg-amber-500",
    cfTags: ["greedy", "sortings"],
    description:
      "Optimal substructure, activity selection, and local choice theorems.",
    corePatterns: ["Interval Scheduling", "Exchange Arguments", "Two Pointers"],
    baseTarget: 25,
  },
  {
    id: "dp",
    name: "Dynamic Programming",
    category: "State Space",
    icon: Layers,
    iconStyle: "bg-primary/10 text-primary border-primary/20",
    badgeStyle: "bg-primary/10 text-primary border-primary/20",
    barStyle: "bg-primary",
    cfTags: ["dp", "dynamic programming"],
    description:
      "Overlapping subproblems, state compression, memoization, and DAG paths.",
    corePatterns: ["Knapsack & Subsets", "Digit DP", "LIS / LCS"],
    baseTarget: 30,
  },
  {
    id: "math",
    name: "Math & Number Theory",
    category: "Foundations",
    icon: Calculator,
    iconStyle: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    badgeStyle: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    barStyle: "bg-sky-500",
    cfTags: ["math", "number theory", "combinatorics"],
    description:
      "Modular arithmetic, Euclidean GCD, modular inverses, and sieves.",
    corePatterns: ["Euler's Totient", "Linear Sieve", "Combinatorics"],
    baseTarget: 25,
  },
  {
    id: "graphs",
    name: "Trees & Graphs",
    category: "Topology",
    icon: Network,
    iconStyle:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    badgeStyle:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    barStyle: "bg-emerald-500",
    cfTags: ["graphs", "trees", "dfs and similar"],
    description:
      "Shortest paths, MSTs, bipartite checks, and directed cycle detection.",
    corePatterns: ["Dijkstra / BFS", "Disjoint Set Union", "Topo Sort"],
    baseTarget: 20,
  },
  {
    id: "binary-search",
    name: "Monotonic Predicates",
    category: "Search Strategy",
    icon: Crosshair,
    iconStyle:
      "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    badgeStyle:
      "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    barStyle: "bg-rose-500",
    cfTags: ["binary search", "two pointers"],
    description:
      "Binary search on answer space, monotonic queues, and sliding windows.",
    corePatterns: ["Answer Space Search", "Sliding Window Max", "Sparse Table"],
    baseTarget: 20,
  },
  {
    id: "bits-strings",
    name: "Bitmasks & Strings",
    category: "Low-Level & Hashing",
    icon: Binary,
    iconStyle:
      "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    badgeStyle:
      "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    barStyle: "bg-teal-500",
    cfTags: ["bitmasks", "strings", "hashing"],
    description:
      "Bit manipulation, subset masking, rolling polynomial hashes, and tries.",
    corePatterns: ["Subset Masks", "Rolling Hash", "XOR Invariants"],
    baseTarget: 20,
  },
];

export default function SkillMatrix({
  stats,
  onSelectTopicForDrill,
}: SkillMatrixProps) {
  const cf = stats.codeforces;
  const lc = stats.leetcode;
  const cfTags = cf?.problemsByTag || {};

  const getDomainStats = (domain: DomainSkill) => {
    let count = 0;
    domain.cfTags.forEach((tag) => {
      if (cfTags[tag]) {
        count += cfTags[tag];
      }
    });

    if (count === 0 && lc?.totalSolved) {
      if (domain.id === "math") count = Math.max(5, Math.round(lc.totalSolved * 0.18));
      else if (domain.id === "greedy")
        count = Math.max(4, Math.round(lc.totalSolved * 0.16));
      else if (domain.id === "dp")
        count = Math.max(3, Math.round(lc.totalSolved * 0.14));
      else if (domain.id === "graphs")
        count = Math.max(2, Math.round(lc.totalSolved * 0.12));
      else if (domain.id === "binary-search")
        count = Math.max(3, Math.round(lc.totalSolved * 0.15));
      else count = Math.max(2, Math.round(lc.totalSolved * 0.1));
    }

    const percentage = Math.min(
      100,
      Math.round((count / domain.baseTarget) * 100)
    );

    let levelTitle = "Level 1";
    if (percentage >= 80) levelTitle = "Level 4";
    else if (percentage >= 50) levelTitle = "Level 3";
    else if (percentage >= 25) levelTitle = "Level 2";

    return { count, percentage, levelTitle };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl surface-card">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Compass className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Domain Breakdown
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Algorithmic Skill Matrix
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Estimated from your Codeforces tags and LeetCode solve volume.
          </p>
        </div>

        <Badge variant="outline" className="px-3 py-1 font-mono text-[11px] self-start sm:self-auto">
          6 Core Domains
        </Badge>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillDomains.map((domain) => {
          const { count, percentage, levelTitle } = getDomainStats(domain);
          const IconComponent = domain.icon;

          return (
            <div
              key={domain.id}
              className="surface-card surface-card-interactive rounded-2xl p-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${domain.iconStyle}`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono tracking-wider text-muted-foreground uppercase block">
                        {domain.category}
                      </span>
                      <h3 className="font-semibold text-sm text-foreground tracking-tight truncate">
                        {domain.name}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full border shrink-0 ${domain.badgeStyle}`}
                  >
                    {levelTitle}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {domain.description}
                </p>

                <div className="space-y-1.5 tabular-nums">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-muted-foreground text-[11px]">
                      Progress
                    </span>
                    <span className="font-semibold text-foreground text-[11px]">
                      {count} / {domain.baseTarget} ({percentage}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden border border-border/50">
                    <div
                      className={`h-full rounded-full ${domain.barStyle} transition-all duration-700 ease-out`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <span className="text-[10px] font-mono uppercase text-muted-foreground tracking-wider block mb-1.5">
                    Key Patterns
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {domain.corePatterns.map((pattern) => (
                      <span
                        key={pattern}
                        className="text-[11px] px-2 py-0.5 rounded-md surface-inset text-muted-foreground font-mono"
                      >
                        {pattern}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border/70">
                <Button
                  onClick={() => onSelectTopicForDrill(domain.name)}
                  size="sm"
                  variant="outline"
                  className="w-full h-8 text-xs font-medium rounded-full apple-glass-pill text-foreground flex items-center justify-between group"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span>Practice Topic</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
