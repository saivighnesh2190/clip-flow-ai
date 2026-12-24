"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle2, Loader2, ArrowUpRight } from "lucide-react";

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    setIsLoading(true);
    setError(null);

    const { error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          first_name: formData.firstName,
          last_name: formData.lastName,
          full_name: `${formData.firstName} ${formData.lastName}`,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
    } else {
      setSuccess(true);
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setError(error.message);
  };

  const handleGithubSignup = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setError(error.message);
  };

  if (success) {
    return (
      <main className="min-h-screen terminal-canvas flex items-center justify-center p-4">
        <div className="panel crosshair-corner rounded-md p-8 max-w-md w-full text-center space-y-4">
          <CheckCircle2 className="w-8 h-8 text-mint mx-auto" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Confirm your email
          </h1>
          <p className="text-sm text-muted-foreground">
            Sent a confirmation link to{" "}
            <strong className="text-foreground">{formData.email}</strong>.
          </p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/login">Back to Sign in</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen terminal-canvas text-foreground grid grid-cols-1 lg:grid-cols-12">
      <div className="hidden lg:flex lg:col-span-6 border-r border-border p-12 flex-col justify-between bg-surface-1 relative overflow-hidden">
        <div className="absolute inset-0 hero-rule-grid pointer-events-none" />
        <Link href="/" className="relative z-10 inline-flex items-center gap-2.5 w-fit">
          <BrandMark />
          <span className="font-display text-base font-bold tracking-tight">
            ClipFlow
          </span>
        </Link>

        <div className="relative z-10 space-y-5 max-w-md">
          <p className="index-label">ONBOARD // FREE ACCOUNT</p>
          <h2 className="font-display text-4xl font-bold tracking-[-0.035em] leading-[1.04]">
            Save daily snapshots, goals, and encrypted API keys<span className="text-mint">.</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            No passwords requested for LeetCode or Codeforces—only public
            handles.
          </p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard">
              Try Without Account
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>

        <p className="relative z-10 font-mono text-[11px] text-muted-foreground">
          MIT LICENSED • FREE &amp; OPEN SOURCE
        </p>
      </div>

      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm space-y-5">
          <Link href="/" className="lg:hidden inline-flex items-center gap-2.5 mb-2">
            <BrandMark />
            <span className="font-display text-base font-bold tracking-tight">
              ClipFlow
            </span>
          </Link>

          <div>
            <p className="index-label mb-2">SESSION // REGISTER</p>
            <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground">
              Create account
            </h1>
          </div>

          {error && (
            <div className="p-3 rounded-[4px] bg-rose-soft border border-[var(--signal-rose)]/30 text-rose-signal font-mono text-xs">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <Button variant="outline" type="button" onClick={handleGoogleSignup}>
              Google
            </Button>
            <Button variant="outline" type="button" onClick={handleGithubSignup}>
              GitHub
            </Button>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            <span className="flex-1 h-px bg-border" />
            <span>or email</span>
            <span className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="firstName" className="index-label block mb-1.5">
                  First
                </label>
                <input
                  type="text"
                  id="firstName"
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className="w-full h-9 px-3 rounded-[4px] field-input font-mono text-xs"
                  placeholder="Aarav"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="index-label block mb-1.5">
                  Last
                </label>
                <input
                  type="text"
                  id="lastName"
                  required
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="w-full h-9 px-3 rounded-[4px] field-input font-mono text-xs"
                  placeholder="Sharma"
                />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="index-label block mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full h-9 px-3 rounded-[4px] field-input font-mono text-xs"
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
                minLength={8}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="w-full h-9 px-3 rounded-[4px] field-input font-mono text-xs"
                placeholder="min 8 chars"
              />
            </div>
            <label className="flex items-start gap-2 pt-1 text-xs text-muted-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 accent-[var(--signal-mint)]"
                required
              />
              <span>I acknowledge ClipFlow is an open-source student project.</span>
            </label>
            <Button
              type="submit"
              variant="mint"
              size="lg"
              className="w-full"
              disabled={isLoading || !agreed}
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {isLoading ? "Creating..." : "Create Account"}
            </Button>
          </form>

          <div className="flex items-center justify-between pt-2 border-t border-border font-mono text-[11px] text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              ← Home
            </Link>
            <Link href="/login" className="text-mint hover:underline">
              Sign in →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
