import React from "react";
import type { Metadata } from "next";
import { companyConfig } from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#060609] pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-zinc-400">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B79CF0]">
          Legal · {companyConfig.legal.lastUpdated}
        </span>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p>
          {companyConfig.name} respects the privacy and confidentiality of every visitor and enterprise partner.
        </p>
        <h2 className="text-lg font-semibold text-white pt-2">
          1. Information Collected
        </h2>
        <p>
          We collect contact and company details submitted via demo or assessment forms solely to prepare your consultation. We never sell or share client data.
        </p>
        <h2 className="text-lg font-semibold text-white pt-2">
          2. Contact
        </h2>
        <p>
          Reach us at{" "}
          <a
            href={`mailto:${companyConfig.contact.email}`}
            className="text-[#B79CF0] underline"
          >
            {companyConfig.contact.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
