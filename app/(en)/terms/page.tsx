import React from "react";
import type { Metadata } from "next";
import { companyConfig } from "@/lib/company";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl space-y-6 px-4 text-base leading-relaxed text-ink-muted sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-ink-muted">Last updated: {companyConfig.legal.lastUpdated}</p>
        <h1 className="text-3xl font-bold text-ink sm:text-4xl">Terms of Service</h1>
        <p>By using the {companyConfig.name} website, you agree to these terms.</p>
        <h2 className="pt-2 text-lg font-semibold text-ink">1. Example figures</h2>
        <p>
          The numbers in the before-and-after comparison, the morning message example, the other examples and
          the savings calculator are examples and estimates to help you think. They are not promised results.
        </p>
      </div>
    </div>
  );
}
