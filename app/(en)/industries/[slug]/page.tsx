import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertCircle,
  ArrowLeft,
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
} from "@/components/ui/icons";
import { getIndustryBySlug, industriesData } from "@/lib/industries-data";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { features } from "@/lib/features";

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

// Placeholder slug used while the pages are hidden: Cache Components needs at least one param.
const HIDDEN_SLUG = "__hidden__";

export function generateStaticParams() {
  // Hidden while features.industryPages is false
  if (!features.industryPages) return [{ slug: HIDDEN_SLUG }];
  return industriesData.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  // Hidden while features.industryPages is false: don't touch params, keep out of search results
  if (!features.industryPages) return { robots: { index: false, follow: false } };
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
  // Hidden while features.industryPages is false
  if (!features.industryPages) notFound();
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const Icon = industryIcons[industry.iconName];

  return (
    <div className="bg-white pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#what-we-fix"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-500 hover:text-[#18181B] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to what we fix
        </Link>

        <div className="mt-8 rounded-[32px] bg-[#F7F7FA] p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#8C67CE] shadow-xs">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8C67CE]">
                  {industry.name}
                </span>
                <p className="text-xs text-zinc-500">Industry Blueprint</p>
              </div>
            </div>
            <span className="rounded-full bg-white px-3.5 py-1 font-mono text-xs font-semibold text-[#8C67CE] shadow-xs">
              {industry.previewMetricValue}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#18181B] sm:text-5xl">
            {industry.headline}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-zinc-600">
            {industry.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <FreeCheckButton />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-[#F7F7FA] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FC5A78]">
              Friction Solved
            </p>
            <ul className="mt-4 space-y-3">
              {industry.problems.map((problem) => (
                <li key={problem} className="flex items-start gap-2.5 text-xs text-zinc-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FC5A78]" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#F7F7FA] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8C67CE]">
              Capabilities
            </p>
            <ul className="mt-4 space-y-3">
              {industry.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-xs text-zinc-700">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#8C67CE]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#F7F7FA] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#15AD41]">
              Outcomes
            </p>
            <ul className="mt-4 space-y-3">
              {industry.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2.5 text-xs text-zinc-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15AD41]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
