import React from "react";
import { TriDots } from "@/components/ui/brand-primitives";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  headingId?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <div className={cn("mb-3.5 flex items-center gap-2", align === "center" && "justify-center")}>
          <span data-tridot-anchor="section" className="inline-flex items-center">
            <TriDots size="sm" />
          </span>
          <span
            className={cn(
              "font-mono text-xs font-semibold uppercase tracking-[0.14em]",
              dark ? "text-[#CBB6F8]" : "text-brand-purple-text"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        id={headingId}
        className={cn(
          "font-display text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl lg:text-[46px] lg:leading-[1.06]",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-base leading-relaxed sm:text-[17px]",
            dark ? "text-white/70" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
