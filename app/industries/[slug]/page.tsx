import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Factory,
  Globe,
  GraduationCap,
  HardHat,
  Layers,
  Leaf,
  Navigation,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { getIndustryBySlug, industriesData } from "@/lib/industries-data";
import { Button } from "@/components/ui/button";
import { BookDemoButton } from "@/components/pages/book-demo-button";

const industryIcons = {
  ShoppingBag,
  Truck,
  Building2,
  Factory,
  HardHat,
  UtensilsCrossed,
  Navigation,
  Globe,
  GraduationCap,
  Wrench,
  Leaf,
  Briefcase,
};

export function generateStaticParams() {
  return industriesData.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: `${industry.name} Software Solutions`,
    description: industry.tagline,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const Icon = industryIcons[industry.iconName];

  return (
    <div className="bg-white dark:bg-[#050507] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#industries"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All 12 Industries
        </Link>

        <div className="mt-8 rounded-3xl border border-zinc-200 bg-gradient-to-br from-violet-50/80 via-white to-amber-50/40 p-6 sm:p-10 shadow-sm dark:border-white/12 dark:bg-gradient-to-br dark:from-violet-950/20 dark:via-[#0a0a12] dark:to-[#060609]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300 bg-violet-100 text-[#8A64D6] dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
                  Industry Solution Blueprint
                </span>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {industry.name}
                </p>
              </div>
            </div>
            <span className="rounded-full border border-violet-300 bg-violet-50 px-3.5 py-1 font-mono text-xs font-medium text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-200">
              {industry.previewMetricValue}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            {industry.headline}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            {industry.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <BookDemoButton
              interest={`${industry.name} Solution`}
              label="Book Industry Demo"
            />
            <Button variant="secondary" size="lg" asChild>
              <Link href="/#assessment">
                Free Business Assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-rose-200 bg-rose-50/60 p-6 dark:border-rose-500/20 dark:bg-rose-500/[0.03]">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
              Industry Challenges Solved
            </p>
            <ul className="mt-5 space-y-3.5">
              {industry.problems.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-6 dark:border-white/10 dark:bg-[#0a0a10]">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
              Engineered Software Capabilities
            </p>
            <ul className="mt-5 space-y-3.5">
              {industry.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200"
                >
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#8A64D6] dark:text-violet-400" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 dark:border-emerald-500/20 dark:bg-emerald-500/[0.03]">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
              Potential Business Outcomes
            </p>
            <ul className="mt-5 space-y-3.5">
              {industry.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-6 sm:p-8 dark:border-white/10 dark:bg-[#0a0a10]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                Key Operational Modules for {industry.shortName}
              </h2>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Configured during onboarding to reflect your branches, tax structures, and approval rules.
              </p>
            </div>
            <Link
              href="/#bi-command"
              className="text-xs font-semibold text-[#8A64D6] hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200"
            >
              Try Interactive BI Command Center →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {industry.previewModules.map((mod, idx) => (
              <div
                key={mod}
                className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/8 dark:bg-white/[0.02]"
              >
                <span className="font-mono text-[10px] font-semibold text-[#8A64D6] dark:text-violet-300">
                  MODULE 0{idx + 1}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-white">{mod}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
