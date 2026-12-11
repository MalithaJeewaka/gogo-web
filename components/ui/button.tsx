import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // Labels may wrap on phones (long Sinhala labels), never on wider screens
  "inline-flex items-center justify-center gap-2 text-center leading-tight whitespace-normal sm:whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#18181B] text-white hover:bg-[#27272A] shadow-[0_10px_28px_rgba(24,24,27,0.16)] dark:bg-white dark:text-[#060609] dark:hover:bg-zinc-100 dark:shadow-[0_0_28px_rgba(255,255,255,0.14)]",
        violet:
          // #7A54BE keeps white text above 4.5:1 (the brand #8C67CE is 4.25:1)
          "bg-[#7A54BE] text-white hover:bg-[#6B4BAE] shadow-[0_10px_28px_rgba(140,103,206,0.32)]",
        secondary:
          "bg-white text-[#18181B] border border-zinc-200 hover:bg-zinc-100 hover:border-zinc-300 dark:bg-[#14141D] dark:text-zinc-100 dark:border-white/10 dark:hover:bg-[#1C1C28] dark:hover:border-white/20",
        ghost:
          "text-zinc-600 hover:text-[#18181B] hover:bg-zinc-900/[0.06] dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/[0.06]",
        outline:
          "bg-white text-[#18181B] border border-zinc-200 hover:border-[#8C67CE]/60 dark:bg-[#14141D] dark:text-zinc-100 dark:border-white/10 dark:hover:border-[#8C67CE]/60 dark:hover:text-white",
        lightOnDark:
          "bg-white text-[#060609] hover:bg-zinc-100 shadow-[0_8px_28px_rgba(255,255,255,0.16)]",
      },
      size: {
        sm: "min-h-9 px-4 py-1.5 text-xs",
        md: "min-h-11 px-6 py-2 text-sm",
        lg: "min-h-12 px-7 py-2.5 text-[15px] font-semibold",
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
        // Edge's autofill adds fdprocessedid to buttons before React hydrates
        suppressHydrationWarning
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
