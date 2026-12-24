"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";
import { Github, Mail, ArrowUpRight } from "lucide-react";

const links = {
  product: [
    { label: "Features", href: "/features" },
    { label: "Diagnostic", href: "/#diagnostic-demo" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Pricing", href: "/pricing" },
    { label: "Workspace", href: "/dashboard" },
  ],
  engines: [
    { label: "LeetCode GraphQL", href: "https://leetcode.com", external: true },
    { label: "Codeforces REST", href: "https://codeforces.com", external: true },
    { label: "Google Gemini AI", href: "https://ai.google.dev", external: true },
  ],
  source: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    {
      label: "GitHub Repo",
      href: "https://github.com/saivighnesh2190/clip-flow-ai",
      external: true,
    },
    {
      label: "Issue Tracker",
      href: "https://github.com/saivighnesh2190/clip-flow-ai/issues",
      external: true,
    },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface-1">
      {/* Full-width stark CTA Band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 border-b border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="index-label mb-3">99 // START SESSION</p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-foreground leading-[1.04]">
              Turn raw solve history into your next rating jump.
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end gap-3">
            <Button size="lg" variant="mint" asChild>
              <Link href="/dashboard">
                Open Workspace
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a
                href="https://github.com/saivighnesh2190/clip-flow-ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4" />
                Source
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Hairline-divided Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8">
          <div className="col-span-2 md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark size="sm" />
              <span className="font-display text-sm font-bold tracking-tight text-foreground">
                ClipFlow
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Open-source algorithmic telemetry across LeetCode and Codeforces.
              Built for deliberate practice, zero passwords stored.
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              STATUS: <span className="text-mint">LC + CF LIVE</span>
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="index-label mb-4 text-foreground">Product</h4>
            <ul className="space-y-2.5 font-mono text-xs">
              {links.product.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="index-label mb-4 text-foreground">Engines</h4>
            <ul className="space-y-2.5 font-mono text-xs">
              {links.engines.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                  >
                    {l.label}
                    <ArrowUpRight className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="index-label mb-4 text-foreground">Project</h4>
            <ul className="space-y-2.5 font-mono text-xs">
              {links.source.map((l) => (
                <li key={l.label}>
                  {"external" in l && l.external ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                    >
                      {l.label}
                      <ArrowUpRight className="w-3 h-3 opacity-50" />
                    </a>
                  ) : (
                    <Link
                      href={l.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Credits Rail */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-muted-foreground">
          <span>© {new Date().getFullYear()} CLIPFLOW // N SAI VIGHNESH</span>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/saivighnesh2190/clip-flow-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              MIT
            </a>
            <span className="text-border">/</span>
            <a
              href="mailto:nsaivighnesh@zohomail.in"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              nsaivighnesh@zohomail.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
