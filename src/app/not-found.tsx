import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground flex items-center justify-center p-4">
      <div className="max-w-md w-full surface-elevated rounded-2xl p-8 sm:p-10 text-center">
        <div className="flex justify-center mb-6">
          <BrandMark size="lg" />
        </div>

        <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
          Error 404
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
          Page not found
        </h1>
        <p className="text-sm text-muted-foreground mb-7 leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            asChild
            size="default"
            className="w-full sm:w-auto rounded-full apple-button-prominent px-6"
          >
            <Link href="/">Go Home</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="default"
            className="w-full sm:w-auto rounded-full apple-glass-pill px-6"
          >
            <Link href="/dashboard">Open Workspace</Link>
          </Button>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
          <Link href="/features" className="hover:text-foreground transition-colors">
            Features
          </Link>
          <Link href="/pricing" className="hover:text-foreground transition-colors">
            Pricing
          </Link>
          <Link href="/use-cases" className="hover:text-foreground transition-colors">
            Use Cases
          </Link>
          <Link href="/about" className="hover:text-foreground transition-colors">
            About
          </Link>
        </div>
      </div>
    </main>
  );
}
