"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    id: "faq-1",
    q: "How does ClipFlow sync without my passwords?",
    a: "It queries public LeetCode GraphQL and Codeforces REST endpoints using only your public handle. Passwords and session cookies are never requested or stored.",
  },
  {
    id: "faq-2",
    q: "Do I need a Gemini API key?",
    a: "No key is needed for syncing stats, difficulty balance, rating tracking, or the Skill Matrix. Add a free Gemini key in Profile when you want personalized diagnostics and the 4-tier hint coach.",
  },
  {
    id: "faq-3",
    q: "Can I preview the dashboard before signing up?",
    a: "Yes. Open Workspace and either plug in a public handle or click Load Demo Data to explore charts, ratings, and the Skill Matrix immediately.",
  },
  {
    id: "faq-4",
    q: "How is the hint ladder different from ChatGPT?",
    a: "Regular chat dumps full code on the first prompt. ClipFlow gates guidance behind four explicit tiers—intuition, invariant, edge cases, and complexity—so you reveal only what you need.",
  },
  {
    id: "faq-5",
    q: "Is billing actually active?",
    a: "No. Everything built today is free and open source under MIT. Pro and Team tiers describe future roadmap ideas only.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  return (
    <section id="faq" className="py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="index-label mb-3">06 // FAQ</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-foreground mb-4">
              Quick answers.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              Straight details on public-API sync, privacy, and how AI keys are
              handled.
            </p>
            <a
              href="mailto:nsaivighnesh@zohomail.in"
              className="font-mono text-xs text-mint hover:underline underline-offset-4"
            >
              nsaivighnesh@zohomail.in →
            </a>
          </div>

          {/* Right Flush Hairline Accordion */}
          <div className="lg:col-span-8 border-t border-border divide-y divide-border">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={faq.id}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-foreground group-hover:text-mint transition-colors">
                      {faq.q}
                    </span>
                    <span className="w-6 h-6 rounded-[4px] border border-border flex items-center justify-center shrink-0 text-muted-foreground group-hover:border-[var(--line-strong)]">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-mint" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <div
                    id={faq.id}
                    className={`grid transition-all duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
