"use client";

import Link from "next/link";
import { Terminal } from "lucide-react";

interface WorkspaceDockProps {
  lastSyncTime?: string;
  totalSolved?: number;
}

export default function WorkspaceDock({
  lastSyncTime = "—",
  totalSolved = 0,
}: WorkspaceDockProps) {
  return (
    <footer className="mt-10 border-t border-border bg-surface-1 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-muted-foreground">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <span className="inline-flex items-center gap-1.5 text-foreground font-semibold">
            <Terminal className="w-3.5 h-3.5 text-mint" />
            CLIPFLOW
          </span>
          <span className="opacity-40">{"//"}</span>
          <span className="tabular-nums">
            SOLVED: <strong className="text-foreground">{totalSolved}</strong>
          </span>
          <span className="opacity-40">{"//"}</span>
          <span className="tabular-nums">SYNC: {lastSyncTime}</span>
        </div>

        <div className="flex items-center gap-4 uppercase tracking-wider text-[10px]">
          <Link href="/analytics" className="hover:text-foreground transition-colors">
            Analytics
          </Link>
          <Link href="/profile" className="hover:text-foreground transition-colors">
            Profile
          </Link>
          <a
            href="https://github.com/saivighnesh2190/clip-flow-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
