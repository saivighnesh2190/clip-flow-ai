"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2, ArrowUpRight } from "lucide-react";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
    } else {
      const adminEmails = ["nsv2190@gmail.com", "nsaivighnesh@zohomail.in"];
      const isAdmin = adminEmails.includes(data.user?.email || "");
      router.push(isAdmin ? "/admin" : "/dashboard");
      router.refresh();
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setError(error.message);
  };

  const handleGithubLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setError(error.message);
  };

  return (
    <main className="min-h-screen terminal-canvas text-foreground grid grid-cols-1 lg:grid-cols-12">
      {/* Left Terminal Editorial Panel */}
      <div className="hidden lg:flex lg:col-span-6 border-r border-border p-12 flex-col justify-between bg-surface-1 relative overflow-hidden">
        <div className="absolute inset-0 hero-rule-grid pointer-events-none" />
        <Link href="/" className="relative z-10 inline-flex items-center gap-2.5 w-fit">
          <BrandMark />
          <span className="font-display text-base font-bold tracking-tight">
            ClipFlow
          </span>
        </Link>

        <div className="relative z-10 space-y-5 max-w-md">
          <p className="index-label">AUTH // SYNC WORKSPACE</p>
          <h2 className="font-display text-4xl font-bold tracking-[-0.035em] leading-[1.04]">
            Your progress, ratings, and hints—synced across devices<span className="text-mint">.</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Want to explore without signing up? Open Workspace directly to test
            public handles or demo telemetry.
          </p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard">
              Open Guest Workspace
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>

        <p className="relative z-10 font-mono text-[11px] text-muted-foreground">
          ZERO PASSWORDS FOR LC / CF • AES-ENCRYPTED GEMINI KEYS
        </p>
      </div>

      {/* Right Auth Form */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm space-y-6">
          <Link href="/" className="lg:hidden inline-flex items-center gap-2.5 mb-2">
            <BrandMark />
            <span className="font-display text-base font-bold tracking-tight">
              ClipFlow
            </span>
          </Link>

          <div>
            <p className="index-label mb-2">SESSION // SIGN IN</p>
            <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground">
              Welcome back
            </h1>
          </div>

          {error && (
            <div className="p-3 rounded-[4px] bg-rose-soft border border-[var(--signal-rose)]/30 text-rose-signal font-mono text-xs">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <Button
              variant="outline"
              size="default"
              type="button"
              onClick={handleGoogleLogin}
            >
              Google
            </Button>
            <Button
              variant="outline"
              size="default"
              type="button"
              onClick={handleGithubLogin}
            >
              GitHub
            </Button>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            <span className="flex-1 h-px bg-border" />
            <span>or email</span>
            <span className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="index-label block mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 px-3.5 rounded-[4px] field-input font-mono text-xs"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="index-label block mb-1.5">
                Password
              </label>
              <input
                type="password"
                id="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 px-3.5 rounded-[4px] field-input font-mono text-xs"
                placeholder="••••••••"
              />
            </div>
            <Button
              type="submit"
              variant="mint"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="flex items-center justify-between pt-2 border-t border-border font-mono text-[11px] text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              ← Home
            </Link>
            <Link href="/signup" className="text-mint hover:underline">
              Create account →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
