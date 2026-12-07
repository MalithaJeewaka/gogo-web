import React from "react";
import type { Metadata } from "next";
import { companyConfig } from "@/lib/company";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="bg-white pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-zinc-600">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8C67CE]">
          Legal · {companyConfig.legal.lastUpdated}
        </span>
        <h1 className="text-3xl font-bold text-[#18181B] sm:text-4xl">
          Terms of Service
        </h1>
        <p>
          By accessing {companyConfig.name}, you agree to these terms regarding interactive demos and estimation tools.
        </p>
        <h2 className="text-lg font-semibold text-[#18181B] pt-2">
          1. Demonstration Data
        </h2>
        <p>
          Metrics shown in the Simulator, BI Command Center, POS preview, and ROI Calculator are illustrative demonstration estimates and not guaranteed outcomes.
        </p>
      </div>
    </div>
  );
}
