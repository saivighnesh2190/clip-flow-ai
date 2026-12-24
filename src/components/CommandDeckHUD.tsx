"use client";

import { Button } from "@/components/ui/button";
import { Activity, RefreshCw, Layers, Sparkles } from "lucide-react";

interface CommandDeckHUDProps {
  activeView: "overview" | "matrix" | "drills";
  onViewChange: (view: "overview" | "matrix" | "drills") => void;
  onRefresh: () => void;
  loading: boolean;
  lastSyncTime: string;
  connectedCount: number;
}

export default function CommandDeckHUD({
  activeView,
  onViewChange,
  onRefresh,
  loading,
  lastSyncTime,
  connectedCount,
}: CommandDeckHUDProps) {
  return (
    <div className="w-full space-y-5">
      {/* Header Row + View Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-border/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
            Workspace
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track LeetCode and Codeforces progress, review domain gaps, and
            practice with guided hints.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
          <div
            className="tactical-switcher inline-flex items-center"
            role="tablist"
            aria-label="Workspace views"
          >
            {(
              [
                { id: "overview", label: "Overview", icon: Activity },
                { id: "matrix", label: "Skill Matrix", icon: Layers },
                { id: "drills", label: "AI Drills", icon: Sparkles },
              ] as const
            ).map((view) => {
              const Icon = view.icon;
              const active = activeView === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onViewChange(view.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "apple-button-prominent text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{view.label}</span>
                </button>
              );
            })}
          </div>

          <Button
            onClick={onRefresh}
            disabled={loading || connectedCount === 0}
            variant="outline"
            size="sm"
            className="h-8 px-3.5 rounded-full apple-glass-pill text-xs font-medium text-foreground"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${
                loading ? "animate-spin text-primary" : ""
              }`}
            />
            <span>{loading ? "Syncing..." : "Refresh"}</span>
          </Button>
        </div>
      </div>

      {/* Subtle Sync Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground px-0.5">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              connectedCount > 0 ? "bg-emerald-500 status-beacon-green" : "bg-muted-foreground/50"
            }`}
          />
          <span className="font-medium text-foreground">
            {connectedCount > 0
              ? `${connectedCount} platform${connectedCount === 1 ? "" : "s"} connected`
              : "No platforms connected yet"}
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums">
          Last sync: {lastSyncTime}
        </span>
      </div>
    </div>
  );
}
