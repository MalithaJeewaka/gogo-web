import React from "react";
import type { Metadata } from "next";
import { companyConfig } from "@/lib/company";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="bg-white dark:bg-[#050507] pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
          Legal · Last Updated {companyConfig.legal.lastUpdated}
        </span>
        <h1 className="text-3xl font-bold text-zinc-950 dark:text-white sm:text-4xl">
          Terms of Service
        </h1>
        <p>
          By accessing the {companyConfig.name} website, interactive product previews, and estimation tools, you agree to these terms.
        </p>
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white pt-2">
          1. Demonstration Data &amp; Estimators
        </h2>
        <p>
          Figures displayed inside the Interactive Business Intelligence Command Center, POS preview, Daily Business Briefing, and Signature Feature demonstrations are illustrative demonstration data. Outputs from the Interactive Business ROI Calculator are planning estimates only and do not constitute a financial guarantee.
        </p>
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white pt-2">
          2. Custom &amp; R&amp;D Capabilities
        </h2>
        <p>
          Products marked as Custom Implementation or R&amp;D / Custom Engineering are scoped and delivered under dedicated project agreements defining timelines, deliverables, and service levels.
        </p>
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white pt-2">
          3. Intellectual Property
        </h2>
        <p>
          All visual interfaces, brand marks, software demonstrations, and copy on this website belong to {companyConfig.name}.
        </p>
      </div>
    </div>
  );
}
