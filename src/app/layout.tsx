import type { Metadata } from "next";
import { Geist, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ClipFlow — Precision Algorithmic Telemetry & DSA Diagnostics",
  description:
    "Unified progress telemetry across LeetCode and Codeforces. Contest rating curves, pattern-gap diagnostics, and zero-spoiler 4-tier hint ladders.",
  keywords: [
    "DSA",
    "LeetCode",
    "Codeforces",
    "algorithmic interview",
    "competitive programming",
    "AI DSA tracker",
  ],
  authors: [{ name: "N Sai Vighnesh" }],
  openGraph: {
    title: "ClipFlow — Precision Algorithmic Telemetry & DSA Diagnostics",
    description:
      "Unified telemetry across LeetCode and Codeforces with contest rating curves and pattern-gap diagnostics.",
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
        className={`${geist.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased terminal-canvas text-foreground min-h-screen`}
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
