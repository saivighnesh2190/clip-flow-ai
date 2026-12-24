"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, ShieldCheck, Code2, Sparkles, Activity } from "lucide-react";
import CommandCenterMockup from "@/components/CommandCenterMockup";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 sm:pt-28 md:pb-24 overflow-hidden border-b border-border/60">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Headline */}
        <div className="text-center max-w-3xl mx-auto mb-7">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] text-foreground leading-[1.06] mb-5">
            Master DSA without the blind spots.
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Unified analytics across LeetCode and Codeforces. Spot pattern gaps
            early, track contest ratings over time, and drill with progressive
            zero-spoiler hints.
          </p>
        </div>

        {/* Call to Action Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <Button
            size="lg"
            className="w-full sm:w-auto h-11 px-6 text-sm font-medium apple-button-prominent rounded-full"
            asChild
          >
            <Link href="/dashboard" className="flex items-center justify-center gap-2">
              Open Workspace Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto h-11 px-6 text-sm font-medium apple-glass-pill rounded-full"
            asChild
          >
            <a
              href="#diagnostic-demo"
              className="flex items-center justify-center gap-2"
            >
              <Play className="w-3.5 h-3.5 text-primary" />
              Try Live Diagnostic
            </a>
          </Button>
        </div>

        {/* Restrained Trust Line */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground mb-12">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            Public handles only — no passwords
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-primary" />
            LeetCode &amp; Codeforces sync
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Gemini pattern analysis
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-muted-foreground" />
            Free &amp; open source
          </span>
        </div>

        {/* Interactive Product Preview */}
        <CommandCenterMockup />
      </div>
    </section>
  );
}
