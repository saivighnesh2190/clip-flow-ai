"use client";

const steps = [
  {
    step: "01",
    title: "Connect Public Handles",
    description:
      "Enter your public LeetCode and Codeforces usernames. ClipFlow queries public endpoints to pull solve counts, tags, and rating history without passwords.",
    codeSnippet: "sync --leetcode=handle --codeforces=handle",
    badge: "Read-Only",
  },
  {
    step: "02",
    title: "Audit Pattern Coverage",
    description:
      "Inspect your solved breakdown across six core domains to pinpoint topics lagging behind and compare Easy, Medium, and Hard balance.",
    codeSnippet: "matrix.audit() -> gap: monotonic-stack (31%)",
    badge: "Skill Matrix",
  },
  {
    step: "03",
    title: "Drill with Progressive Hints",
    description:
      "Generate a 4-tier hint ladder for any problem or topic. Unlock intuition, invariant, edge cases, and pseudocode only when you need them.",
    codeSnippet: "drill.next() -> LC 84 [target: 25m, O(N)]",
    badge: "Zero Spoiler",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 border-b border-border/60 bg-secondary/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            Workflow
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-4">
            Three steps to focused prep.
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Stop picking random problems. Follow a repeatable loop built around
            your real solve history.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((item) => (
            <div
              key={item.step}
              className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-semibold text-primary tabular-nums">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="p-3.5 rounded-xl surface-inset font-mono text-[11px] text-muted-foreground overflow-x-auto">
                <code className="text-foreground/90 whitespace-nowrap">
                  <span className="text-primary mr-1.5">$</span>
                  {item.codeSnippet}
                </code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
