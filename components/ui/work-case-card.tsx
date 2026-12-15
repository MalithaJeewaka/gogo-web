"use client";

import React from "react";
import { Clock3, Sparkles } from "@/components/ui/icons";
import { SpotlightCard } from "@/components/ui/brand-primitives";
import { WorkCover } from "@/components/ui/work-covers";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import type { WorkCase } from "@/lib/site-content";
import { tones, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

/** Project card: interactive product cover, summary, key build, role and stack. */
export function WorkCaseCard({ item, className }: { item: WorkCase; className?: string }) {
  const { t } = useLocaleCurrency();
  const copy = t.work;
  const c = copy.cases[item.id];
  const tone = tones[item.tone];

  return (
    <SpotlightCard
      accent={tone.glow}
      className={cn("group/case flex h-full flex-col p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5", className)}
      contentClassName="flex h-full flex-col"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] ring-1 ring-black/10 dark:ring-white/10">
        <WorkCover id={item.id} />
      </div>

      <div className="mt-5 flex flex-1 flex-col px-1">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-surface-sunken/80 px-3 py-1 text-xs font-bold text-ink">
          <span className="h-2 w-2 rounded-full ring-1 ring-black/15" style={{ backgroundColor: item.accent }} aria-hidden="true" />
          {c.category}
        </span>

        <h3 className="font-display mt-3.5 text-xl font-extrabold tracking-[-0.025em] text-ink">{c.title}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{c.summary}</p>

        <div className="mt-4 flex-1">
          <div className="rounded-2xl border border-line bg-surface-sunken/60 p-3.5 dark:bg-white/[0.03]">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-brand-purple-text">
              <Sparkles className="h-3.5 w-3.5" style={{ color: tone.hex }} aria-hidden="true" />
              {copy.highlightLabel}
            </span>
            <p className="mt-1 text-[13.5px] font-semibold leading-snug text-ink">{c.highlight}</p>
          </div>
        </div>

        <p className="mt-4 text-[13px] leading-snug text-ink-muted">
          <span className="font-semibold text-ink">{copy.roleLabel}:</span> {c.role}
        </p>

        <ul aria-label={copy.stackLabel} className="mt-3 flex flex-wrap gap-1.5">
          {item.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-surface-sunken px-2.5 py-1 font-mono text-[11.5px] font-semibold text-ink-muted ring-1 ring-line"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}

export function ComingSoonCard({ title, text, tone }: { title: string; text: string; tone: Tone }) {
  return (
    <article className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 rounded-[28px] border border-dashed border-line bg-surface-raised/60 p-8 text-center">
      <span className={cn("flex h-13 w-13 items-center justify-center rounded-2xl", tones[tone].tile)} aria-hidden="true">
        <Clock3 className="h-6 w-6" />
      </span>
      <h3 className="font-display text-lg font-extrabold text-ink">{title}</h3>
      <p className="max-w-xs text-[14px] text-ink-muted">{text}</p>
    </article>
  );
}
