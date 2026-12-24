"use client";

const tracks = [
  {
    idx: "01",
    role: "Campus Placement Prep",
    summary:
      "Replace scattered profile tabs and outdated spreadsheets with a single verified view of your Easy/Medium/Hard balance and weak topics before technical screens.",
    tag: "INTERVIEWS",
    focus: "Topic Coverage",
  },
  {
    idx: "02",
    role: "Competitive Rating Climb",
    summary:
      "Inspect Codeforces contest trajectory alongside solved tag distributions so you know whether DP, Greedy, or Graphs are actually holding back your rating.",
    tag: "CONTESTS",
    focus: "Rating Curve",
  },
  {
    idx: "03",
    role: "Daily Deliberate Practice",
    summary:
      "Set daily or weekly targets, maintain visible streaks, and consult the 4-tier progressive hint ladder instead of spoiling hard problems too early.",
    tag: "HABITS",
    focus: "4-Tier Hints",
  },
];

export default function Testimonials() {
  return (
    <section
      id="use-cases"
      className="py-20 md:py-24 border-b border-border bg-surface-1/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="index-label mb-3">04 // BUILT FOR</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-foreground">
            Three ways builders use ClipFlow.
          </h2>
        </div>

        {/* Editorial Horizontal Ledger Rows */}
        <div className="border-t border-border divide-y divide-border">
          {tracks.map((t) => (
            <div
              key={t.idx}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center group"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-xs text-mint tabular-nums shrink-0">
                  {t.idx}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                  {t.role}
                </h3>
              </div>

              <p className="md:col-span-6 text-sm text-muted-foreground leading-relaxed">
                {t.summary}
              </p>

              <div className="md:col-span-2 flex md:flex-col md:items-end gap-2">
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-[3px] border border-border bg-surface-1 text-foreground">
                  {t.tag}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {t.focus}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
