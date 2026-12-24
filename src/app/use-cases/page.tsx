import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  GraduationCap,
  Trophy,
  Briefcase,
  Compass,
  Users,
  School,
  Check,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Use Cases — ClipFlow",
  description:
    "How students, competitive programmers, and self-learners use ClipFlow to track DSA progress.",
};

const useCases = [
  {
    title: "Students",
    subtitle: "Preparing for Placements",
    description:
      "Replace two profile tabs and a spreadsheet with one workspace tracking LeetCode and Codeforces progress.",
    features: [
      "Difficulty balance across platforms",
      "AI suggestions for lagging topics",
      "Six-domain skill breakdown",
      "Daily & weekly goals",
    ],
    icon: GraduationCap,
    status: "Available",
  },
  {
    title: "Competitive Programmers",
    subtitle: "Tracking Contest Form",
    description:
      "Follow Codeforces rating progression and tag volume side-by-side over time instead of checking profiles after every round.",
    features: [
      "Contest standing & max rating",
      "Rating trend charts",
      "Top solved tags summary",
      "4-tier upsolving hints",
    ],
    icon: Trophy,
    status: "Available",
  },
  {
    title: "Working Professionals",
    subtitle: "Prep Around a Job",
    description:
      "Make limited evening practice count by focusing directly on your weakest algorithmic pattern.",
    features: [
      "Time-boxed daily goals",
      "Gap-targeted suggestions",
      "Multi-range analytics",
      "Zero password setup",
    ],
    icon: Briefcase,
    status: "Available",
  },
  {
    title: "Self-Learners",
    subtitle: "Mastering DSA Solo",
    description:
      "Without a mentor, turn your own solve history into clear feedback on what topics need attention next.",
    features: [
      "Zero-spoiler coach console",
      "Weak-domain visibility",
      "Streak tracking",
      "Open-source transparency",
    ],
    icon: Compass,
    status: "Available",
  },
  {
    title: "College Coding Clubs",
    subtitle: "Building a Community",
    description:
      "Shared leaderboards and club progress views are on the roadmap. The current build is single-user only.",
    features: [
      "Club leaderboards",
      "Member progress views",
      "Custom challenges",
    ],
    icon: Users,
    status: "Planned",
  },
  {
    title: "Coding Bootcamps",
    subtitle: "Cohort Tracking",
    description:
      "Cohort dashboards and instructor summaries are roadmap ideas and not shipped today.",
    features: [
      "Cohort-wide dashboards",
      "Student analytics",
      "Automated progress reports",
    ],
    icon: School,
    status: "Planned",
  },
];

export default function UseCasesPage() {
  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground">
      <Navbar />

      <section className="pt-28 pb-14 md:pt-36 md:pb-20 border-b border-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Use Cases
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-foreground mb-5">
            Built for every kind of coder.
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            How ClipFlow fits different practice goals. Items marked Planned are
            roadmap ideas not available yet.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {useCases.map((useCase) => {
              const Icon = useCase.icon;
              const isAvailable = useCase.status === "Available";
              return (
                <div
                  key={useCase.title}
                  className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                          isAvailable
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                            : "bg-secondary text-muted-foreground border-border"
                        }`}
                      >
                        {useCase.status}
                      </span>
                    </div>

                    <h2 className="text-base font-semibold text-foreground tracking-tight">
                      {useCase.title}
                    </h2>
                    <p className="text-xs text-primary font-medium mt-0.5 mb-3">
                      {useCase.subtitle}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {useCase.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-border/70">
                    {useCase.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs text-foreground"
                      >
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isAvailable
                              ? "text-emerald-500"
                              : "text-muted-foreground/50"
                          }`}
                        />
                        <span
                          className={
                            isAvailable ? "" : "text-muted-foreground"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
            Ready to try it?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-7">
            Connect your public LeetCode and Codeforces handles right away.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              size="lg"
              className="rounded-full apple-button-prominent px-6 h-11 text-sm font-medium"
              asChild
            >
              <Link href="/dashboard" className="inline-flex items-center gap-2">
                Open Workspace
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full apple-glass-pill px-6 h-11 text-sm font-medium"
              asChild
            >
              <Link href="/features">Explore Features</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
