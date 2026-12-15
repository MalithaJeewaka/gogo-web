"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { WorkCaseCard } from "@/components/ui/work-case-card";
import { Reveal } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { featuredWorkCount, workCases } from "@/lib/site-content";
import { pageHref, sectionIds } from "@/lib/navigation";

export function SelectedWorkSection() {
  const { t, locale } = useLocaleCurrency();
  const copy = t.work;

  return (
    <section
      id={sectionIds.ourWork}
      aria-labelledby="work-title"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <SectionAtmosphere variant="gallery" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="SELECTED WORK"
              headingId="work-title"
              title={copy.title}
              description={copy.subtitle}
            />
            <Link
              href={pageHref(locale, "/work")}
              className="group/all hidden min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line bg-surface-raised px-5 text-sm font-bold text-ink transition-all hover:border-[#8B67CE]/45 hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple sm:inline-flex sm:self-end"
            >
              {copy.seeAll}
              <ArrowUpRight
                className="h-4 w-4 text-[#8B67CE] transition-transform duration-200 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {workCases.slice(0, featuredWorkCount).map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.07}>
              <WorkCaseCard item={item} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href={pageHref(locale, "/work")}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-line bg-surface-raised px-5 text-sm font-bold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
          >
            {copy.seeAll}
            <ArrowUpRight className="h-4 w-4 text-[#8B67CE]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
