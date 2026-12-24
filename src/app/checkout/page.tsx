"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";
import Link from "next/link";
import { Check, Rocket, ShieldCheck, CreditCard, Loader2 } from "lucide-react";

const plans = {
  pro: {
    name: "Pro",
    price: "₹415",
    priceUsd: "$5",
    features: [
      "Managed AI message quota",
      "1-year analytics retention",
      "CSV & PDF exports",
      "Priority issue triage",
    ],
  },
  team: {
    name: "Team",
    price: "₹1,245",
    priceUsd: "$15",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Shared goals & streaks",
      "Club leaderboard views",
    ],
  },
};

function CheckoutContent() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") as "pro" | "team";
  const selectedPlan = plans[plan] || plans.pro;

  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-md surface-elevated rounded-2xl p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[11px] font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Preview Only — Billing Disabled
          </span>
          <Link
            href="/"
            className="flex items-center justify-center gap-2.5 mb-1.5"
          >
            <BrandMark size="md" />
            <span className="text-xl font-semibold tracking-tight text-foreground">
              ClipFlow
            </span>
          </Link>
          <p className="text-xs text-muted-foreground">Planned tier preview</p>
        </div>

        {/* Selected Plan */}
        <div className="surface-inset rounded-xl p-4 mb-5 tabular-nums">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-foreground">
              {selectedPlan.name} Plan
            </span>
            <span className="text-sm font-semibold text-foreground font-mono">
              {selectedPlan.price}/mo
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {selectedPlan.priceUsd} USD • Billed monthly (roadmap only)
          </p>
        </div>

        {/* Features */}
        <ul className="space-y-2 mb-6">
          {selectedPlan.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-xs text-foreground"
            >
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Notice */}
        <div className="rounded-xl p-5 text-center mb-6 bg-primary/[0.06] border border-primary/20">
          <Rocket className="w-6 h-6 text-primary mx-auto mb-2" />
          <h2 className="text-sm font-semibold text-foreground mb-1">
            Payments Not Yet Live
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            No payment gateway is connected. All implemented ClipFlow features
            are currently free in your workspace.
          </p>
        </div>

        {/* Disabled Preview Form */}
        <div className="space-y-3 opacity-50 pointer-events-none select-none">
          <div>
            <label className="block text-xs text-muted-foreground mb-1">
              Card Number
            </label>
            <input
              type="text"
              placeholder="4242 4242 4242 4242"
              disabled
              className="w-full h-10 px-3.5 rounded-xl surface-input text-xs font-mono"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">
                Expiry
              </label>
              <input
                type="text"
                placeholder="MM/YY"
                disabled
                className="w-full h-10 px-3.5 rounded-xl surface-input text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">
                CVV
              </label>
              <input
                type="text"
                placeholder="123"
                disabled
                className="w-full h-10 px-3.5 rounded-xl surface-input text-xs font-mono"
              />
            </div>
          </div>
          <Button disabled className="w-full h-10 rounded-full text-xs">
            Pay {selectedPlan.price} (Disabled)
          </Button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full apple-glass-pill text-xs"
            asChild
          >
            <Link href="/pricing">← Back to Pricing</Link>
          </Button>
          <Button
            size="sm"
            className="rounded-full apple-button-prominent text-xs"
            asChild
          >
            <Link href="/dashboard">Open Free Workspace</Link>
          </Button>
        </div>

        <div className="mt-6 pt-5 border-t border-border flex items-center justify-center gap-5 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            No charges made
          </span>
          <span className="inline-flex items-center gap-1">
            <CreditCard className="w-3.5 h-3.5" />
            Demo form only
          </span>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen apple-canvas-ambient flex items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-primary" />
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
