"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Terminal } from "lucide-react";
import CommandCenterMockup from "@/components/CommandCenterMockup";

export default function Hero() {
  return (
    <section className="relative pt-[60px] border-b border-border overflow-hidden">
      {/* Subtle architectural drafting grid masked to upper hero */}
      <div className="absolute inset-0 hero-rule-grid pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Sharp Editorial Statement */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-[2px] dot-mint" aria-hidden="true" />
              <span className="index-label">
                00 // ALGORITHMIC TELEMETRY
              </span>
            </div>

            <h1 className="font-display text-[2.65rem] sm:text-5xl xl:text-[3.65rem] font-bold tracking-[-0.04em] text-foreground leading-[0.98]">
              Stop grinding
              <br />
              in the dark
              <span className="text-mint">.</span>
            </h1>

            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed max-w-md">
              One precision instrument for LeetCode and Codeforces. Expose
              pattern gaps, read real rating momentum, and unlock 4-tier
              zero-spoiler hints only when stuck.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" variant="default" asChild>
                <Link href="/dashboard">
                  Open Workspace
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#diagnostic-demo">
                  <Terminal className="w-3.5 h-3.5 text-mint" />
                  Run Diagnostic
                </a>
              </Button>
            </div>

            {/* Compact Hairline Spec Ledger */}
            <div className="pt-6 border-t border-border grid grid-cols-3 gap-4 tabular-nums">
              <div>
                <p className="font-mono text-lg font-bold text-foreground">
                  LC+CF
                </p>
                <p className="index-label mt-1">Live Sync</p>
              </div>
              <div className="border-l border-border pl-4">
                <p className="font-mono text-lg font-bold text-foreground">
                  4-Tier
                </p>
                <p className="index-label mt-1">Hint Ladder</p>
              </div>
              <div className="border-l border-border pl-4">
                <p className="font-mono text-lg font-bold text-mint">
                  $0
                </p>
                <p className="index-label mt-1">Open Source</p>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Telemetry Frame */}
          <div className="lg:col-span-7">
            <CommandCenterMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
