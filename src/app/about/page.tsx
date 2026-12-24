import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Lock, Globe, Code2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About — ClipFlow",
  description:
    "Independent open-source project built to make DSA practice measurable.",
};

const stats = [
  { v: "2 LIVE", l: "Platforms Synced" },
  { v: "NEXT 16", l: "Framework" },
  { v: "GEMINI", l: "AI Engine (BYOK)" },
  { v: "MIT", l: "License" },
];

const values = [
  { title: "Student-First", desc: "Built to clarify deliberate practice without noise.", icon: Target },
  { title: "Public Handles Only", desc: "No passwords collected; Gemini keys stored encrypted.", icon: Lock },
  { title: "Free Core", desc: "Syncing, matrix, and analytics remain free.", icon: Globe },
  { title: "Open Source", desc: "Full codebase on GitHub—read, fork, or contribute.", icon: Code2 },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen terminal-canvas text-foreground">
      <Navbar />

      <section className="pt-[108px] pb-14 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="index-label mb-3">ABOUT // ORIGIN</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.03] mb-4">
              Making DSA practice measurable<span className="text-mint">.</span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              An independent student project replacing stale spreadsheets with
              real telemetry and guided problem solving.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface-1">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
          {stats.map((s) => (
            <div key={s.l} className="p-6">
              <p className="font-mono text-xl font-bold text-foreground">{s.v}</p>
              <p className="index-label mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="index-label mb-2">01 // STORY</p>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Built out of personal friction.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl">
            <p>
              Preparing for campus placements meant juggling LeetCode and
              Codeforces tabs alongside spreadsheets that went stale every week.
            </p>
            <p>
              The real question was never total solve count—it was knowing which
              patterns were actually weak and what to drill next without
              spoiling solutions immediately.
            </p>
            <p>
              ClipFlow unifies public profile stats, surfaces domain gaps, and
              pairs Gemini with a gated 4-tier hint ladder.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bento-frame rounded-md overflow-hidden grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bento-cell p-6 space-y-3">
                  <Icon className="w-4 h-4 text-mint" />
                  <h3 className="font-display font-semibold text-base text-foreground">
                    {v.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="panel rounded-md p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-[5px] border border-border bg-surface-2 flex items-center justify-center font-mono font-bold text-mint">
                SV
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  N Sai Vighnesh
                </h3>
                <p className="font-mono text-[11px] text-muted-foreground">
                  CREATOR // CS AT KL UNIVERSITY
                </p>
              </div>
            </div>
            <a
              href="https://github.com/saivighnesh2190"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-mint hover:underline"
            >
              github.com/saivighnesh2190 →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
