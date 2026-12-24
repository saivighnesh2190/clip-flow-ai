"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, Minus, ArrowRight } from "lucide-react";

const matrixData = [
  {
    feature: "Multi-Platform Sync (LeetCode + Codeforces)",
    clipflow: true,
    sheets: false,
    premium: false,
    genericAi: false,
  },
  {
    feature: "Public Handles Only (No Passwords)",
    clipflow: true,
    sheets: true,
    premium: true,
    genericAi: true,
  },
  {
    feature: "Automated Pattern Gap Diagnostics",
    clipflow: true,
    sheets: false,
    premium: false,
    genericAi: "Manual",
  },
  {
    feature: "4-Tier Zero-Spoiler Hint Ladder",
    clipflow: true,
    sheets: false,
    premium: false,
    genericAi: "Unreliable",
  },
  {
    feature: "Contest Rating & Trend Charts",
    clipflow: true,
    sheets: "Manual",
    premium: false,
    genericAi: false,
  },
  {
    feature: "Free & Open Source Core",
    clipflow: true,
    sheets: true,
    premium: false,
    genericAi: "Limited",
  },
];

const plans = [
  {
    name: "Community Core",
    price: "$0",
    period: "forever free",
    description:
      "Full platform sync, skill matrix, analytics, and progressive hints for individual learners.",
    features: [
      "LeetCode & Codeforces live sync",
      "Unified solved matrix & difficulty rings",
      "Skill tree & domain gap view",
      "Gemini insights with your own API key",
      "Goals, streaks & analytics history",
      "Open-source on GitHub",
    ],
    cta: "Open Workspace Free",
    href: "/dashboard",
    popular: true,
  },
  {
    name: "Pro & Teams",
    price: "$5",
    period: "planned / mo",
    description:
      "Future roadmap tier for clubs, cohorts, and expanded reporting. Billing is not live yet.",
    features: [
      "Everything in Community Core",
      "Managed AI quota options",
      "1-year analytics & exports",
      "Shared club leaderboards",
      "Cohort progress views",
      "Priority issue support",
    ],
    cta: "View Full Roadmap",
    href: "/pricing",
    popular: false,
  },
];

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="w-4 h-4 text-emerald-500" aria-label="Included" />
    ) : (
      <Minus className="w-4 h-4 text-muted-foreground/40" aria-label="Not included" />
    );
  }
  return <span className="text-xs text-muted-foreground">{value}</span>;
}

export default function Comparison() {
  return (
    <section
      id="comparison"
      className="py-20 md:py-28 border-b border-border/60 bg-secondary/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Comparison &amp; Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-4">
            Built differently from spreadsheets.
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Compare manual tracking, paid subscriptions, and generic chat tools
            against a dedicated DSA workspace.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="surface-card rounded-2xl overflow-hidden mb-14">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-border bg-secondary/50 text-xs font-mono uppercase tracking-wider">
                  <th className="px-5 py-4 text-muted-foreground font-medium">
                    Capability
                  </th>
                  <th className="px-5 py-4 text-primary font-semibold bg-primary/[0.06]">
                    ClipFlow
                  </th>
                  <th className="px-5 py-4 text-muted-foreground font-medium">
                    Spreadsheets
                  </th>
                  <th className="px-5 py-4 text-muted-foreground font-medium">
                    LC Premium
                  </th>
                  <th className="px-5 py-4 text-muted-foreground font-medium">
                    Generic AI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 text-sm">
                {matrixData.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-secondary/35 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-medium text-foreground">
                      {row.feature}
                    </td>
                    <td className="px-5 py-3.5 bg-primary/[0.04]">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <Check className="w-4 h-4" />
                        Native
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <CellValue value={row.sheets} />
                    </td>
                    <td className="px-5 py-3.5">
                      <CellValue value={row.premium} />
                    </td>
                    <td className="px-5 py-3.5">
                      <CellValue value={row.genericAi} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pricing Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`surface-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between ${
                plan.popular ? "border-primary/40 ring-1 ring-primary/15" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-lg font-semibold text-foreground tracking-tight">
                    {plan.name}
                  </h3>
                  <span
                    className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                      plan.popular
                        ? "bg-primary/10 text-primary border-primary/25"
                        : "bg-secondary text-muted-foreground border-border"
                    }`}
                  >
                    {plan.popular ? "Available Now" : "Roadmap"}
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mb-3 tabular-nums">
                  <span className="text-4xl font-semibold tracking-tight text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {plan.period}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {plan.description}
                </p>

                <ul className="space-y-2.5 pt-5 border-t border-border/70">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-sm text-foreground"
                    >
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Button
                  variant={plan.popular ? "default" : "outline"}
                  className={`w-full h-10 text-sm font-medium rounded-full ${
                    plan.popular ? "apple-button-prominent" : "apple-glass-pill"
                  }`}
                  asChild
                >
                  <Link
                    href={plan.href}
                    className="flex items-center justify-center gap-2"
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
