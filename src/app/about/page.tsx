import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Lock, Globe, Code2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About — ClipFlow",
  description:
    "Learn about the open-source student project built to make DSA practice measurable.",
};

const stats = [
  { number: "2 Live", label: "Platforms Integrated" },
  { number: "Next.js 16", label: "Framework" },
  { number: "Gemini", label: "AI Model" },
  { number: "Open Source", label: "License" },
];

const values = [
  {
    title: "Student-First",
    description:
      "Every decision starts with how to make deliberate practice clearer and less stressful.",
    icon: Target,
  },
  {
    title: "Privacy by Default",
    description:
      "Public handles only—no passwords collected, and Gemini keys are stored encrypted.",
    icon: Lock,
  },
  {
    title: "Free Core Access",
    description:
      "Tracking, skill breakdowns, and analytics stay free without paywalls on essentials.",
    icon: Globe,
  },
  {
    title: "Open Source",
    description:
      "The full codebase is public on GitHub. Read it, fork it, or suggest improvements.",
    icon: Code2,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground">
      <Navbar />

      <section className="pt-28 pb-14 md:pt-36 md:pb-20 border-b border-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            About
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-foreground mb-5">
            Making DSA practice measurable.
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            ClipFlow is an independent, open-source project built to replace
            messy spreadsheets with clear multi-platform analytics and guided
            practice.
          </p>
        </div>
      </section>

      <section className="py-12 bg-secondary/25 border-b border-border/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                  {stat.number}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-border/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-6 text-center">
            The Story
          </h2>
          <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
            <p>
              ClipFlow started as a personal itch. Preparing for campus
              placements meant solving problems on LeetCode and competing on
              Codeforces, while progress lived in two separate profile tabs and
              a stale spreadsheet.
            </p>
            <p>
              The harder question was never how many total problems were solved,
              but what to practice next—which algorithmic patterns were genuinely
              weak versus just feeling unfamiliar.
            </p>
            <p>
              So ClipFlow brings public profile telemetry into one workspace,
              tracks rating and streak trends over time, and pairs Gemini with a
              progressive hint ladder so practice stays thoughtful.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary/25 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-10 text-center">
            Core Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="surface-card rounded-2xl p-6 text-center"
                >
                  <div className="w-10 h-10 mx-auto rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-8">
            Built By
          </h2>
          <div className="surface-card rounded-2xl p-7">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-mono font-semibold text-lg">
              SV
            </div>
            <h3 className="font-semibold text-base text-foreground">
              N Sai Vighnesh
            </h3>
            <p className="text-xs text-primary font-medium mt-0.5 mb-3">
              Creator &amp; Developer
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Computer Science student at KL University. Built ClipFlow end to
              end with Next.js, Supabase, and the Gemini API.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
