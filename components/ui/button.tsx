import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex items-center justify-center gap-2 text-center leading-tight whitespace-normal sm:whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#1B1B1B] text-white hover:bg-[#2A2636] shadow-[0_12px_32px_rgba(27,27,27,0.18)] hover:shadow-[0_16px_38px_rgba(139,103,206,0.28)] dark:bg-white dark:text-[#08070D] dark:hover:bg-[#F3EEFF] dark:shadow-[0_0_32px_rgba(139,103,206,0.25)]",
        violet:
          "bg-[#754FBE] text-white hover:bg-[#6641AD] shadow-[0_12px_30px_rgba(139,103,206,0.36)] hover:shadow-[0_16px_38px_rgba(139,103,206,0.48)]",
        secondary:
          "bg-surface-raised text-ink border border-line hover:border-[#8B67CE]/45 hover:bg-surface-sunken shadow-[0_4px_16px_rgba(27,27,27,0.04)]",
        ghost:
          "text-ink-muted hover:text-ink hover:bg-ink/[0.05] dark:hover:bg-white/[0.07]",
        outline:
          "bg-surface-raised text-ink border border-line hover:border-[#8B67CE]/60",
        lightOnDark:
          "bg-white text-[#1B1B1B] hover:bg-[#F5F1FD] shadow-[0_12px_36px_rgba(139,103,206,0.35)]",
      },
      size: {
        sm: "min-h-9 px-4 py-1.5 text-xs",
        md: "min-h-11 px-6 py-2 text-sm",
        lg: "min-h-12 px-7 py-2.5 text-[15px]",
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
        suppressHydrationWarning
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
