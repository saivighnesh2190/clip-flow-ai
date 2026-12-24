import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ClipFlow — DSA Progress Intelligence & Pattern Diagnostics",
  description:
    "Unified telemetry across LeetCode and Codeforces. Automated pattern-gap diagnostics, contest rating tracking, and progressive zero-spoiler AI drills.",
  keywords: [
    "DSA",
    "LeetCode",
    "Codeforces",
    "CodeChef",
    "algorithmic interview",
    "AI DSA tracker",
    "competitive programming",
  ],
  authors: [{ name: "N Sai Vighnesh" }],
  openGraph: {
    title: "ClipFlow — DSA Progress Intelligence & Pattern Diagnostics",
    description:
      "Unified telemetry across LeetCode and Codeforces with automated pattern-gap diagnostics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased apple-canvas-ambient text-foreground min-h-screen selection:bg-primary/20 selection:text-primary`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
