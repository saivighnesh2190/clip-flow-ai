"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  Loader2,
} from "lucide-react";

interface PlatformConnectionProps {
  onConnect: (platform: string, username: string) => void;
  onDisconnect: (platform: string) => void;
  connectedPlatforms: { platform: string; username: string }[];
}

const platforms = [
  {
    id: "codeforces",
    name: "Codeforces",
    subtitle: "Contest rating & tag breakdown",
    placeholder: "Enter handle (e.g. tourist)",
    profileUrl: (username: string) =>
      `https://codeforces.com/profile/${username}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
        <rect x="2.5" y="10" width="4.5" height="11" rx="1.5" fill="#318CE7" />
        <rect x="9.5" y="3.5" width="4.5" height="17.5" rx="1.5" fill="#2563EB" />
        <rect x="16.5" y="12.5" width="4.5" height="8.5" rx="1.5" fill="#EF4444" />
      </svg>
    ),
  },
  {
    id: "leetcode",
    name: "LeetCode",
    subtitle: "Solved counts & contest standing",
    placeholder: "Enter username (e.g. neetcode)",
    profileUrl: (username: string) => `https://leetcode.com/u/${username}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
        <path
          d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.874 5.874 0 0 0 .749 1.838 5.606 5.606 0 0 0 1.554 1.591l4.032 2.548a1.373 1.373 0 0 0 1.942-.511 1.376 1.376 0 0 0-.512-1.943l-3.968-2.507a3.02 3.02 0 0 1-.844-.863 3.003 3.003 0 0 1-.406-.994 3.064 3.064 0 0 1-.036-1.284 3.026 3.026 0 0 1 .665-1.155l3.854-4.126 5.406-5.788a1.375 1.375 0 0 0-.962-2.355z"
          fill="#FFA116"
        />
        <path
          d="M9.833 13.921a1.377 1.377 0 0 0 0 2.753h8.334a1.377 1.377 0 0 0 0-2.753H9.833z"
          fill="#A0A0A0"
        />
      </svg>
    ),
  },
];

export default function PlatformConnection({
  onConnect,
  onDisconnect,
  connectedPlatforms,
}: PlatformConnectionProps) {
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleConnect = async (platformId: string) => {
    const username = inputValues[platformId]?.trim();
    if (!username) {
      setErrors({ ...errors, [platformId]: "Please enter a username" });
      return;
    }

    setLoading(platformId);
    setErrors({});

    try {
      const response = await fetch(
        `/api/stats?platform=${platformId}&username=${encodeURIComponent(username)}`
      );
      const data = await response.json();

      if (data.success && data.data?.user) {
        onConnect(platformId, username);
        setInputValues({ ...inputValues, [platformId]: "" });
      } else {
        setErrors({ ...errors, [platformId]: data.error || "User not found" });
      }
    } catch {
      setErrors({
        ...errors,
        [platformId]: "Unable to verify handle right now. Please try again.",
      });
    } finally {
      setLoading(null);
    }
  };

  const isConnected = (platformId: string) =>
    connectedPlatforms.some((p) => p.platform === platformId);

  const getConnectedUsername = (platformId: string) =>
    connectedPlatforms.find((p) => p.platform === platformId)?.username;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {platforms.map((platform) => {
        const connected = isConnected(platform.id);
        const username = getConnectedUsername(platform.id);

        return (
          <div
            key={platform.id}
            className="surface-card surface-card-interactive rounded-2xl p-5 flex flex-col justify-between gap-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl surface-inset flex items-center justify-center shrink-0">
                  {platform.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm text-foreground tracking-tight">
                    {platform.name}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate">
                    {platform.subtitle}
                  </p>
                </div>
              </div>

              {connected ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Connected
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary border border-border text-[11px] font-medium text-muted-foreground shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                  Not linked
                </span>
              )}
            </div>

            {/* Body */}
            {connected && username ? (
              <div className="p-3 rounded-xl surface-inset flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-semibold shrink-0">
                    {username.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-semibold text-foreground truncate">
                        @{username}
                      </span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                      Public handle synced
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={platform.profileUrl(username)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7 h-7 rounded-full apple-glass-pill flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={`Open ${platform.name} profile`}
                    title="View profile"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onDisconnect(platform.id)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium text-muted-foreground hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                  >
                    Disconnect
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputValues[platform.id] || ""}
                    onChange={(e) =>
                      setInputValues({
                        ...inputValues,
                        [platform.id]: e.target.value,
                      })
                    }
                    placeholder={platform.placeholder}
                    aria-label={`${platform.name} username`}
                    className="flex-1 h-9 px-3.5 rounded-full surface-input text-xs font-mono placeholder:text-muted-foreground/70"
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleConnect(platform.id)
                    }
                  />
                  <Button
                    size="sm"
                    className="h-9 px-4 rounded-full apple-button-prominent text-xs font-medium shrink-0"
                    onClick={() => handleConnect(platform.id)}
                    disabled={loading === platform.id}
                  >
                    {loading === platform.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <>
                        Connect
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </Button>
                </div>

                {errors[platform.id] && (
                  <p className="text-xs text-rose-600 dark:text-rose-400 px-2">
                    {errors[platform.id]}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
