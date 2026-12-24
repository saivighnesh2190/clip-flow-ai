"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import {
  saveGeminiApiKey,
  getGeminiApiKey,
  removeGeminiApiKey,
} from "@/lib/profile";
import { KeyRound, CheckCircle2, Loader2, LogOut, ShieldCheck } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [geminiKey, setGeminiKey] = useState("");
  const [savedGeminiKey, setSavedGeminiKey] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKeyMessage, setApiKeyMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [savingKey, setSavingKey] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const initialize = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      if (error || !user) {
        router.push("/login");
        return;
      }
      setUser(user);

      const savedKey = await getGeminiApiKey();
      if (savedKey) {
        setSavedGeminiKey(savedKey);
        setGeminiKey(savedKey);
      }
      setLoading(false);
    };
    initialize();
  }, [supabase.auth, router]);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (passwords.new !== passwords.confirm) {
      setMessage({ type: "error", text: "New passwords do not match" });
      return;
    }

    if (passwords.new.length < 8) {
      setMessage({
        type: "error",
        text: "Password must be at least 8 characters",
      });
      return;
    }

    setUpdating(true);
    const { error } = await supabase.auth.updateUser({
      password: passwords.new,
    });

    if (error) {
      setMessage({ type: "error", text: error.message });
    } else {
      setMessage({ type: "success", text: "Password updated successfully." });
      setPasswords({ current: "", new: "", confirm: "" });
    }
    setUpdating(false);
  };

  const handleSaveApiKey = async () => {
    if (!geminiKey.trim()) {
      setApiKeyMessage({ type: "error", text: "Please enter an API key" });
      return;
    }
    if (!geminiKey.startsWith("AIza")) {
      setApiKeyMessage({
        type: "error",
        text: "Gemini API keys should start with 'AIza'",
      });
      return;
    }

    setSavingKey(true);
    const success = await saveGeminiApiKey(geminiKey.trim());

    if (success) {
      setSavedGeminiKey(geminiKey.trim());
      setApiKeyMessage({ type: "success", text: "API key saved securely." });
      setShowApiKey(false);
    } else {
      setApiKeyMessage({
        type: "error",
        text: "Failed to save API key. Please try again.",
      });
    }
    setSavingKey(false);
  };

  const handleRemoveApiKey = async () => {
    setSavingKey(true);
    const success = await removeGeminiApiKey();

    if (success) {
      setGeminiKey("");
      setSavedGeminiKey("");
      setApiKeyMessage({ type: "success", text: "API key removed." });
    } else {
      setApiKeyMessage({ type: "error", text: "Failed to remove API key." });
    }
    setSavingKey(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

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
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
              Profile &amp; Security
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your account details, Gemini API key, and password.
            </p>
          </div>

          {/* Account Info */}
          <div className="p-6 surface-card rounded-2xl">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-lg font-semibold">
                {user?.email?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-foreground truncate">
                  {user?.user_metadata?.full_name || user?.email?.split("@")[0]}
                </h2>
                <p className="text-xs text-muted-foreground font-mono truncate">
                  {user?.email}
                </p>
              </div>
            </div>

            <div className="divide-y divide-border text-sm">
              <div className="flex justify-between py-2.5">
                <span className="text-muted-foreground">Email</span>
                <span className="text-foreground font-mono text-xs">
                  {user?.email}
                </span>
              </div>
              <div className="flex justify-between py-2.5">
                <span className="text-muted-foreground">Member since</span>
                <span className="text-foreground text-xs">
                  {user?.created_at
                    ? new Date(user.created_at).toLocaleDateString()
                    : "N/A"}
                </span>
              </div>
              <div className="flex justify-between py-2.5">
                <span className="text-muted-foreground">User ID</span>
                <span className="text-foreground font-mono text-xs">
                  {user?.id.slice(0, 12)}...
                </span>
              </div>
            </div>
          </div>

          {/* Gemini Key */}
          <div className="p-6 surface-card rounded-2xl apple-intelligence-aura">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-foreground">
                  Gemini API Key
                </h3>
                <p className="text-xs text-muted-foreground">
                  AES-encrypted in Supabase for AI insights &amp; hints
                </p>
              </div>
            </div>

            {apiKeyMessage && (
              <div
                className={`mb-4 p-3 rounded-xl text-xs border ${
                  apiKeyMessage.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                    : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400"
                }`}
              >
                {apiKeyMessage.text}
              </div>
            )}

            {savedGeminiKey ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">
                    Key active
                  </span>
                  <span className="text-muted-foreground font-mono ml-auto">
                    {savedGeminiKey.slice(0, 8)}...{savedGeminiKey.slice(-4)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 rounded-full apple-glass-pill text-xs"
                    onClick={() => setShowApiKey(!showApiKey)}
                    disabled={savingKey}
                  >
                    {showApiKey ? "Cancel" : "Update Key"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 rounded-full text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
                    onClick={handleRemoveApiKey}
                    disabled={savingKey}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl mb-4 text-xs">
                <p className="text-amber-700 dark:text-amber-400 font-medium">
                  No Gemini API key connected yet.
                </p>
                <a
                  href="https://aistudio.google.com/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline mt-1 inline-block font-medium"
                >
                  Get a free key from Google AI Studio →
                </a>
              </div>
            )}

            {(showApiKey || !savedGeminiKey) && (
              <div className="space-y-3 mt-4 pt-4 border-t border-border">
                <div>
                  <label
                    htmlFor="geminiKey"
                    className="block text-xs font-medium text-foreground mb-1.5"
                  >
                    Gemini API Key
                  </label>
                  <input
                    type="password"
                    id="geminiKey"
                    value={geminiKey}
                    onChange={(e) => setGeminiKey(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl surface-input text-sm font-mono"
                    placeholder="AIza..."
                  />
                </div>
                <Button
                  size="sm"
                  className="h-9 px-5 rounded-full apple-button-prominent text-xs font-medium"
                  onClick={handleSaveApiKey}
                  disabled={savingKey}
                >
                  {savingKey ? "Saving..." : "Save API Key"}
                </Button>
              </div>
            )}
          </div>

          {/* Password */}
          <div className="p-6 surface-card rounded-2xl">
            <div className="flex items-center gap-2.5 mb-4">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-sm text-foreground">
                Change Password
              </h3>
            </div>

            {message && (
              <div
                className={`mb-4 p-3 rounded-xl text-xs border ${
                  message.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                    : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400"
                }`}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-3.5">
              <div>
                <label
                  htmlFor="newPassword"
                  className="block text-xs font-medium text-foreground mb-1"
                >
                  New Password
                </label>
                <input
                  type="password"
                  id="newPassword"
                  value={passwords.new}
                  onChange={(e) =>
                    setPasswords({ ...passwords, new: e.target.value })
                  }
                  className="w-full h-10 px-3.5 rounded-xl surface-input text-sm"
                  placeholder="At least 8 characters"
                  minLength={8}
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-xs font-medium text-foreground mb-1"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={passwords.confirm}
                  onChange={(e) =>
                    setPasswords({ ...passwords, confirm: e.target.value })
                  }
                  className="w-full h-10 px-3.5 rounded-xl surface-input text-sm"
                  placeholder="Repeat new password"
                  minLength={8}
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={updating}
                size="sm"
                className="h-9 px-5 rounded-full apple-button-prominent text-xs font-medium"
              >
                {updating ? "Updating..." : "Update Password"}
              </Button>
            </form>
          </div>

          {/* Sign out */}
          <div className="p-6 surface-card rounded-2xl flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-sm text-foreground">Sign Out</h3>
              <p className="text-xs text-muted-foreground">
                End your session on this browser.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="h-9 rounded-full apple-glass-pill text-xs"
              onClick={handleSignOut}
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
