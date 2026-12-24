"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ExternalLink, ArrowRight, Loader2 } from "lucide-react";

interface PlatformConnectionProps {
  onConnect: (platform: string, username: string) => void;
  onDisconnect: (platform: string) => void;
  connectedPlatforms: { platform: string; username: string }[];
}

const platforms = [
  {
    id: "codeforces",
    code: "CF",
    name: "Codeforces",
    subtitle: "REST API • Ratings & problem tags",
    placeholder: "handle (e.g. tourist)",
    quickFill: "tourist",
    profileUrl: (username: string) =>
      `https://codeforces.com/profile/${username}`,
  },
  {
    id: "leetcode",
    code: "LC",
    name: "LeetCode",
    subtitle: "GraphQL • Difficulty & contest standing",
    placeholder: "username (e.g. neetcode)",
    quickFill: "neetcode",
    profileUrl: (username: string) => `https://leetcode.com/u/${username}`,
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
      setErrors({ ...errors, [platformId]: "Enter a public handle first." });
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
        setErrors({ ...errors, [platformId]: data.error || "Handle not found." });
      }
    } catch {
      setErrors({
        ...errors,
        [platformId]: "Network request failed. Please try again.",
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
    <div className="bento-frame rounded-md overflow-hidden grid-cols-1 md:grid-cols-2">
      {platforms.map((platform) => {
        const connected = isConnected(platform.id);
        const username = getConnectedUsername(platform.id);

        return (
          <div key={platform.id} className="bento-cell p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-[4px] border border-border bg-surface-2 flex items-center justify-center font-mono text-xs font-bold text-foreground shrink-0">
                  {platform.code}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-sm text-foreground tracking-tight">
                    {platform.name}
                  </h3>
                  <p className="font-mono text-[10px] text-muted-foreground truncate">
                    {platform.subtitle}
                  </p>
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-[3px] font-mono text-[10px] font-semibold shrink-0 ${
                  connected
                    ? "bg-mint-soft text-mint"
                    : "border border-border text-muted-foreground"
                }`}
              >
                {connected ? "LINKED" : "OFFLINE"}
              </span>
            </div>

            {connected && username ? (
              <div className="px-3.5 py-2.5 rounded-[4px] bg-background border border-border flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0 font-mono text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-mint shrink-0" />
                  <span className="text-foreground font-semibold truncate">
                    @{username}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={platform.profileUrl(username)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={`Open ${platform.name} profile`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onDisconnect(platform.id)}
                    className="font-mono text-[10px] uppercase text-muted-foreground hover:text-rose-signal transition-colors cursor-pointer"
                  >
                    unlink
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
                    aria-label={`${platform.name} handle`}
                    className="flex-1 h-9 px-3 rounded-[4px] field-input font-mono text-xs"
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleConnect(platform.id)
                    }
                  />
                  <Button
                    size="sm"
                    onClick={() => handleConnect(platform.id)}
                    disabled={loading === platform.id}
                    className="h-9 px-4"
                  >
                    {loading === platform.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <>
                        Link
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </Button>
                </div>

                {errors[platform.id] ? (
                  <p className="font-mono text-[11px] text-rose-signal">
                    {errors[platform.id]}
                  </p>
                ) : (
                  <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                    <span>Try:</span>
                    <button
                      type="button"
                      onClick={() =>
                        setInputValues({
                          ...inputValues,
                          [platform.id]: platform.quickFill,
                        })
                      }
                      className="text-foreground hover:text-mint underline underline-offset-2 cursor-pointer"
                    >
                      {platform.quickFill}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
