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
    "Explore the multi-platform tracking, diagnostics, analytics, and roadmap features inside ClipFlow.",
};

const featureGroups = [
  {
    category: "Progress Tracking",
    items: [
      {
        title: "Multi-Platform Sync",
        description:
          "Connect LeetCode and Codeforces using public handles to view stats in one place.",
        icon: Link2,
      },
      {
        title: "On-Demand Refresh",
        description:
          "Pull fresh solved counts, difficulty breakdowns, and contest ratings anytime.",
        icon: Zap,
      },
      {
        title: "Historical Snapshots",
        description:
          "Daily progress snapshots build long-term activity charts automatically.",
        icon: BarChart3,
      },
    ],
  },
  {
    category: "AI Guidance",
    items: [
      {
        title: "Topic Recommendations",
        description:
          "Receive focused practice suggestions grounded in your actual solved history.",
        icon: Brain,
      },
      {
        title: "Weakness Diagnostics",
        description:
          "Spot lagging algorithmic patterns before technical screening rounds.",
        icon: Target,
      },
      {
        title: "4-Tier Hint Ladder",
        description:
          "Unlock intuition, invariant, edge cases, and pseudocode without instant spoilers.",
        icon: Map,
      },
    ],
  },
  {
    category: "Analytics & Habits",
    items: [
      {
        title: "Time-Range Views",
        description:
          "Inspect 30-day, 90-day, and 1-year trends across both competitive platforms.",
        icon: Clock,
      },
      {
        title: "Domain Skill Matrix",
        description:
          "Measure progress across six core domains from Greedy to Trees & Graphs.",
        icon: TrendingUp,
      },
      {
        title: "Streaks & Goals",
        description:
          "Set daily, weekly, or rating targets and keep your practice habit visible.",
        icon: Flame,
      },
    ],
  },
  {
    category: "Roadmap",
    items: [
      {
        title: "Club Leaderboards",
        description:
          "Planned: compare weekly progress with peers inside university coding clubs.",
        icon: Users,
      },
      {
        title: "Study Groups",
        description:
          "Planned: shared interview prep tracks for small accountability circles.",
        icon: BookOpen,
      },
      {
        title: "Shareable Summaries",
        description:
          "Planned: exportable progress snapshots for portfolios and resumes.",
        icon: Share2,
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground">
      <Navbar />

      <section className="pt-28 pb-14 md:pt-36 md:pb-20 border-b border-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Features
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-foreground mb-5">
            Everything you need to master DSA.
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Purpose-built tracking, domain diagnostics, and guided practice for
            students and competitive programmers.
          </p>
        </div>
      </section>

      {featureGroups.map((section, idx) => (
        <section
          key={section.category}
          className={`py-16 md:py-20 border-b border-border/60 ${
            idx % 2 === 1 ? "bg-secondary/25" : ""
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-8">
              {section.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="surface-card surface-card-interactive rounded-2xl p-6"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-2 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <Footer />
    </main>
  );
}
