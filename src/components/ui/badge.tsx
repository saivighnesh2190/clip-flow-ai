import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-[4px] border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1.5 transition-colors",
  {
    variants: {
      variant: {
        default: "border-foreground bg-foreground text-background",
        secondary: "border-border bg-secondary text-secondary-foreground",
        destructive: "border-[var(--signal-rose)]/30 bg-rose-soft text-rose-signal",
        outline: "border-border bg-transparent text-muted-foreground",
        jade: "border-[var(--signal-mint)]/30 bg-mint-soft text-mint",
        gold: "border-[var(--signal-amber)]/30 bg-amber-soft text-amber-signal",
        rose: "border-[var(--signal-rose)]/30 bg-rose-soft text-rose-signal",
        blue: "border-[var(--signal-mint)]/30 bg-mint-soft text-mint",
        glass: "border-border bg-surface-2 text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
