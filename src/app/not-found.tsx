import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <main className="min-h-screen terminal-canvas flex items-center justify-center p-4">
      <div className="panel crosshair-corner rounded-md p-8 sm:p-10 max-w-md w-full space-y-5">
        <div className="flex items-center justify-between">
          <BrandMark size="md" />
          <span className="font-mono text-xs text-rose-signal">ERR_404</span>
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground mb-2">
            Route not found.
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This path does not exist or moved during a redesign pass.
          </p>
        </div>

        <div className="flex gap-2.5 pt-2">
          <Button variant="mint" asChild>
            <Link href="/">Return Home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">Workspace</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
