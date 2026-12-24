"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BrandMark } from "@/components/BrandMark";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { Github, Menu, X, ArrowUpRight, User as UserIcon } from "lucide-react";

const publicNavLinks = [
  { label: "Architecture", href: "/#features", index: "01" },
  { label: "Diagnostic", href: "/#diagnostic-demo", index: "02" },
  { label: "Pricing", href: "/pricing", index: "03" },
  { label: "Workspace", href: "/dashboard", index: "04" },
];

const authNavLinks = [
  { label: "Workspace", href: "/dashboard", index: "01" },
  { label: "Analytics", href: "/analytics", index: "02" },
  { label: "Profile", href: "/profile", index: "03" },
  { label: "Pricing", href: "/pricing", index: "04" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        setUser(user);
      } catch (e) {
        console.error("Auth check failed:", e);
      } finally {
        setLoading(false);
      }
    };
    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const navLinks = user ? authNavLinks : publicNavLinks;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 topbar-surface">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[60px] flex items-center justify-between gap-4"
      >
        {/* Left: Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <BrandMark className="transition-transform group-hover:scale-105" />
          <span className="font-display text-[15px] font-bold tracking-tight text-foreground">
            ClipFlow
          </span>
          <span className="hidden lg:inline-block ml-1 px-1.5 py-0.5 rounded-[3px] border border-border font-mono text-[10px] text-muted-foreground leading-none">
            DSA
          </span>
        </Link>

        {/* Center: Hairline-ruled monospace nav links */}
        <div className="hidden md:flex items-center h-full">
          {navLinks.map((link) => {
            const isActive =
              !link.href.startsWith("/#") && pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative h-full px-4 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span
                  className={
                    isActive
                      ? "text-mint"
                      : "text-muted-foreground/50"
                  }
                >
                  {link.index}
                </span>
                <span>{link.label}</span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-4 right-4 h-[2px] dot-mint"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Utilities & Actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <a
            href="https://github.com/saivighnesh2190/clip-flow-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-[5px] border border-border hover:border-[var(--line-strong)] hover:bg-surface-2 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            aria-label="View ClipFlow on GitHub"
            title="GitHub Repository"
          >
            <Github className="w-3.5 h-3.5" />
          </a>

          <ThemeToggle />

          <span className="h-5 w-px bg-border mx-1" aria-hidden="true" />

          {!loading && user ? (
            <div className="flex items-center gap-2">
              <Button size="sm" asChild>
                <Link href="/dashboard">
                  Console
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
              <Link
                href="/profile"
                className="w-8 h-8 rounded-[5px] border border-border hover:border-[var(--line-strong)] bg-surface-2 flex items-center justify-center font-mono text-xs font-semibold text-foreground transition-colors"
                aria-label="Profile Settings"
              >
                {user.email?.charAt(0).toUpperCase() || (
                  <UserIcon className="w-3.5 h-3.5" />
                )}
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Sign in</Link>
              </Button>
              <Button size="sm" variant="mint" asChild>
                <Link href="/dashboard">
                  Launch
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-8 h-8 rounded-[5px] border border-border flex items-center justify-center text-foreground hover:bg-surface-2 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-4 animate-fade-in">
          <div className="divide-y divide-border border border-border rounded-md bg-surface-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center justify-between px-3.5 py-3 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-surface-2 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-mint">{link.index}</span>
                  <span>{link.label}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {user ? (
              <>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                    Profile
                  </Link>
                </Button>
                <Button variant="mint" size="sm" asChild>
                  <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    Console
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    Sign in
                  </Link>
                </Button>
                <Button variant="mint" size="sm" asChild>
                  <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    Launch
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
