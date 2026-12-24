import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Link2,
  Zap,
  BarChart3,
  Brain,
  Target,
  Map,
  Clock,
  TrendingUp,
  Flame,
  Users,
  BookOpen,
  Share2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features — ClipFlow",
  description:
    "Explore multi-platform tracking, diagnostics, analytics, and roadmap features inside ClipFlow.",
};

const groups = [
  {
    idx: "01",
    name: "Progress Tracking",
    items: [
      { title: "Multi-Platform Sync", desc: "Connect public LeetCode and Codeforces handles in one ledger.", icon: Link2 },
      { title: "On-Demand Refresh", desc: "Pull fresh solve counts, ratings, and tags anytime.", icon: Zap },
      { title: "Historical Snapshots", desc: "Daily records build longitudinal activity charts.", icon: BarChart3 },
    ],
  },
  {
    idx: "02",
    name: "AI Guidance",
    items: [
      { title: "Topic Recommendations", desc: "Focused suggestions grounded in your real solve history.", icon: Brain },
      { title: "Weakness Diagnostics", desc: "Flag lagging patterns before technical screens.", icon: Target },
      { title: "4-Tier Hint Ladder", desc: "Intuition, invariant, edge cases, then complexity.", icon: Map },
    ],
  },
  {
    idx: "03",
    name: "Analytics & Habits",
    items: [
      { title: "Time-Range Views", desc: "Switch between 30-day, 90-day, and 1-year windows.", icon: Clock },
      { title: "Skill Matrix", desc: "Track six core competitive programming domains.", icon: TrendingUp },
      { title: "Streaks & Goals", desc: "Daily, weekly, and rating targets stay visible.", icon: Flame },
    ],
  },
  {
    idx: "04",
    name: "Planned Roadmap",
    items: [
      { title: "Club Leaderboards", desc: "Weekly comparison tables for college coding clubs.", icon: Users },
      { title: "Study Groups", desc: "Shared interview tracks for accountability groups.", icon: BookOpen },
      { title: "Shareable Summaries", desc: "Exportable snapshots for resumes and portfolios.", icon: Share2 },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen terminal-canvas text-foreground">
      <Navbar />

      <section className="pt-[108px] pb-14 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="index-label mb-3">CAPABILITIES // FULL SPEC</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.03] mb-4">
              Every tool for deliberate DSA prep<span className="text-mint">.</span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Built for students and competitive programmers who want clean
              telemetry over cluttered dashboards.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {groups.map((g) => (
          <section key={g.name}>
            <div className="flex items-baseline gap-3 mb-5">
              <span className="font-mono text-xs text-mint">{g.idx}</span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                {g.name}
              </h2>
            </div>

            <div className="bento-frame rounded-md overflow-hidden grid-cols-1 md:grid-cols-3">
              {g.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="bento-cell p-6 space-y-3">
                    <div className="w-9 h-9 rounded-[4px] border border-border bg-surface-2 flex items-center justify-center text-mint">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-semibold text-base text-foreground tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <Footer />
    </main>
  );
}
