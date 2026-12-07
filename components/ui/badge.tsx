import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "bg-white/[0.06] text-zinc-300 border border-white/10",
        violet: "bg-[#8C67CE]/18 text-[#D8C4FF] border border-[#8C67CE]/35",
        emerald: "bg-[#15AD41]/18 text-[#6EE794] border border-[#15AD41]/35",
        amber: "bg-[#FBCA00]/16 text-[#FDE047] border border-[#FBCA00]/35",
        rose: "bg-[#FC5A78]/18 text-[#FDA4AF] border border-[#FC5A78]/35",
        indigo: "bg-indigo-500/18 text-indigo-300 border border-indigo-500/35",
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
