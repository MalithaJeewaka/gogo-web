"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "@/components/ui/icons";
import { ComingSoonCard, WorkCaseCard } from "@/components/ui/work-case-card";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { workCases } from "@/lib/site-content";
import { categoryTone, portfolioCategories, portfolioEntries } from "@/lib/portfolio";
import { homeHref } from "@/lib/navigation";
import type { PortfolioCategory } from "@/lib/i18n";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

/** /work and /si/work: every project, with honest "coming soon" slots for the next ones. */
export function PortfolioPage() {
  const { t, locale } = useLocaleCurrency();
  const p = t.portfolio;
  const [filter, setFilter] = useState<PortfolioCategory | "all">("all");

  const entries = portfolioEntries.filter((e) => filter === "all" || e.category === filter);

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={homeHref(locale)}
          className={cn("inline-flex min-h-11 items-center gap-2 rounded-full text-[15px] font-medium text-ink-muted hover:text-ink", focusRing)}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {p.backHome}
        </Link>

        <header className="mt-6 max-w-2xl">
          <h1 className="text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">{p.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{p.subtitle}</p>
        </header>

        <div role="group" aria-label={p.filtersAria} className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {(["all", ...portfolioCategories] as const).map((key) => (
            <button
              suppressHydrationWarning
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer rounded-full px-4 text-[15px] font-semibold transition-colors",
                focusRing,
                filter === key
                  ? key === "all"
                    ? "bg-[#18181B] text-white dark:bg-white dark:text-[#060609]"
                    : tones[categoryTone[key]].tile
                  : key === "all"
                    ? "bg-surface-raised text-ink ring-1 ring-line hover:bg-surface-sunken"
                    : cn(tones[categoryTone[key]].card, "text-ink ring-1", tones[categoryTone[key]].ring)
              )}
            >
              {key === "all" ? p.filterAll : p.categories[key]}
            </button>
          ))}
        </div>

        {entries.length > 0 ? (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry) => {
              if (entry.kind === "placeholder") {
                return (
                  <li key={entry.key}>
                    <ComingSoonCard
                      title={p.comingSoonTitle}
                      text={`${p.categories[entry.category]} · ${p.comingSoonText}`}
                      tone={categoryTone[entry.category]}
                    />
                  </li>
                );
              }
              const item = workCases.find((w) => w.id === entry.id);
              return item ? (
                <li key={entry.id}>
                  <WorkCaseCard item={item} />
                </li>
              ) : null;
            })}
          </ul>
        ) : (
          <p className="mt-8 rounded-3xl border-2 border-dashed border-line p-8 text-center text-base text-ink-muted">
            {p.emptyFilter}
          </p>
        )}

        <section className="mt-16 flex flex-col items-center gap-4 rounded-[32px] bg-tint-purple p-8 text-center ring-1 ring-[#7A54BE]/15 sm:p-12 dark:ring-[#CDBDF2]/10">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{p.ctaTitle}</h2>
          <p className="text-base text-ink-muted">{p.ctaText}</p>
          <FreeCheckButton className="min-h-12" />
        </section>
      </div>
    </div>
  );
}
