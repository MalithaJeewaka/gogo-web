"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { WorkCaseCard } from "@/components/ui/work-case-card";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { workCases } from "@/lib/site-content";
import { pageHref, sectionIds } from "@/lib/navigation";

/** "Done the GOGO way": three cases on the home page, and a link to all our work. */
export function SelectedWorkSection() {
  const { t, locale } = useLocaleCurrency();
  const copy = t.work;

  return (
    <section id={sectionIds.ourWork} aria-labelledby="work-title" className="relative bg-transparent py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader headingId="work-title" title={copy.title} description={copy.subtitle} />
          <Link
            href={pageHref(locale, "/work")}
            className="hidden min-h-12 shrink-0 items-center gap-2 self-start rounded-full bg-surface-raised px-5 text-[15px] font-semibold text-ink ring-1 ring-line transition-colors hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple sm:inline-flex sm:self-end"
          >
            {copy.seeAll}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {workCases.map((item) => (
            <WorkCaseCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href={pageHref(locale, "/work")}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-surface-raised px-5 text-[15px] font-semibold text-ink ring-1 ring-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
          >
            {copy.seeAll}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
