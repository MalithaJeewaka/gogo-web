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
    "Explore how GOGO Digital Labs connects software, web, AI, and branding into measurable business impact.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-white pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#F7F7FA] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8C67CE]">
            Solutions Architecture
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#18181B] sm:text-5xl">
            Connected systems built around real operations.
          </h1>
          <p className="mt-3 text-base text-zinc-600 sm:text-lg">
            POS, ERP, custom automation, web platforms, and applied AI tailored to your scale.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookDemoButton label="Book Consultation" />
            <Button variant="secondary" size="lg" asChild>
              <Link href="/#roi-calculator">ROI Estimator</Link>
            </Button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {productsData.map((product) => (
            <div
              key={product.slug}
              className="rounded-3xl bg-[#F7F7FA] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#8C67CE]">
                  {product.status}
                </span>
                <h2 className="mt-2 text-xl font-bold text-[#18181B]">
                  {product.name}
                </h2>
                <p className="mt-2 text-sm text-zinc-600">{product.tagline}</p>
                <ul className="mt-4 space-y-1.5">
                  {product.outcomes.slice(0, 2).map((out) => (
                    <li key={out} className="flex items-start gap-2 text-xs text-zinc-700">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15AD41]" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C67CE] hover:underline"
                >
                  Inspect {product.shortName}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-[#F7F7FA] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#18181B]">
            Explore by Industry
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {industriesData.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="rounded-xl bg-white px-4 py-3 text-xs font-semibold text-[#18181B] shadow-xs hover:text-[#8C67CE] transition-colors"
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
