"use client";

const steps = [
  {
    num: "01",
    tag: "INGEST",
    title: "Link public handles",
    description:
      "Enter your LeetCode and Codeforces usernames. ClipFlow queries public endpoints with zero passwords or tokens.",
    cmd: "clipflow sync --lc <handle> --cf <handle>",
  },
  {
    num: "02",
    tag: "AUDIT",
    title: "Locate weak domains",
    description:
      "Normalized tags map directly onto six competitive programming domains so blind spots surface immediately.",
    cmd: "audit.matrix() -> monotonic-stack: 31%",
  },
  {
    num: "03",
    tag: "DRILL",
    title: "Unlock hints cleanly",
    description:
      "Step through intuition, invariant, edge cases, and complexity without dumping complete solutions early.",
    cmd: "hint.unlock(LC-84, tier=1) // 0% spoiler",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="index-label mb-3">03 // WORKFLOW</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-foreground">
              Three commands. Zero guesswork.
            </h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            INGEST → AUDIT → DRILL
          </span>
        </div>

        {/* Hairline Horizontal Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-border divide-y md:divide-y-0 md:divide-x divide-border">
          {steps.map((s) => (
            <div
              key={s.num}
              className="py-8 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-3xl font-bold text-foreground tracking-tight tabular-nums">
                    {s.num}
                  </span>
                  <span className="px-2 py-0.5 rounded-[3px] border border-border text-mint text-[10px] tracking-wider">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground tracking-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.description}
                </p>
              </div>

              <div className="px-3.5 py-2.5 bg-surface-1 border border-border rounded-[4px] font-mono text-[11px] overflow-x-auto">
                <span className="text-mint mr-2">$</span>
                <code className="text-foreground whitespace-nowrap">
                  {s.cmd}
                </code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
