"use client";

const items = [
  { idx: "01", name: "LeetCode", detail: "GraphQL API", status: "LIVE", live: true },
  { idx: "02", name: "Codeforces", detail: "Official REST API", status: "LIVE", live: true },
  { idx: "03", name: "CodeChef", detail: "Rankings Parser", status: "IN DEV", live: false },
  { idx: "04", name: "Gemini AI", detail: "Bring Your Own Key", status: "READY", ready: true },
];

export default function SocialProof() {
  return (
    <section
      aria-label="Supported integrations"
      className="border-b border-border bg-surface-1"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border">
        {items.map((item) => (
          <div
            key={item.name}
            className="px-5 sm:px-6 py-5 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground mb-1">
                <span>{item.idx}</span>
                <span className="opacity-40">/</span>
                <span className="truncate uppercase">{item.detail}</span>
              </div>
              <p className="font-display text-sm sm:text-base font-semibold text-foreground tracking-tight">
                {item.name}
              </p>
            </div>

            <span
              className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded-[3px] shrink-0 ${
                item.live
                  ? "bg-mint-soft text-mint"
                  : item.ready
                  ? "border border-[var(--signal-mint)]/35 text-mint"
                  : "bg-amber-soft text-amber-signal"
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
