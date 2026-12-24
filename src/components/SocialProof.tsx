"use client";

const stats = [
  { value: "2 Live", label: "Platform Integrations" },
  { value: "0", label: "Passwords Stored" },
  { value: "4-Tier", label: "Progressive Hint Ladder" },
  { value: "100%", label: "Free & Open Source" },
];

const platforms = [
  {
    name: "LeetCode",
    type: "GraphQL API",
    status: "Live",
    dotClass: "bg-emerald-500",
    statusClass: "text-emerald-600 dark:text-emerald-400",
    badge: "LC",
  },
  {
    name: "Codeforces",
    type: "Official REST API",
    status: "Live",
    dotClass: "bg-emerald-500",
    statusClass: "text-emerald-600 dark:text-emerald-400",
    badge: "CF",
  },
  {
    name: "CodeChef",
    type: "Rankings Parser",
    status: "In Progress",
    dotClass: "bg-amber-500",
    statusClass: "text-amber-600 dark:text-amber-400",
    badge: "CC",
  },
  {
    name: "Google Gemini",
    type: "Diagnostic Engine",
    status: "BYO Key",
    dotClass: "bg-primary",
    statusClass: "text-primary",
    badge: "AI",
  },
];

export default function SocialProof() {
  return (
    <section className="py-16 md:py-20 border-b border-border/60 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-wider text-muted-foreground mb-8">
          Connected Platforms &amp; Engines
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-14">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="p-4 rounded-xl surface-card surface-card-interactive flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-foreground">
                    {p.name}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-secondary text-muted-foreground border border-border">
                    {p.badge}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{p.type}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-border/70 flex items-center gap-1.5 text-xs font-medium">
                <span className={`w-1.5 h-1.5 rounded-full ${p.dotClass}`} />
                <span className={p.statusClass}>{p.status}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center max-w-4xl mx-auto pt-8 border-t border-border/60">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground tabular-nums mb-1">
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
