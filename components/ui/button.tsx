import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#050507] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#0B0B10] text-white hover:bg-[#1C1C26] shadow-[0_8px_24px_rgba(11,11,16,0.16)] dark:bg-[#F4F4F6] dark:text-[#050507] dark:hover:bg-white dark:shadow-[0_0_24px_rgba(255,255,255,0.12)]",
        violet:
          "bg-[#8A64D6] text-white hover:bg-[#7A52C8] shadow-[0_10px_28px_rgba(138,100,214,0.28)] border border-violet-400/30",
        secondary:
          "bg-white text-[#0B0B10] border border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300 shadow-sm dark:bg-white/[0.06] dark:text-[#F4F4F6] dark:border-white/12 dark:hover:bg-white/[0.11] dark:hover:border-white/25 backdrop-blur-md",
        ghost:
          "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/[0.06]",
        outline:
          "border border-zinc-300 bg-transparent text-zinc-800 hover:border-violet-500 hover:text-violet-700 hover:bg-violet-50 dark:border-white/15 dark:text-zinc-200 dark:hover:border-violet-400/50 dark:hover:text-white dark:hover:bg-violet-500/[0.06]",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-sm font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
