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
import { RefreshCw, ArrowUpRight } from "lucide-react";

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

const DEMO_STATS: PlatformStats = {
  codeforces: {
    user: {
      handle: "demo_coder",
      rating: 1620,
      maxRating: 1648,
      rank: "expert",
    },
    totalSolved: 189,
    problemsByTag: {
      greedy: 24,
      sortings: 15,
      dp: 18,
      math: 22,
      "number theory": 7,
      graphs: 14,
      trees: 9,
      "dfs and similar": 11,
      "binary search": 11,
      "two pointers": 8,
      bitmasks: 4,
      strings: 6,
    },
  },
  leetcode: {
    user: {
      username: "demo_coder",
      ranking: 41280,
      contestRating: 1842,
      contestGlobalRank: 18940,
      contestAttended: 19,
    },
    totalSolved: 218,
    easySolved: 76,
    mediumSolved: 116,
    hardSolved: 26,
  },
};

export default function DashboardPage() {
  const [connectedPlatforms, setConnectedPlatforms] = useState<
    { platform: string; username: string }[]
  >([]);
  const [stats, setStats] = useState<PlatformStats>({});
  const [demoMode, setDemoMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [loadingPlatforms, setLoadingPlatforms] = useState(true);
  const [lastSyncTime, setLastSyncTime] = useState<string>("—");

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
    setDemoMode(false);
    const newStats: PlatformStats = {};

    for (const { platform, username } of connectedPlatforms) {
      try {
        const response = await fetch(
          `/api/stats?platform=${platform}&username=${encodeURIComponent(username)}`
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
    setDemoMode(false);
    try {
      await connectPlatform(platform, username);
    } catch {
      // Guest session fallback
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
      // Guest session fallback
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

  const activeStats = demoMode ? DEMO_STATS : stats;
  const totalSolved =
    (activeStats.codeforces?.totalSolved || 0) +
    (activeStats.leetcode?.totalSolved || 0);

  return (
    <main className="min-h-screen flex flex-col terminal-canvas text-foreground">
      <Navbar />

      <section className="flex-1 pt-[84px] pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <CommandDeckHUD
            activeView={activeView}
            onViewChange={setActiveView}
            onRefresh={fetchStats}
            loading={loading}
            lastSyncTime={demoMode ? "SAMPLE" : lastSyncTime}
            connectedCount={connectedPlatforms.length}
            demoMode={demoMode}
            onToggleDemo={() => setDemoMode((prev) => !prev)}
          />

          {/* Platform Connection Strip */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="index-label">
                01 // DATA SOURCES ({connectedPlatforms.length}/2 LINKED)
              </span>
              {demoMode && (
                <span className="px-2 py-0.5 rounded-[3px] bg-amber-soft text-amber-signal font-mono text-[10px] font-semibold">
                  DEMO TELEMETRY ACTIVE
                </span>
              )}
            </div>

            {loadingPlatforms ? (
              <div className="p-6 panel rounded-md flex items-center justify-center gap-2.5 text-muted-foreground font-mono text-xs">
                <RefreshCw className="animate-spin w-3.5 h-3.5 text-mint" />
                <span>Checking linked accounts...</span>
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
              <div className="lg:col-span-8 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="index-label">02 // TELEMETRY LEDGER</span>
                  <button
                    type="button"
                    onClick={() => setActiveView("matrix")}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-mint hover:underline cursor-pointer"
                  >
                    SKILL MATRIX
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>

                {loading ? (
                  <div className="p-16 panel rounded-md flex flex-col items-center justify-center gap-3">
                    <RefreshCw className="animate-spin w-5 h-5 text-mint" />
                    <p className="font-mono text-xs text-muted-foreground">
                      Querying public endpoints...
                    </p>
                  </div>
                ) : (
                  <StatsOverview
                    stats={activeStats}
                    isDemo={demoMode}
                    onEnableDemo={() => setDemoMode(true)}
                  />
                )}
              </div>

              <div className="lg:col-span-4 space-y-3">
                <span className="index-label block">03 // DIAGNOSTICS</span>
                <AIInsights stats={activeStats} isDemo={demoMode} />
              </div>
            </div>
          )}

          {activeView === "matrix" && (
            <SkillMatrix
              stats={activeStats}
              onSelectTopicForDrill={handleSelectTopicForDrill}
            />
          )}

          {activeView === "drills" && (
            <AIDrillConsole
              stats={activeStats}
              initialTopic={selectedDrillTopic}
            />
          )}
        </div>
      </section>

      <WorkspaceDock
        lastSyncTime={demoMode ? "SAMPLE" : lastSyncTime}
        totalSolved={totalSolved}
      />
    </main>
  );
}
