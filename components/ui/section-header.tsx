import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  /** @deprecated Eyebrow pills were removed (brief 4.3). Still accepted, never rendered, so off-page sections compile. */
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** id for the heading, so the section can use aria-labelledby. */
  headingId?: string;
}

/**
 * Section title and one supporting sentence. No eyebrow pill and no scroll
 * animation (brief 4.3 and the motion budget): the heading states the point.
 */
export function SectionHeader({
  title,
  description,
  align = "left",
  className,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <h2
        id={headingId}
        className="text-3xl font-bold tracking-[-0.03em] text-ink text-balance sm:text-4xl lg:text-[44px] lg:leading-[1.08]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">{description}</p>
      )}
    </div>
  );
}
