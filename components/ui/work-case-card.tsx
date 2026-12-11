"use client";

import React from "react";
import Image from "next/image";
import { Clock3, MessageCircle, Palette, Store } from "lucide-react";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import type { WorkCase } from "@/lib/site-content";
import { tones, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

const iconMap = { Store, MessageCircle, Palette };

/** Shown while a case has no real photo or screenshot: an illustration from its icon, never an empty box. */
export function CaseIllustration({ icon, tone }: { icon: WorkCase["icon"]; tone: Tone }) {
  const Icon = iconMap[icon];
  const color = tones[tone].hex;
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(circle at 30% 20%, ${color}38, transparent 60%), radial-gradient(circle at 80% 90%, ${color}26, transparent 55%)`,
      }}
      aria-hidden="true"
    >
      <span className="absolute h-40 w-40 rounded-full border-2 opacity-25" style={{ borderColor: color }} />
      <span className="absolute h-24 w-24 rounded-full border-2 opacity-40" style={{ borderColor: color }} />
      <span className={cn("relative flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg", tones[tone].tile)}>
        <Icon className="h-8 w-8" />
      </span>
    </div>
  );
}

/** One case: the problem, what we did, and what changed (or, for a concept, what it would do). */
export function WorkCaseCard({ item, className }: { item: WorkCase; className?: string }) {
  const { t } = useLocaleCurrency();
  const copy = t.work;
  const c = copy.cases[item.id];
  const isConcept = item.kind === "concept";
  const showFigures = item.kind === "client" && item.verified;
  const outcome = showFigures && c.outcomeVerified ? c.outcomeVerified : c.outcome;

  const tone = tones[item.tone];

  return (
    <article
      className={cn("flex h-full flex-col overflow-hidden rounded-[32px] p-4 ring-1 sm:p-5", tone.card, tone.ring, className)}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-surface-raised shadow-[0_8px_28px_rgba(24,24,27,0.05)]">
        {item.image ? (
          <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover" />
        ) : (
          <CaseIllustration icon={item.icon} tone={item.tone} />
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col px-2 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-surface-raised px-3 py-1 text-[13px] font-medium text-ink ring-1 ring-black/[0.05] dark:ring-white/10">
            {c.category}
          </span>
          <span
            className={
              isConcept
                ? "rounded-full border border-dashed border-zinc-400 px-3 py-1 text-[13px] font-medium text-zinc-700 dark:border-zinc-500 dark:text-zinc-300"
                : "rounded-full px-3 py-1 text-[13px] font-medium text-zinc-700 dark:text-zinc-300"
            }
          >
            {isConcept ? copy.conceptTag : copy.clientTag}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-ink">{c.title}</h3>

        <dl className="mt-4 flex-1 space-y-3 text-[15px] leading-relaxed">
          <div>
            <dt className="text-sm font-semibold text-ink">{copy.problem}</dt>
            <dd className="text-ink-muted">{c.problem}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-ink">{isConcept ? copy.whatWeBuilt : copy.whatWeDid}</dt>
            <dd className="text-ink-muted">{c.did}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-brand-green-text">
              {isConcept ? copy.whatItWouldDo : copy.whatChanged}
            </dt>
            <dd className="font-medium text-ink">{isConcept ? c.wouldDo : outcome}</dd>
          </div>
        </dl>

        {showFigures && c.metricsVerified && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.metricsVerified.map((metric) => (
              <li
                key={metric}
                className="rounded-full bg-surface-raised px-3 py-1 text-[13px] font-semibold text-ink"
              >
                {metric}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/** An honest empty slot on the portfolio page: where the next real project will go. */
export function ComingSoonCard({ title, text, tone }: { title: string; text: string; tone: Tone }) {
  return (
    <article
      className={cn(
        "flex h-full min-h-[280px] flex-col items-center justify-center gap-3 rounded-[32px] border-2 border-dashed border-black/10 p-8 text-center dark:border-white/15",
        tones[tone].card
      )}
    >
      <span className={cn("flex h-14 w-14 items-center justify-center rounded-2xl", tones[tone].tile)} aria-hidden="true">
        <Clock3 className="h-7 w-7" />
      </span>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="max-w-xs text-[15px] text-ink-muted">{text}</p>
    </article>
  );
}
