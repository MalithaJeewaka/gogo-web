import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { productsData } from "@/lib/products-data";
import { industriesData } from "@/lib/industries-data";
import { BookDemoButton } from "@/components/pages/book-demo-button";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Enterprise Solutions Architecture",
  description:
    "Explore how GOGO Digital Labs connects software, automation, and applied intelligence into measurable business impact.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-white dark:bg-[#050507] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full border border-violet-300 bg-violet-50 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300">
            Solutions Architecture
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Connected systems built around how real businesses operate.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            Whether you need an immediate Point of Sale rollout, unified ERP and distribution governance, or custom workflow automation, our platforms adapt to your commercial reality.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookDemoButton label="Book a Solutions Consultation" />
            <Button variant="secondary" size="lg" asChild>
              <Link href="/#roi-calculator">Estimate Operational ROI</Link>
            </Button>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {productsData.map((product) => (
            <div
              key={product.slug}
              className="rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-6 sm:p-7 flex flex-col justify-between dark:border-white/10 dark:bg-[#0a0a10]"
            >
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
                  {product.status}
                </span>
                <h2 className="mt-2 text-xl font-semibold text-zinc-950 dark:text-white">
                  {product.name}
                </h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{product.summary}</p>
                <ul className="mt-4 space-y-1.5">
                  {product.outcomes.slice(0, 2).map((out) => (
                    <li
                      key={out}
                      className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-white/8">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A64D6] hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200"
                >
                  Inspect {product.shortName}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-6 sm:p-8 dark:border-white/10 dark:bg-[#09090f]">
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
            Explore Solutions by Industry
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {industriesData.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs font-medium text-zinc-800 hover:border-[#8A64D6] hover:text-[#8A64D6] dark:border-white/8 dark:bg-white/[0.02] dark:text-zinc-200 dark:hover:border-violet-400/50 dark:hover:text-white transition-colors"
              >
                {ind.shortName} →
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
