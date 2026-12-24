"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, Minus, ArrowUpRight } from "lucide-react";

const matrixData = [
  { feature: "Multi-Platform Sync (LC + CF)", clipflow: true, sheets: false, premium: false, ai: false },
  { feature: "Public Handles Only (Zero Passwords)", clipflow: true, sheets: true, premium: true, ai: true },
  { feature: "Automated Pattern Gap Matrix", clipflow: true, sheets: false, premium: false, ai: "Manual" },
  { feature: "4-Tier Zero-Spoiler Hint Ladder", clipflow: true, sheets: false, premium: false, ai: "Leaky" },
  { feature: "Contest Rating Curve & Velocity", clipflow: true, sheets: "Manual", premium: false, ai: false },
  { feature: "Free & Open Source Core", clipflow: true, sheets: true, premium: false, ai: "Capped" },
];

function Mark({ val }: { val: boolean | string }) {
  if (typeof val === "boolean") {
    return val ? (
      <Check className="w-4 h-4 text-mint" aria-label="Yes" />
    ) : (
      <Minus className="w-4 h-4 text-muted-foreground/35" aria-label="No" />
    );
  }
  return <span className="font-mono text-[11px] text-muted-foreground">{val}</span>;
}

export default function Comparison() {
  return (
    <section id="comparison" className="py-20 md:py-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <p className="index-label mb-3">05 // BENCHMARK &amp; PRICING</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-foreground">
            Compare against your current setup.
          </h2>
        </div>

        {/* Architectural Spec Table */}
        <div className="border border-border rounded-lg overflow-hidden bg-surface-1">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-border bg-surface-2 font-mono text-[10px] uppercase tracking-wider">
                  <th className="px-5 py-3.5 text-muted-foreground font-medium">
                    Capability
                  </th>
                  <th className="px-5 py-3.5 text-mint font-semibold bg-mint-soft/50">
                    ClipFlow
                  </th>
                  <th className="px-5 py-3.5 text-muted-foreground font-medium">
                    Spreadsheets
                  </th>
                  <th className="px-5 py-3.5 text-muted-foreground font-medium">
                    LC Premium
                  </th>
                  <th className="px-5 py-3.5 text-muted-foreground font-medium">
                    Generic AI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {matrixData.map((row) => (
                  <tr key={row.feature} className="hover:bg-surface-2/40 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-foreground">
                      {row.feature}
                    </td>
                    <td className="px-5 py-3.5 bg-mint-soft/25">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-mint">
                        <Check className="w-3.5 h-3.5" />
                        NATIVE
                      </span>
                    </td>
                    <td className="px-5 py-3.5"><Mark val={row.sheets} /></td>
                    <td className="px-5 py-3.5"><Mark val={row.premium} /></td>
                    <td className="px-5 py-3.5"><Mark val={row.ai} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hairline Joined 2-Column Pricing Ledger */}
        <div className="bento-frame rounded-lg overflow-hidden grid-cols-1 md:grid-cols-2">
          <div className="bento-cell p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                  Community Core
                </span>
                <span className="px-2 py-0.5 rounded-[3px] bg-mint-soft text-mint font-mono text-[10px] font-semibold">
                  AVAILABLE
                </span>
              </div>
              <div className="flex items-baseline gap-2 tabular-nums mb-3">
                <span className="font-display text-5xl font-bold tracking-tight text-foreground">
                  $0
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  / FOREVER FREE
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Every feature shipped today—sync, skill matrix, rating charts,
                goals, and Gemini drills via your own API key.
              </p>
              <ul className="space-y-2.5 pt-5 border-t border-border text-sm text-foreground">
                {[
                  "LeetCode & Codeforces live sync",
                  "6-domain Skill Matrix & difficulty rings",
                  "4-tier progressive hint ladder",
                  "Goals, streaks & daily snapshots",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-mint shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button size="lg" variant="mint" className="w-full" asChild>
              <Link href="/dashboard">
                Open Workspace
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="bento-cell p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                  Pro &amp; Clubs
                </span>
                <span className="px-2 py-0.5 rounded-[3px] border border-border text-muted-foreground font-mono text-[10px]">
                  ROADMAP
                </span>
              </div>
              <div className="flex items-baseline gap-2 tabular-nums mb-3">
                <span className="font-display text-5xl font-bold tracking-tight text-foreground">
                  $5
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  / PLANNED MO
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Future options for coding clubs and cohorts. Billing is not
                connected—nothing can be charged.
              </p>
              <ul className="space-y-2.5 pt-5 border-t border-border text-sm text-muted-foreground">
                {[
                  "Everything in Community Core",
                  "Managed AI quota options",
                  "Club leaderboards & shared goals",
                  "1-year exports & cohort views",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Minus className="w-4 h-4 opacity-50 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button size="lg" variant="outline" className="w-full" asChild>
              <Link href="/pricing">
                View Full Pricing Spec
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
