"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BrandMark } from "@/components/BrandMark";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import {
  Github,
  LayoutDashboard,
  User as UserIcon,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

const publicNavLinks = [
  { label: "Features", href: "/#features" },
  { label: "Diagnostic", href: "/#diagnostic-demo" },
  { label: "Workflow", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Workspace", href: "/dashboard" },
];

const authNavLinks = [
  { label: "Workspace", href: "/dashboard" },
  { label: "Analytics", href: "/analytics" },
  { label: "Profile", href: "/profile" },
  { label: "Pricing", href: "/pricing" },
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
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto rounded-2xl sm:rounded-full apple-island-dock pointer-events-auto px-3.5 sm:px-5 py-2"
      >
        <div className="flex items-center justify-between gap-3">
          {/* Logo & Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <BrandMark className="transition-transform group-hover:scale-105" />
            <span className="text-sm font-semibold tracking-tight text-foreground">
              ClipFlow
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-0.5 surface-inset rounded-full p-1">
            {navLinks.map((link) => {
              const isActive =
                link.href !== "/#features" &&
                !link.href.startsWith("/#") &&
                pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3.5 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-card text-foreground shadow-xs border border-border/80"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTAs & Utilities */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href="https://github.com/saivighnesh2190/clip-flow-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full apple-glass-pill flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="View ClipFlow on GitHub"
              title="GitHub Repository"
            >
              <Github className="w-4 h-4" />
            </a>

            <ThemeToggle />

            {loading ? (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 text-xs font-medium text-muted-foreground hover:text-foreground rounded-full px-3"
                  asChild
                >
                  <Link href="/login">Sign in</Link>
                </Button>
                <Button
                  size="sm"
                  className="h-8 text-xs font-medium apple-button-prominent rounded-full px-3.5"
                  asChild
                >
                  <Link href="/signup" className="flex items-center gap-1">
                    Get started
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </Button>
              </div>
            ) : user ? (
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  className="h-8 text-xs font-medium apple-button-prominent rounded-full px-3.5"
                  asChild
                >
                  <Link href="/dashboard" className="flex items-center gap-1.5">
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    Workspace
                  </Link>
                </Button>
                <Link
                  href="/profile"
                  className="w-8 h-8 rounded-full apple-glass-pill flex items-center justify-center text-xs font-semibold text-foreground transition-colors"
                  aria-label="Profile Settings"
                >
                  {user.email?.charAt(0).toUpperCase() || (
                    <UserIcon className="w-3.5 h-3.5" />
                  )}
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 text-xs font-medium text-muted-foreground hover:text-foreground rounded-full px-3"
                  asChild
                >
                  <Link href="/login">Sign in</Link>
                </Button>
                <Button
                  size="sm"
                  className="h-8 text-xs font-medium apple-button-prominent rounded-full px-3.5"
                  asChild
                >
                  <Link href="/signup" className="flex items-center gap-1">
                    Get started
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-8 h-8 rounded-full text-muted-foreground hover:text-foreground apple-glass-pill flex items-center justify-center transition-colors"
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
        </div>

        {/* Mobile Flyout */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-border space-y-2 animate-fade-in">
            <div className="flex flex-col space-y-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-xl transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-2.5 border-t border-border flex flex-col gap-2">
              {user ? (
                <>
                  <Button
                    size="sm"
                    className="w-full h-9 text-xs font-medium apple-button-prominent rounded-full"
                    asChild
                  >
                    <Link
                      href="/dashboard"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Open Workspace
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full h-9 text-xs font-medium apple-glass-pill rounded-full"
                    asChild
                  >
                    <Link
                      href="/profile"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Account Settings
                    </Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full h-9 text-xs font-medium apple-glass-pill rounded-full"
                    asChild
                  >
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sign in
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    className="w-full h-9 text-xs font-medium apple-button-prominent rounded-full"
                    asChild
                  >
                    <Link
                      href="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Get started free
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
