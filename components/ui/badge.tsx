import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#F7F7FA] text-zinc-700",
        violet: "bg-[#8C67CE]/12 text-[#6F48B5]",
        emerald: "bg-[#15AD41]/12 text-[#0F8A33]",
        amber: "bg-[#FBCA00]/22 text-[#8C6800]",
        rose: "bg-[#FC5A78]/14 text-[#D93654]",
        indigo: "bg-indigo-500/12 text-indigo-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
