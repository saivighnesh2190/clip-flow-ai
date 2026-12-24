"use client";

import Link from "next/link";
import { Terminal } from "lucide-react";

interface WorkspaceDockProps {
  lastSyncTime?: string;
  totalSolved?: number;
}

export default function WorkspaceDock({
  lastSyncTime = "Not synced yet",
  totalSolved = 0,
}: WorkspaceDockProps) {
  return (
    <footer className="mt-16 border-t border-border bg-card/70 backdrop-blur-md py-5 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Terminal className="w-3.5 h-3.5 text-primary" />
            ClipFlow Workspace
          </span>
          <span className="text-border hidden sm:inline">•</span>
          <span className="font-mono text-[11px] tabular-nums">
            Total solved: <strong className="text-foreground">{totalSolved}</strong>
          </span>
          <span className="text-border hidden sm:inline">•</span>
          <span className="font-mono text-[11px] tabular-nums">
            Last sync: {lastSyncTime}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <Link
            href="/analytics"
            className="hover:text-foreground transition-colors"
          >
            Analytics
          </Link>
          <Link
            href="/profile"
            className="hover:text-foreground transition-colors"
          >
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
