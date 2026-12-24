"use client";

import { GraduationCap, Trophy, Target } from "lucide-react";

const personas = [
  {
    role: "Campus Placement Prep",
    target: "Software Engineering Interviews",
    icon: GraduationCap,
    quote:
      "Replace scattered profile tabs and outdated spreadsheets with a clear view of which topics you have actually practiced before technical screens.",
    metric: "Unified Matrix",
    badge: "Placements",
  },
  {
    role: "Competitive Programming",
    target: "Codeforces Contest Climbing",
    icon: Trophy,
    quote:
      "Track rating progression and tag volume side-by-side with LeetCode so you can spot contest plateaus and focus upsolving where it counts.",
    metric: "Rating Trends",
    badge: "Contests",
  },
  {
    role: "Daily Consistency",
    target: "Students & Self-Learners",
    icon: Target,
    quote:
      "Cut decision fatigue with goals, streaks, and a progressive hint ladder that keeps you thinking through each problem without spoiling solutions.",
    metric: "4-Tier Hints",
    badge: "Habits",
  },
];

export default function Testimonials() {
  return (
    <section
      id="use-cases"
      className="py-20 md:py-28 border-b border-border/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Use Cases
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-4">
            Built for serious learners.
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Whether you are preparing for campus placements or grinding weekly
            contests, ClipFlow keeps practice measurable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {personas.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.role}
                className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-foreground tracking-tight">
                      {item.role}
                    </h3>
                    <p className="text-xs text-primary font-medium mt-0.5">
                      {item.target}
                    </p>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/70 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Focus</span>
                  <span className="font-mono font-semibold text-foreground">
                    {item.metric}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
