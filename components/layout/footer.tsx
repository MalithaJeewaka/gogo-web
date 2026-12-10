"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { GogoLogo } from "@/components/ui/gogo-logo";
import LightRays from "@/components/ui/LightRays";
import { companyConfig, getWhatsAppUrl } from "@/lib/company";
import { productsData } from "@/lib/products-data";
import { industriesData } from "@/lib/industries-data";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";

export function Footer() {
  const { t } = useLocaleCurrency();
  const { theme } = useTheme();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-zinc-200 bg-[#F4F4F8] text-zinc-600 dark:border-white/10 dark:bg-black dark:text-zinc-400">
      {/* Background studio grid */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-studio-grid" aria-hidden="true" />
      {/* Full-height container so LightRays scatter and fall off naturally without any mid-footer cutoff line */}
      {theme === "dark" && (
        <div
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          <LightRays
            preset="horizon"
            raysColor="#8C67CE"
            lightSpread={1.15}
            rayLength={0.42}
            fadeDistance={0.35}
            glow={0.7}
            haze={0.28}
            intensity={1.05}
            lightMode={false}
            opacity={0.88}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <GogoLogo size="md" variant={theme === "dark" ? "dark" : "light"} />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
              Sri Lankan software, web, AI, and branding studio engineered for ambitious businesses.
            </p>
            <div className="space-y-2 pt-1 text-xs text-zinc-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-[#8C67CE]" />
                <span>{companyConfig.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 text-[#8C67CE]" />
                <a
                  href={`mailto:${companyConfig.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {companyConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 text-[#8C67CE]" />
                <a
                  href={`tel:${companyConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {companyConfig.contact.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#15AD41] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={companyConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/20 transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={companyConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/20 transition-colors"
              >
                Facebook
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={companyConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/20 transition-colors"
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
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <Link href="/#simulator" className="hover:text-white transition-colors">
                    Interactive Simulator
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="hover:text-white transition-colors">
                    Solutions Architecture
                  </Link>
                </li>
                <li>
                  <Link href="/#bi-command" className="hover:text-white transition-colors">
                    BI Command Demo
                  </Link>
                </li>
                <li>
                  <Link href="/#roi-calculator" className="hover:text-white transition-colors">
                    ROI Estimator
                  </Link>
                </li>
                <li>
                  <Link href="/si" className="text-[#FBCA00] hover:underline">
                    සිංහල (/si)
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
                  <Link href="/#industries" className="text-[#8C67CE] hover:text-violet-300">
                    + 6 more industries
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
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

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            © {companyConfig.legal.copyrightYear} {companyConfig.name}. All rights reserved.
          </p>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-zinc-300">
            {t.footer.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
