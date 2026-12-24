import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function BrandMark({ className, size = "md" }: BrandMarkProps) {
  const dimensions =
    size === "sm"
      ? "w-7 h-7 rounded-lg"
      : size === "lg"
      ? "w-10 h-10 rounded-xl"
      : "w-8 h-8 rounded-[10px]";

  const iconSize = size === "sm" ? "w-3.5 h-3.5" : size === "lg" ? "w-5 h-5" : "w-4 h-4";

  return (
    <div
      className={cn(
        dimensions,
        "bg-foreground text-background flex items-center justify-center shrink-0 shadow-xs",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={iconSize}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 7l5 5-5 5" />
        <path d="M12.5 17H19" />
      </svg>
    </div>
  );
}
