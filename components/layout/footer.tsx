import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { GogoLogo } from "@/components/ui/gogo-logo";
import { companyConfig, getWhatsAppUrl } from "@/lib/company";
import { productsData } from "@/lib/products-data";
import { industriesData } from "@/lib/industries-data";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#040406] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <GogoLogo size="md" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {companyConfig.description}
            </p>
            <div className="space-y-2.5 pt-2 text-xs text-zinc-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-violet-400" />
                <span>{companyConfig.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 text-violet-400" />
                <a
                  href={`mailto:${companyConfig.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {companyConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 text-violet-400" />
                <a
                  href={`tel:${companyConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {companyConfig.contact.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={companyConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 hover:border-white/25 hover:text-white transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={companyConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 hover:border-white/25 hover:text-white transition-colors"
              >
                Facebook
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={companyConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 hover:border-white/25 hover:text-white transition-colors"
              >
                Instagram
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                Products
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {productsData.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {p.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                Solutions
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <Link href="/solutions" className="hover:text-white transition-colors">
                    Solutions Overview
                  </Link>
                </li>
                <li>
                  <Link href="/#transformation" className="hover:text-white transition-colors">
                    Business Transformation
                  </Link>
                </li>
                <li>
                  <Link href="/#bi-command" className="hover:text-white transition-colors">
                    BI Command Center
                  </Link>
                </li>
                <li>
                  <Link href="/#signature-features" className="hover:text-white transition-colors">
                    Signature Capabilities
                  </Link>
                </li>
                <li>
                  <Link href="/#ai-intelligence" className="hover:text-white transition-colors">
                    AI Engineering
                  </Link>
                </li>
                <li>
                  <Link href="/#roi-calculator" className="hover:text-white transition-colors">
                    ROI Estimator
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                Industries
              </h3>
              <ul className="mt-4 space-y-2 text-xs">
                {industriesData.slice(0, 6).map((ind) => (
                  <li key={ind.slug}>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {ind.shortName}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/#industries"
                    className="text-violet-300 hover:text-violet-200 transition-colors"
                  >
                    + 6 more industries
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <Link href="/#our-approach" className="hover:text-white transition-colors">
                    Our Approach
                  </Link>
                </li>
                <li>
                  <Link href="/#technology" className="hover:text-white transition-colors">
                    Technology Stack
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/#assessment" className="hover:text-white transition-colors">
                    Free Assessment
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            © {companyConfig.legal.copyrightYear} {companyConfig.name}. All rights reserved.
          </p>
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-zinc-300">
            {companyConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
