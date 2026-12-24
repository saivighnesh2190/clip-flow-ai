"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";
import { Github, Mail, ArrowRight, ExternalLink } from "lucide-react";

const links = {
  product: [
    { label: "Features", href: "/features" },
    { label: "Interactive Diagnostic", href: "/#diagnostic-demo" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Pricing", href: "/pricing" },
    { label: "Workspace", href: "/dashboard" },
  ],
  platforms: [
    { label: "LeetCode GraphQL", href: "https://leetcode.com", external: true },
    { label: "Codeforces REST API", href: "https://codeforces.com", external: true },
    { label: "Google Gemini AI", href: "https://ai.google.dev", external: true },
  ],
  project: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    {
      label: "GitHub Repository",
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
    <footer className="border-t border-border bg-card/50 relative">
      {/* Conversion Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="surface-elevated rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
              Ready to practice with clarity?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Connect your public LeetCode and Codeforces handles in seconds. No
              passwords, no credit card, and open source on GitHub.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Button
              size="lg"
              className="h-11 px-6 text-sm font-medium apple-button-prominent rounded-full"
              asChild
            >
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2"
              >
                Open Workspace
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-11 px-6 text-sm font-medium apple-glass-pill rounded-full"
              asChild
            >
              <a
                href="https://github.com/saivighnesh2190/clip-flow-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <Github className="w-4 h-4" />
                View Source
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border/70">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <BrandMark size="sm" className="transition-transform group-hover:scale-105" />
              <span className="text-sm font-semibold tracking-tight text-foreground">
                ClipFlow
              </span>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Unified progress tracking across LeetCode and Codeforces with
              pattern-gap diagnostics and progressive hints.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm">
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

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">
              Integrations
            </h4>
            <ul className="space-y-2.5 text-sm">
              {links.platforms.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                  >
                    {l.label}
                    <ExternalLink className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">
              Project
            </h4>
            <ul className="space-y-2.5 text-sm">
              {links.project.map((l) => (
                <li key={l.label}>
                  {"external" in l && l.external ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                    >
                      {l.label}
                      <ExternalLink className="w-3 h-3 opacity-50" />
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

      {/* Bottom Bar */}
      <div className="border-t border-border/70 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} ClipFlow. Built by N Sai Vighnesh.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/saivighnesh2190/clip-flow-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Open Source</span>
            </a>
            <span className="text-border">•</span>
            <a
              href="mailto:nsaivighnesh@zohomail.in"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>nsaivighnesh@zohomail.in</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
