import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  Workflow,
} from "@/components/ui/icons";
import { getProductBySlug, productsData } from "@/lib/products-data";
import { Badge } from "@/components/ui/badge";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { features } from "@/lib/features";

const productIcons = { Store, Layers, Truck, Cpu, Workflow, Sparkles };

// Placeholder slug used while the pages are hidden: Cache Components needs at least one param.
const HIDDEN_SLUG = "__hidden__";

export function generateStaticParams() {
  // Hidden while features.productPages is false
  if (!features.productPages) return [{ slug: HIDDEN_SLUG }];
  return productsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  // Hidden while features.productPages is false: don't touch params, keep out of search results
  if (!features.productPages) return { robots: { index: false, follow: false } };
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Hidden while features.productPages is false
  if (!features.productPages) notFound();
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const Icon = productIcons[product.iconName];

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
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#8C67CE] shadow-xs">
              <Icon className="h-6 w-6" />
            </div>
            <Badge
              variant={
                product.status === "Available Now"
                  ? "emerald"
                  : product.status === "Modular Deployment"
                    ? "violet"
                    : product.status === "Custom Implementation"
                      ? "indigo"
                      : "amber"
              }
            >
              {product.status}
            </Badge>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#18181B] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-[#8C67CE]">
            {product.tagline}
          </p>
          <p className="mt-3 max-w-2xl text-base text-zinc-600">
            {product.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <FreeCheckButton />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-[#F7F7FA] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8C67CE]">
              Capabilities
            </p>
            <ul className="mt-4 space-y-2.5">
              {product.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2 text-sm text-zinc-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15AD41]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#F7F7FA] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8C67CE]">
              Outcomes
            </p>
            <ul className="mt-4 space-y-2.5">
              {product.outcomes.map((out) => (
                <li key={out} className="rounded-xl bg-white p-3 text-xs text-zinc-700 shadow-xs">
                  {out}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#F7F7FA] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8C67CE]">
              Architecture
            </p>
            <ul className="mt-4 space-y-2.5">
              {product.architectureNotes.map((note) => (
                <li key={note} className="flex items-start gap-2 text-xs text-zinc-700">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8C67CE]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
