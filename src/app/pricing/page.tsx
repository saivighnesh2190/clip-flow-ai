import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Check, Minus, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — ClipFlow",
  description:
    "ClipFlow is free to use today. Paid tiers describe planned roadmap options only.",
};

const plans = [
  {
    code: "T01",
    name: "Free",
    price: "$0",
    priceInr: "₹0",
    period: "FOREVER",
    badge: "ACTIVE",
    active: true,
    description: "Every feature shipped in ClipFlow today.",
    features: [
      "LeetCode & Codeforces live sync",
      "Unified Console & 6-domain Skill Matrix",
      "Gemini diagnostics (bring your own key)",
      "Goals, streaks & daily snapshots",
    ],
    excluded: ["Managed AI quota", "Club leaderboards", "CSV/PDF exports"],
    cta: "Open Workspace",
    href: "/dashboard",
  },
  {
    code: "T02",
    name: "Pro",
    price: "$5",
    priceInr: "₹415/mo",
    period: "PLANNED / MO",
    badge: "ROADMAP",
    active: false,
    description: "Planned tier for heavy individual prep.",
    features: [
      "Everything in Free",
      "Managed AI message quota",
      "1-year analytics retention",
      "CSV & PDF exports",
    ],
    excluded: ["Team controls"],
    cta: "Preview Tier",
    href: "/checkout?plan=pro",
  },
  {
    code: "T03",
    name: "Team",
    price: "$15",
    priceInr: "₹1,245/mo",
    period: "PLANNED / MO",
    badge: "ROADMAP",
    active: false,
    description: "Planned tier for coding clubs & cohorts.",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Shared goals & streaks",
      "Club leaderboard views",
    ],
    excluded: [],
    cta: "Preview Tier",
    href: "/checkout?plan=team",
  },
];

const faqs = [
  {
    q: "Is anything paid right now?",
    a: "No. Everything built today is free and MIT-licensed. Pro and Team are roadmap descriptions only.",
  },
  {
    q: "How does AI work without billing?",
    a: "Add your free Gemini API key inside Profile. Usage draws from your personal Google AI quota.",
  },
  {
    q: "Can I be charged on checkout?",
    a: "No payment gateway is connected. The checkout route is a disabled preview.",
  },
  {
    q: "Will core tracking stay free?",
    a: "Yes. Core syncing, Skill Matrix, and analytics are designed to remain free.",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen terminal-canvas text-foreground">
      <Navbar />

      <section className="pt-[108px] pb-14 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="index-label mb-3">PRICING // TRANSPARENT SPEC</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-foreground leading-[1.03] mb-4">
              Free today.
              <br />
              No card required<span className="text-mint">.</span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Every shipped feature is free and open source. Pro and Team outline
              potential future tiers—no billing is integrated.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bento-frame rounded-lg overflow-hidden grid-cols-1 md:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                className="bento-cell p-7 flex flex-col justify-between gap-8"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 font-mono text-[10px]">
                    <span className="text-muted-foreground">
                      {p.code} {"//"} {p.name.toUpperCase()}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-[3px] font-semibold ${
                        p.active
                          ? "bg-mint-soft text-mint"
                          : "border border-border text-muted-foreground"
                      }`}
                    >
                      {p.badge}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="font-display text-5xl font-bold tracking-tight text-foreground">
                      {p.price}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {p.period}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-muted-foreground mt-1 tabular-nums">
                    {p.priceInr}
                  </p>
                  <p className="text-sm text-muted-foreground mt-3 mb-6">
                    {p.description}
                  </p>

                  <ul className="space-y-2.5 pt-5 border-t border-border text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-foreground">
                        <Check className="w-4 h-4 text-mint shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                    {p.excluded.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-muted-foreground/60"
                      >
                        <Minus className="w-4 h-4 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={p.active ? "mint" : "outline"}
                  size="lg"
                  className="w-full"
                  asChild
                >
                  <Link href={p.href}>
                    {p.cta}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="index-label mb-3">NOTES // BILLING FAQ</p>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-border divide-y md:divide-y-0 divide-border">
            {faqs.map((item, i) => (
              <div
                key={item.q}
                className={`py-6 ${i % 2 === 1 ? "md:pl-8 md:border-l border-border" : "md:pr-8"} ${
                  i >= 2 ? "md:border-t border-border" : ""
                }`}
              >
                <h2 className="font-display font-semibold text-base text-foreground mb-2">
                  {item.q}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
