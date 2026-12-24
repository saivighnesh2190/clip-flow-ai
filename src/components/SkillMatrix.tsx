"use client";

import type { ElementType } from "react";
import {
  Zap,
  Layers,
  Calculator,
  Network,
  Crosshair,
  Binary,
  ArrowUpRight,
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
  code: string;
  name: string;
  category: string;
  icon: ElementType;
  cfTags: string[];
  description: string;
  corePatterns: string[];
  baseTarget: number;
}

const skillDomains: DomainSkill[] = [
  {
    id: "greedy",
    code: "D01",
    name: "Greedy & Invariants",
    category: "OPTIMIZATION",
    icon: Zap,
    cfTags: ["greedy", "sortings"],
    description: "Optimal substructure, activity selection, and exchange proofs.",
    corePatterns: ["Interval Scheduling", "Exchange Arguments", "Two Pointers"],
    baseTarget: 25,
  },
  {
    id: "dp",
    code: "D02",
    name: "Dynamic Programming",
    category: "STATE SPACE",
    icon: Layers,
    cfTags: ["dp", "dynamic programming"],
    description: "Overlapping subproblems, state compression, and DAG transitions.",
    corePatterns: ["Knapsack", "Digit DP", "LIS / LCS"],
    baseTarget: 30,
  },
  {
    id: "math",
    code: "D03",
    name: "Math & Number Theory",
    category: "FOUNDATIONS",
    icon: Calculator,
    cfTags: ["math", "number theory", "combinatorics"],
    description: "Modular arithmetic, Euclidean GCD, inverses, and linear sieves.",
    corePatterns: ["Euler's Totient", "Linear Sieve", "Combinatorics"],
    baseTarget: 25,
  },
  {
    id: "graphs",
    code: "D04",
    name: "Trees & Graphs",
    category: "TOPOLOGY",
    icon: Network,
    cfTags: ["graphs", "trees", "dfs and similar"],
    description: "Shortest paths, MSTs, bipartite checks, and cycle detection.",
    corePatterns: ["Dijkstra / BFS", "DSU", "Topo Sort"],
    baseTarget: 20,
  },
  {
    id: "binary-search",
    code: "D05",
    name: "Monotonic Predicates",
    category: "SEARCH",
    icon: Crosshair,
    cfTags: ["binary search", "two pointers"],
    description: "Binary search on answers, monotonic queues, and sliding windows.",
    corePatterns: ["Answer Space", "Window Max", "Sparse Table"],
    baseTarget: 20,
  },
  {
    id: "bits-strings",
    code: "D06",
    name: "Bitmasks & Strings",
    category: "ALGEBRA",
    icon: Binary,
    cfTags: ["bitmasks", "strings", "hashing"],
    description: "Subset masks, polynomial rolling hashes, and XOR invariants.",
    corePatterns: ["Subset Masks", "Rolling Hash", "XOR"],
    baseTarget: 20,
  },
];

export default function SkillMatrix({
  stats,
  onSelectTopicForDrill,
}: SkillMatrixProps) {
  const cfTags = stats.codeforces?.problemsByTag || {};
  const lc = stats.leetcode;

  const getDomainStats = (domain: DomainSkill) => {
    let count = 0;
    domain.cfTags.forEach((tag) => {
      if (cfTags[tag]) count += cfTags[tag];
    });

    if (count === 0 && lc?.totalSolved) {
      if (domain.id === "math") count = Math.max(5, Math.round(lc.totalSolved * 0.18));
      else if (domain.id === "greedy") count = Math.max(4, Math.round(lc.totalSolved * 0.16));
      else if (domain.id === "dp") count = Math.max(3, Math.round(lc.totalSolved * 0.14));
      else if (domain.id === "graphs") count = Math.max(2, Math.round(lc.totalSolved * 0.12));
      else if (domain.id === "binary-search") count = Math.max(3, Math.round(lc.totalSolved * 0.15));
      else count = Math.max(2, Math.round(lc.totalSolved * 0.1));
    }

    const percentage = Math.min(100, Math.round((count / domain.baseTarget) * 100));
    const level =
      percentage >= 80 ? "LVL 4" : percentage >= 50 ? "LVL 3" : percentage >= 25 ? "LVL 2" : "LVL 1";
    const barTone =
      percentage >= 70 ? "dot-mint" : percentage >= 40 ? "dot-amber" : "dot-rose";
    const textTone =
      percentage >= 70
        ? "text-mint"
        : percentage >= 40
        ? "text-amber-signal"
        : "text-rose-signal";

    return { count, percentage, level, barTone, textTone };
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="index-label block mb-1.5">DOMAIN COMPETENCY</span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Algorithmic Skill Matrix
          </h2>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">
          6 CORE DOMAINS // TAG-DERIVED
        </span>
      </div>

      {/* Joined 1px Hairline Bento Matrix */}
      <div className="bento-frame rounded-md overflow-hidden grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {skillDomains.map((domain) => {
          const { count, percentage, level, barTone, textTone } =
            getDomainStats(domain);
          const IconComponent = domain.icon;

          return (
            <div
              key={domain.id}
              className="bento-cell p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-[4px] border border-border bg-surface-2 flex items-center justify-center text-foreground shrink-0">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-muted-foreground block">
                        {domain.code} {"//"} {domain.category}
                      </span>
                      <h3 className="font-display font-semibold text-sm text-foreground tracking-tight truncate">
                        {domain.name}
                      </h3>
                    </div>
                  </div>
                  <span className={`font-mono text-[10px] font-semibold shrink-0 ${textTone}`}>
                    {level}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {domain.description}
                </p>

                <div className="space-y-1.5 tabular-nums">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-muted-foreground">Coverage</span>
                    <span className="text-foreground font-semibold">
                      {count}/{domain.baseTarget} ({percentage}%)
                    </span>
                  </div>
                  <div className="h-[5px] bg-surface-2 overflow-hidden">
                    <div
                      className={`h-full ${barTone} transition-all duration-700`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {domain.corePatterns.map((p) => (
                    <span
                      key={p}
                      className="font-mono text-[10px] px-2 py-0.5 rounded-[3px] border border-border bg-background text-muted-foreground"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectTopicForDrill(domain.name)}
                className="pt-3.5 border-t border-border flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-foreground hover:text-mint transition-colors cursor-pointer"
              >
                <span>Drill Topic</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
