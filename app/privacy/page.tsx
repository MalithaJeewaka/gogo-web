import React from "react";
import type { Metadata } from "next";
import { companyConfig } from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white dark:bg-[#050507] pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
          Legal · Last Updated {companyConfig.legal.lastUpdated}
        </span>
        <h1 className="text-3xl font-bold text-zinc-950 dark:text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p>
          {companyConfig.name} respects the privacy and confidentiality of every visitor, prospective client, and enterprise partner. This policy explains how contact and assessment information submitted through our website is handled.
        </p>
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white pt-2">
          1. Information We Collect
        </h2>
        <p>
          When you request a product demonstration or complete our Free Business Assessment form, we collect your name, company name, industry, contact number, email address, and operational notes solely to prepare an accurate consultation.
        </p>
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white pt-2">
          2. How We Use Information
        </h2>
        <p>
          Submitted information is used exclusively to communicate with you regarding your inquiry, schedule software walkthroughs, and design relevant technical proposals. We never sell, rent, or trade client data with third parties.
        </p>
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white pt-2">
          3. Data Security &amp; Confidentiality
        </h2>
        <p>
          All client operational datasets in our production software deployments are isolated and governed by strict role-based access controls and encryption standards.
        </p>
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white pt-2">
          4. Contact Us
        </h2>
        <p>
          For privacy questions or data deletion requests, contact us at{" "}
          <a
            href={`mailto:${companyConfig.contact.email}`}
            className="text-[#8A64D6] dark:text-violet-300 underline"
          >
            {companyConfig.contact.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
