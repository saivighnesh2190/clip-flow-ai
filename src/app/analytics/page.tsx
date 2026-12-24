"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { getDailyStats, calculateStreak, DailyStats } from "@/lib/stats";
import { getActiveGoals, createGoal, deleteGoal, Goal } from "@/lib/goals";
import { getConnectedPlatforms } from "@/lib/profile";
import { Flame, Plus, X, Loader2 } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#10b981", "#f59e0b", "#f43f5e"];

interface PlatformStats {
  leetcode?: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    user?: {
      ranking: number;
      contestRating?: number;
      contestGlobalRank?: number;
      contestAttended?: number;
    };
  };
  codeforces?: {
    totalSolved: number;
    user?: { rating: number; maxRating?: number; rank?: string };
  };
}

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [dailyStats, setDailyStats] = useState<DailyStats[]>([]);
  const [streak, setStreak] = useState({ current: 0, longest: 0 });
  const [goals, setGoals] = useState<Goal[]>([]);
  const [platformStats, setPlatformStats] = useState<PlatformStats>({});
  const [timeRange, setTimeRange] = useState<30 | 90 | 365>(30);
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [newGoal, setNewGoal] = useState<{
    type: "daily" | "weekly" | "rating";
    target: number;
  }>({ type: "daily", target: 3 });
  const router = useRouter();
  const supabase = createClient();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  const chartGridColor = isDark ? "#20242d" : "#d4cdc0";
  const chartAxisColor = isDark ? "#8f96a4" : "#59544b";
  const mintColor = isDark ? "#34d399" : "#047857";
  const amberColor = isDark ? "#fbbf24" : "#b45309";
  const tooltipStyle = {
    backgroundColor: isDark ? "#0e1015" : "#fbfaf6",
    border: isDark ? "1px solid #323846" : "1px solid #b4ab9a",
    borderRadius: "4px",
    color: isDark ? "#f2f0ea" : "#141310",
    fontSize: "11px",
    fontFamily: "var(--font-mono)",
  };

  const loadData = useCallback(async () => {
    setLoading(true);

    const [statsData, streakData, goalsData, platforms] = await Promise.all([
      getDailyStats(timeRange),
      calculateStreak(),
      getActiveGoals(),
      getConnectedPlatforms(),
    ]);

    const newPlatformStats: PlatformStats = {};
    for (const { platform, username } of platforms) {
      try {
        const response = await fetch(
          `/api/stats?platform=${platform}&username=${username}`
        );
        const data = await response.json();
        if (data.success) {
          newPlatformStats[platform as "leetcode" | "codeforces"] = data.data;
        }
      } catch (error) {
        console.error(`Failed to fetch ${platform} stats:`, error);
      }
    }

    setDailyStats(statsData);
    setStreak(streakData);
    setGoals(goalsData);
    setPlatformStats(newPlatformStats);
    setLoading(false);
  }, [timeRange]);

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      loadData();
    };
    checkAuth();
  }, [supabase.auth, router, loadData]);

  const handleCreateGoal = async () => {
    const goal = await createGoal({
      goal_type: newGoal.type,
      target_value: newGoal.target,
    });
    if (goal) {
      setGoals([goal, ...goals]);
      setShowGoalForm(false);
    }
  };

  const handleDeleteGoal = async (goalId: string) => {
    const success = await deleteGoal(goalId);
    if (success) {
      setGoals(goals.filter((g) => g.id !== goalId));
    }
  };

  const chartData = dailyStats.map((stat) => ({
    date: new Date(stat.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    problems: (stat.leetcode_solved || 0) + (stat.codeforces_solved || 0),
    leetcode: stat.leetcode_solved || 0,
    codeforces: stat.codeforces_solved || 0,
    rating: stat.codeforces_rating || stat.leetcode_rating || 0,
  }));

  const leetcodeData = platformStats.leetcode;
  const codeforcesData = platformStats.codeforces;
  const totalProblems =
    (leetcodeData?.totalSolved || 0) + (codeforcesData?.totalSolved || 0);

  const difficultyData = leetcodeData
    ? [
        { name: "Easy", value: leetcodeData.easySolved || 0, color: COLORS[0] },
        { name: "Medium", value: leetcodeData.mediumSolved || 0, color: COLORS[1] },
        { name: "Hard", value: leetcodeData.hardSolved || 0, color: COLORS[2] },
      ].filter((d) => d.value > 0)
    : [];

  if (loading) {
    return (
      <main className="min-h-screen apple-canvas-ambient text-foreground">
        <Navbar />
        <div className="pt-36 flex items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-primary" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground selection:bg-primary/20 selection:text-primary">
      <Navbar />

      <section className="pt-24 pb-16 sm:pt-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-5 border-b border-border/70">
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
                Analytics
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Historical solve velocity, streaks, ratings, and personal goals.
              </p>
            </div>
            <div className="tactical-switcher inline-flex items-center self-start md:self-auto">
              {([30, 90, 365] as const).map((days) => (
                <button
                  key={days}
                  type="button"
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    timeRange === days
                      ? "apple-button-prominent text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setTimeRange(days)}
                >
                  {days === 365 ? "1 Year" : `${days} Days`}
                </button>
              ))}
            </div>
          </div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 tabular-nums">
            <div className="p-5 surface-card rounded-2xl">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Current Streak
              </p>
              <p className="text-3xl font-semibold text-foreground mt-2 flex items-center gap-2">
                {streak.current}
                <Flame className="w-5 h-5 text-amber-500" />
              </p>
              <p className="text-xs text-muted-foreground mt-1">days active</p>
            </div>
            <div className="p-5 surface-card rounded-2xl">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Longest Streak
              </p>
              <p className="text-3xl font-semibold text-foreground mt-2">
                {streak.longest}
              </p>
              <p className="text-xs text-muted-foreground mt-1">personal best</p>
            </div>
            <div className="p-5 surface-card rounded-2xl">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Total Solved
              </p>
              <p className="text-3xl font-semibold text-primary mt-2">
                {totalProblems}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                combined total
              </p>
            </div>
            <div className="p-5 surface-card rounded-2xl">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Active Goals
              </p>
              <p className="text-3xl font-semibold text-foreground mt-2">
                {goals.length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">in progress</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 surface-card rounded-2xl">
              <h3 className="font-semibold text-sm text-foreground mb-5">
                Daily Activity
              </h3>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={chartGridColor}
                    />
                    <XAxis
                      dataKey="date"
                      stroke={chartAxisColor}
                      fontSize={11}
                    />
                    <YAxis stroke={chartAxisColor} fontSize={11} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar
                      dataKey="leetcode"
                      stackId="a"
                      fill={amberColor}
                      name="LeetCode"
                      radius={[0, 0, 0, 0]}
                    />
                    <Bar
                      dataKey="codeforces"
                      stackId="a"
                      fill={mintColor}
                      name="Codeforces"
                      radius={[2, 2, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-14 text-sm text-muted-foreground">
                  Visit your workspace daily to build activity history.
                </div>
              )}
            </div>

            <div className="p-6 surface-card rounded-2xl">
              <h3 className="font-semibold text-sm text-foreground mb-5">
                Rating Progress
              </h3>
              {chartData.some((d) => d.rating > 0) ? (
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={chartData.filter((d) => d.rating > 0)}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={chartGridColor}
                    />
                    <XAxis
                      dataKey="date"
                      stroke={chartAxisColor}
                      fontSize={11}
                    />
                    <YAxis
                      stroke={chartAxisColor}
                      fontSize={11}
                      domain={["auto", "auto"]}
                    />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line
                      type="monotone"
                      dataKey="rating"
                      stroke={mintColor}
                      strokeWidth={2}
                      dot={{ fill: mintColor, r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-14 text-sm text-muted-foreground">
                  Rating history appears once daily snapshots are recorded.
                </div>
              )}
            </div>
          </div>

          {/* Goals & Difficulty */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 surface-card rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-foreground">Goals</h3>
                <Button
                  size="sm"
                  variant={showGoalForm ? "outline" : "default"}
                  className="h-8 rounded-full text-xs"
                  onClick={() => setShowGoalForm(!showGoalForm)}
                >
                  {showGoalForm ? (
                    "Cancel"
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      Add Goal
                    </>
                  )}
                </Button>
              </div>

              {showGoalForm && (
                <div className="mb-4 p-4 rounded-xl surface-inset space-y-2.5">
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={newGoal.type}
                      onChange={(e) =>
                        setNewGoal({
                          ...newGoal,
                          type: e.target.value as "daily" | "weekly" | "rating",
                        })
                      }
                      aria-label="Goal type"
                      className="px-3 py-2 rounded-lg surface-input text-xs"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="rating">Rating</option>
                    </select>
                    <input
                      type="number"
                      value={newGoal.target}
                      onChange={(e) =>
                        setNewGoal({
                          ...newGoal,
                          target: parseInt(e.target.value) || 0,
                        })
                      }
                      aria-label="Goal target"
                      className="flex-1 min-w-[100px] px-3 py-2 rounded-lg surface-input text-xs tabular-nums"
                      placeholder="Target"
                    />
                    <Button
                      size="sm"
                      className="h-9 rounded-lg text-xs"
                      onClick={handleCreateGoal}
                    >
                      Save
                    </Button>
                  </div>
                </div>
              )}

              {goals.length > 0 ? (
                <div className="space-y-2.5">
                  {goals.map((goal) => (
                    <div
                      key={goal.id}
                      className="flex items-center gap-3 p-3.5 surface-inset rounded-xl"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-foreground capitalize">
                          {goal.goal_type} Goal
                        </p>
                        <div className="flex items-center gap-2.5 mt-1.5">
                          <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden border border-border/60">
                            <div
                              className="h-full bg-primary transition-all"
                              style={{
                                width: `${Math.min(
                                  (goal.current_value / (goal.target_value || 1)) * 100,
                                  100
                                )}%`,
                              }}
                            />
                          </div>
                          <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
                            {goal.current_value}/{goal.target_value}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label="Delete goal"
                        className="p-1.5 rounded-full text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        onClick={() => handleDeleteGoal(goal.id)}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-10">
                  No active goals yet.
                </p>
              )}
            </div>

            <div className="p-6 surface-card rounded-2xl">
              <h3 className="font-semibold text-sm text-foreground mb-4">
                LeetCode Difficulty
              </h3>
              {difficultyData.length > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={difficultyData}
                        cx="50%"
                        cy="50%"
                        innerRadius={56}
                        outerRadius={78}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {difficultyData.map((entry, index) => (
                          <Cell key={entry.name} fill={COLORS[index]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-wrap justify-center gap-5 mt-3 tabular-nums">
                    {difficultyData.map((entry, index) => (
                      <div key={entry.name} className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: COLORS[index] }}
                        />
                        <span className="text-xs text-muted-foreground">
                          {entry.name}:{" "}
                          <strong className="text-foreground font-mono">
                            {entry.value}
                          </strong>
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-12 space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Connect LeetCode to view difficulty distribution.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    onClick={() => router.push("/dashboard")}
                  >
                    Open Workspace
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
