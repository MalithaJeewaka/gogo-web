import React from "react";
import type { Metadata } from "next";
import { companyConfig } from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl space-y-6 px-4 text-base leading-relaxed text-ink-muted sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-ink-muted">Last updated: {companyConfig.legal.lastUpdated}</p>
        <h1 className="text-3xl font-bold text-ink sm:text-4xl">Privacy Policy</h1>
        <p>{companyConfig.name} respects the privacy of everyone who visits this site or contacts us.</p>
        <h2 className="pt-2 text-lg font-semibold text-ink">1. What we collect</h2>
        <p>
          When you ask for a free business check, we collect the details you type into the form: your name, phone
          or WhatsApp number, business name, and your email if you add one. We use them only to contact you about
          that check. We never sell or share them.
        </p>
        <h2 className="pt-2 text-lg font-semibold text-ink">2. Contact</h2>
        <p>
          Reach us at{" "}
          <a
            href={`mailto:${companyConfig.contact.email}`}
            className="font-medium text-brand-purple-text underline underline-offset-2"
          >
            {companyConfig.contact.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
