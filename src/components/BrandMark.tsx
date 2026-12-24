import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function BrandMark({ className, size = "md" }: BrandMarkProps) {
  const dimensions =
    size === "sm"
      ? "w-6 h-6 rounded-[4px]"
      : size === "lg"
      ? "w-9 h-9 rounded-[6px]"
      : "w-7 h-7 rounded-[5px]";

  const iconSize =
    size === "sm" ? "w-3.5 h-3.5" : size === "lg" ? "w-5 h-5" : "w-4 h-4";

  return (
    <div
      className={cn(
        dimensions,
        "bg-foreground text-background flex items-center justify-center shrink-0 relative",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={iconSize}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <path d="M5 7l5 5-5 5" />
        <path d="M13 17h6" stroke="var(--signal-mint)" />
      </svg>
    </div>
  );
}
