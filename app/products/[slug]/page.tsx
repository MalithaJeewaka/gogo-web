import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  Workflow,
} from "lucide-react";
import { getProductBySlug, productsData } from "@/lib/products-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookDemoButton } from "@/components/pages/book-demo-button";

const productIcons = {
  Store,
  Layers,
  Truck,
  Cpu,
  Workflow,
  Sparkles,
};

export function generateStaticParams() {
  return productsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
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
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const Icon = productIcons[product.iconName];

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#products"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Products
        </Link>

        <div className="mt-8 rounded-3xl border border-white/12 bg-gradient-to-br from-violet-950/20 via-[#0a0a12] to-[#060609] p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/15 text-violet-200">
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

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-violet-300">
            {product.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <BookDemoButton
              interest={product.name}
              label={`Book ${product.shortName} Demo`}
            />
            <Button variant="secondary" size="lg" asChild>
              <Link href="/#assessment">
                Request Business Assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-[#0a0a10] p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-300">
              Core Capabilities
            </p>
            <ul className="mt-5 space-y-3">
              {product.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm text-zinc-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0a0a10] p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-300">
              Business Outcomes
            </p>
            <ul className="mt-5 space-y-3">
              {product.outcomes.map((out) => (
                <li
                  key={out}
                  className="rounded-xl border border-white/6 bg-white/[0.02] p-3 text-xs leading-relaxed text-zinc-300"
                >
                  {out}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0a0a10] p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-300">
              System Architecture
            </p>
            <ul className="mt-5 space-y-3">
              {product.architectureNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300"
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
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
