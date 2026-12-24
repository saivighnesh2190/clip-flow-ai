"use client";

import { Button } from "@/components/ui/button";
import { RefreshCw, FlaskConical } from "lucide-react";

interface CommandDeckHUDProps {
  activeView: "overview" | "matrix" | "drills";
  onViewChange: (view: "overview" | "matrix" | "drills") => void;
  onRefresh: () => void;
  loading: boolean;
  lastSyncTime: string;
  connectedCount: number;
  demoMode: boolean;
  onToggleDemo: () => void;
}

export default function CommandDeckHUD({
  activeView,
  onViewChange,
  onRefresh,
  loading,
  lastSyncTime,
  connectedCount,
  demoMode,
  onToggleDemo,
}: CommandDeckHUDProps) {
  return (
    <div className="space-y-5 pb-6 border-b border-border">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="index-label mb-2">
            WORKSPACE //{" "}
            {demoMode
              ? "SAMPLE MODE"
              : connectedCount > 0
              ? `${connectedCount} LINKED`
              : "STANDBY"}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-foreground">
            Algorithmic Console
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Sharp Segmented View Switcher */}
          <div
            className="inline-flex border border-border rounded-[5px] overflow-hidden bg-surface-1"
            role="tablist"
            aria-label="Workspace views"
          >
            {(
              [
                { id: "overview", label: "01 OVERVIEW" },
                { id: "matrix", label: "02 MATRIX" },
                { id: "drills", label: "03 DRILLS" },
              ] as const
            ).map((view) => {
              const active = activeView === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onViewChange(view.id)}
                  className={`px-3.5 py-2 font-mono text-[11px] tracking-wider transition-colors cursor-pointer ${
                    active
                      ? "bg-foreground text-background font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                  }`}
                >
                  {view.label}
                </button>
              );
            })}
          </div>

          <Button
            onClick={onToggleDemo}
            variant={demoMode ? "mint" : "outline"}
            size="sm"
            className="h-[34px]"
          >
            <FlaskConical className="w-3.5 h-3.5" />
            {demoMode ? "Exit Demo" : "Load Demo"}
          </Button>

          <Button
            onClick={onRefresh}
            disabled={loading || connectedCount === 0}
            variant="outline"
            size="sm"
            className="h-[34px]"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loading ? "animate-spin text-mint" : ""}`}
            />
            Sync
          </Button>
        </div>
      </div>

      {/* Compact status readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              demoMode
                ? "dot-amber"
                : connectedCount > 0
                ? "dot-mint"
                : "bg-muted-foreground/50"
            }`}
          />
          {demoMode
            ? "Previewing synthetic profile — connect handles anytime for live data"
            : connectedCount > 0
            ? `Synced with ${connectedCount} public profile${connectedCount === 1 ? "" : "s"}`
            : "Awaiting public LeetCode or Codeforces handles"}
        </span>
        <span className="tabular-nums">LAST SYNC: {lastSyncTime}</span>
      </div>
    </div>
  );
}
