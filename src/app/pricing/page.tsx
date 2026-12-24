import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Check, Minus, Info, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — ClipFlow",
  description:
    "ClipFlow is currently free to use. Paid tiers are planned and not yet available.",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    priceInr: "₹0",
    period: "forever",
    description: "Everything currently built into ClipFlow.",
    features: [
      "LeetCode & Codeforces tracking",
      "Unified workspace & skill matrix",
      "Gemini insights with your own API key",
      "Daily analytics & streak history",
      "Goals & progress tracking",
    ],
    notIncluded: [
      "Hosted AI quota",
      "Exportable cohort reports",
      "Team leaderboards",
    ],
    cta: "Open Workspace",
    href: "/dashboard",
    badge: "Current Plan",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "$5",
    priceInr: "₹415",
    period: "/month",
    description: "Planned tier for heavy individual practice.",
    features: [
      "Everything in Free",
      "Managed AI message quota",
      "1-year analytics retention",
      "CSV & PDF progress exports",
      "Priority issue triage",
    ],
    notIncluded: ["Team features"],
    cta: "Preview Roadmap",
    href: "/checkout?plan=pro",
    badge: "Planned",
    highlighted: false,
  },
  {
    name: "Team",
    price: "$15",
    priceInr: "₹1,245",
    period: "/month",
    description: "Planned tier for coding clubs & cohorts.",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Shared goals & streaks",
      "Club leaderboard views",
      "Admin controls",
    ],
    notIncluded: [],
    cta: "Preview Roadmap",
    href: "/checkout?plan=team",
    badge: "Planned",
    highlighted: false,
  },
];

const faqItems = [
  {
    question: "Is anything paid right now?",
    answer:
      "No. Every feature currently built into ClipFlow is free. The Pro and Team columns describe planned tiers if billing is added later.",
  },
  {
    question: "How do AI features work without billing?",
    answer:
      "You bring your own free Gemini API key in Profile. Requests go through your quota, keeping hosting costs zero.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "None yet. No payment gateway is connected, so the checkout route is a non-functional preview.",
  },
  {
    question: "Will core tracking stay free?",
    answer:
      "Yes. Core progress tracking, analytics, and the open-source codebase are intended to remain free.",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Pricing
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-foreground mb-5">
            Simple, transparent pricing.
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            ClipFlow is free to use today. Pro and Team tiers below outline the
            planned roadmap—no payment gateway is connected.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${
                  plan.highlighted
                    ? "border-primary/45 ring-1 ring-primary/15"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h2 className="text-lg font-semibold text-foreground tracking-tight">
                      {plan.name}
                    </h2>
                    <span
                      className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                        plan.highlighted
                          ? "bg-primary/10 text-primary border-primary/25"
                          : "bg-secondary text-muted-foreground border-border"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-4xl font-semibold tracking-tight text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-muted-foreground mt-1 tabular-nums">
                    {plan.priceInr}
                    {plan.period !== "forever" ? "/mo" : ""}
                  </p>
                  <p className="text-sm text-muted-foreground mt-3 mb-6">
                    {plan.description}
                  </p>

                  <ul className="space-y-2.5 pt-5 border-t border-border/70">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-sm text-foreground"
                      >
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                    {plan.notIncluded.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-sm text-muted-foreground/60"
                      >
                        <Minus className="w-4 h-4 text-muted-foreground/40 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <Button
                    className={`w-full h-10 rounded-full text-sm font-medium ${
                      plan.highlighted
                        ? "apple-button-prominent"
                        : "apple-glass-pill"
                    }`}
                    variant={plan.highlighted ? "default" : "outline"}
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

          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Info className="w-4 h-4 text-primary shrink-0" />
            <span>
              Billing is not live. Paid tiers are shown for roadmap clarity only.
            </span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 border-t border-border/60 bg-secondary/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground text-center mb-10">
            Pricing FAQ
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {faqItems.map((item) => (
              <div key={item.question} className="surface-card rounded-2xl p-6">
                <h3 className="font-semibold text-sm text-foreground mb-2">
                  {item.question}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.answer}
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
