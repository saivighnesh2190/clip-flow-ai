"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import CommandDeckHUD from "@/components/CommandDeckHUD";
import PlatformConnection from "@/components/PlatformConnection";
import StatsOverview from "@/components/StatsOverview";
import SkillMatrix from "@/components/SkillMatrix";
import AIDrillConsole from "@/components/AIDrillConsole";
import AIInsights from "@/components/AIInsights";
import WorkspaceDock from "@/components/WorkspaceDock";
import { getConnectedPlatforms, connectPlatform, disconnectPlatform } from "@/lib/profile";
import { saveDailyStats } from "@/lib/stats";
import { Activity, RefreshCw, Plug, Sparkles } from "lucide-react";

interface PlatformStats {
  [key: string]: unknown;
  codeforces?: {
    user?: { rating: number; maxRating: number; rank: string; handle: string };
    totalSolved: number;
    problemsByTag?: Record<string, number>;
  };
  leetcode?: {
    user?: {
      username: string;
      ranking: number;
      contestRating?: number;
      contestGlobalRank?: number;
      contestAttended?: number;
    };
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
  };
}

export default function DashboardPage() {
  const [connectedPlatforms, setConnectedPlatforms] = useState<
    { platform: string; username: string }[]
  >([]);
  const [stats, setStats] = useState<PlatformStats>({});
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [loadingPlatforms, setLoadingPlatforms] = useState(true);
  const [lastSyncTime, setLastSyncTime] = useState<string>("Not synced yet");

  const [activeView, setActiveView] = useState<"overview" | "matrix" | "drills">(
    "overview"
  );
  const [selectedDrillTopic, setSelectedDrillTopic] = useState<string | null>(
    null
  );

  useEffect(() => {
    const loadPlatforms = async () => {
      try {
        const platforms = await getConnectedPlatforms();
        setConnectedPlatforms(platforms);
      } catch (error) {
        console.error("Failed to load platforms:", error);
      } finally {
        setLoadingPlatforms(false);
        setInitialized(true);
      }
    };
    loadPlatforms();
  }, []);

  const fetchStats = useCallback(async () => {
    if (connectedPlatforms.length === 0) {
      setStats({});
      return;
    }

    setLoading(true);
    const newStats: PlatformStats = {};

    for (const { platform, username } of connectedPlatforms) {
      try {
        const response = await fetch(
          `/api/stats?platform=${platform}&username=${username}`
        );
        const data = await response.json();
        if (data.success) {
          newStats[platform] = data.data;
        }
      } catch (error) {
        console.error(`Failed to fetch ${platform} stats:`, error);
      }
    }

    setStats(newStats);
    setLoading(false);
    setLastSyncTime(
      new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );

    const leetcodeData = newStats.leetcode;
    const codeforcesData = newStats.codeforces;
    saveDailyStats({
      leetcode_solved: leetcodeData?.totalSolved || 0,
      leetcode_rating: leetcodeData?.user?.ranking || undefined,
      codeforces_solved: codeforcesData?.totalSolved || 0,
      codeforces_rating: codeforcesData?.user?.rating || undefined,
    });
  }, [connectedPlatforms]);

  useEffect(() => {
    if (initialized && connectedPlatforms.length > 0) {
      fetchStats();
    }
  }, [connectedPlatforms, initialized, fetchStats]);

  const handleConnect = async (platform: string, username: string) => {
    try {
      await connectPlatform(platform, username);
    } catch {
      // Guest session fallback handled in local storage
    }
    setConnectedPlatforms((prev) => {
      const filtered = prev.filter((p) => p.platform !== platform);
      return [...filtered, { platform, username }];
    });
  };

  const handleDisconnect = async (platform: string) => {
    try {
      await disconnectPlatform(platform);
    } catch {
      // Guest session fallback handled in local storage
    }
    setConnectedPlatforms((prev) => prev.filter((p) => p.platform !== platform));
    setStats((prev) => {
      const newStats = { ...prev };
      delete newStats[platform];
      return newStats;
    });
  };

  const handleSelectTopicForDrill = (topic: string) => {
    setSelectedDrillTopic(topic);
    setActiveView("drills");
  };

  const totalSolved =
    (stats.codeforces?.totalSolved || 0) + (stats.leetcode?.totalSolved || 0);

  return (
    <main className="min-h-screen flex flex-col apple-canvas-ambient text-foreground selection:bg-primary/20 selection:text-primary">
      <Navbar />

      <section className="flex-1 pt-24 pb-12 sm:pt-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <CommandDeckHUD
            activeView={activeView}
            onViewChange={setActiveView}
            onRefresh={fetchStats}
            loading={loading}
            lastSyncTime={lastSyncTime}
            connectedCount={connectedPlatforms.length}
          />

          {/* Connected Platforms */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <div className="flex items-center gap-2">
                <Plug className="w-3.5 h-3.5 text-primary" />
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Connected Platforms
                </h2>
              </div>
              <span className="text-xs font-mono text-muted-foreground tabular-nums">
                {connectedPlatforms.length} of 2 linked
              </span>
            </div>

            {loadingPlatforms ? (
              <div className="p-8 surface-card rounded-2xl flex items-center justify-center gap-3 text-muted-foreground text-xs font-mono">
                <RefreshCw className="animate-spin w-4 h-4 text-primary" />
                <span>Loading connected accounts...</span>
              </div>
            ) : (
              <PlatformConnection
                onConnect={handleConnect}
                onDisconnect={handleDisconnect}
                connectedPlatforms={connectedPlatforms}
              />
            )}
          </div>

          {/* Active Workspace View */}
          {activeView === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center justify-between px-0.5">
                  <div className="flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-primary" />
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Progress Overview
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveView("matrix")}
                    className="text-xs text-primary hover:underline font-medium cursor-pointer"
                  >
                    Open Skill Matrix →
                  </button>
                </div>

                {loading ? (
                  <div className="p-16 surface-card rounded-2xl flex flex-col items-center justify-center gap-3">
                    <RefreshCw className="animate-spin w-6 h-6 text-primary" />
                    <p className="text-xs font-mono text-muted-foreground">
                      Fetching live stats...
                    </p>
                  </div>
                ) : (
                  <StatsOverview stats={stats} />
                )}
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center gap-2 px-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    AI Insights
                  </h2>
                </div>

                <AIInsights stats={stats} />
              </div>
            </div>
          )}

          {activeView === "matrix" && (
            <SkillMatrix
              stats={stats}
              onSelectTopicForDrill={handleSelectTopicForDrill}
            />
          )}

          {activeView === "drills" && (
            <AIDrillConsole
              stats={stats}
              initialTopic={selectedDrillTopic}
            />
          )}
        </div>
      </section>

      <WorkspaceDock lastSyncTime={lastSyncTime} totalSolved={totalSolved} />
    </main>
  );
}
