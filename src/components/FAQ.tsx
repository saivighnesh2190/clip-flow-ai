"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    id: "faq-1",
    question: "How does ClipFlow sync progress without requiring my passwords?",
    answer:
      "ClipFlow only uses your public usernames for LeetCode and Codeforces. It queries public APIs and GraphQL endpoints to read visible solve counts, tags, and contest rating history—never passwords.",
  },
  {
    id: "faq-2",
    question: "How does the Gemini diagnostic engine analyze my weaknesses?",
    answer:
      "Using your own Gemini API key (stored encrypted in your profile), ClipFlow reviews your solved distribution and tag counts to surface lagging topics and recommend targeted practice.",
  },
  {
    id: "faq-3",
    question: "What makes the 4-tier hint ladder different from regular AI chat?",
    answer:
      "Generic chats often dump full code on the first prompt. ClipFlow separates guidance into four unlockable tiers—intuition, invariant, edge cases, and pseudocode—so you stay in control of spoilers.",
  },
  {
    id: "faq-4",
    question: "Is ClipFlow really free to use?",
    answer:
      "Yes. All implemented features—platform sync, skill matrix, analytics, and progressive hints—are free and open source. Paid tiers listed on the pricing page are roadmap ideas only.",
  },
  {
    id: "faq-5",
    question: "Which platforms are supported right now?",
    answer:
      "LeetCode and Codeforces are supported today. CodeChef integration is planned as a future addition.",
  },
  {
    id: "faq-6",
    question: "Do I need an account to try the workspace?",
    answer:
      "No. You can open the Workspace directly, connect public handles, and explore your stats immediately. Creating an account unlocks synced daily history, goals, and encrypted Gemini API key storage.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-4">
            Frequently asked questions.
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            How syncing, privacy, and AI diagnostics work under the hood.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`surface-card rounded-xl overflow-hidden transition-colors ${
                  isOpen ? "border-primary/30" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={faq.id}
                  className="w-full px-5 py-4 sm:px-6 flex items-center justify-between gap-4 text-left hover:bg-secondary/40 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-[15px] font-medium text-foreground">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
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
                    <div className="px-5 pb-5 sm:px-6 text-sm text-muted-foreground leading-relaxed border-t border-border/60 pt-3.5">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center mt-10 text-sm text-muted-foreground">
          Have another question?{" "}
          <a
            href="mailto:nsaivighnesh@zohomail.in"
            className="text-primary font-medium hover:underline underline-offset-4"
          >
            Send an email
          </a>
        </p>
      </div>
    </section>
  );
}
