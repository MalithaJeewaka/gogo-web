"use client";

import React from "react";
import Link from "next/link";
import { Globe2 } from "@/components/ui/icons";
import { GogoLogo } from "@/components/ui/gogo-logo";
import { TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { EmailLink, PhoneLink, WhatsAppLink } from "@/components/ui/contact-links";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { LocaleSwitchLink } from "@/components/layout/locale-switch-link";
import { companyConfig } from "@/lib/company";
import { features } from "@/lib/features";
import { homeHref, homeSectionHref, navGroups, pageHref, sectionIds } from "@/lib/navigation";

const linkClass =
  "inline-flex min-h-6 items-center rounded-md text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple pointer-coarse:min-h-11";

const headingClass = "font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink";
const listClass = "mt-4 space-y-2 text-[14.5px] pointer-coarse:space-y-0";

export function Footer() {
  const { t, locale } = useLocaleCurrency();
  const { openFreeCheck } = useFreeCheck();
  const other = locale === "si" ? "en" : "si";

  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-surface-raised text-ink-muted dark:bg-[#08070D]">
      <div className="pointer-events-none absolute inset-0 z-0 bg-studio-grid opacity-55 dark:opacity-45" aria-hidden="true" />
      <SectionAtmosphere variant="launchpad" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 lg:px-8 lg:pt-20 lg:pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand and contact */}
          <div className="space-y-5 lg:col-span-4">
            <Link
              href={homeHref(locale)}
              aria-label={t.nav.homeAria}
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
            >
              <GogoLogo size="md" />
            </Link>
            <p className="max-w-xs text-[14.5px] leading-relaxed">{t.footer.tagline}</p>

            <address className="space-y-1.5 text-[14.5px] not-italic">
              <div>
                <WhatsAppLink className={linkClass} iconClassName="text-[#25D366]" />
              </div>
              <div>
                <PhoneLink className={linkClass} iconClassName="text-[#8B67CE]" />
              </div>
              <div>
                <EmailLink className={linkClass} iconClassName="text-[#6A67CE]" />
              </div>
              <p className="inline-flex min-h-6 items-center gap-2">
                <Globe2 className="h-4 w-4 shrink-0 text-[#FC636B]" aria-hidden="true" />
                {t.footer.location}
              </p>
            </address>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {navGroups.map((group) => (
              <div key={group.key}>
                <h2 className={headingClass}>{t.nav.groups[group.key]}</h2>
                <ul className={listClass}>
                  {group.items.map((item) => (
                    <li key={item.key}>
                      <Link href={homeSectionHref(locale, item.id)} className={linkClass}>
                        {t.nav.items[item.key].label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h2 className={headingClass}>{t.footer.company}</h2>
              <ul className={listClass}>
                <li>
                  <Link href={homeSectionHref(locale, sectionIds.howWeWork)} className={linkClass}>
                    {t.nav.howWeWork}
                  </Link>
                </li>
                <li>
                  <Link href={pageHref(locale, "/work")} className={linkClass}>
                    {t.work.seeAll}
                  </Link>
                </li>
                <li>
                  <Link href={pageHref(locale, "/careers")} className={linkClass}>
                    {t.nav.careers}
                  </Link>
                </li>
                <li>
                  <Link href={homeSectionHref(locale, sectionIds.freeCheck)} className={linkClass}>
                    {t.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className={headingClass}>{t.footer.getInTouch}</h2>
              <ul className={listClass}>
                <li>
                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={() => openFreeCheck()}
                    className={`${linkClass} cursor-pointer text-left`}
                  >
                    {t.nav.freeCheck}
                  </button>
                </li>
                <li>
                  <WhatsAppLink className={linkClass} showIcon={false}>
                    WhatsApp
                  </WhatsAppLink>
                </li>
                {/* Hidden while features.languageSwitch is false */}
                {features.languageSwitch && (
                  <li>
                    <LocaleSwitchLink target={other} hrefLang={other} lang="en" className={linkClass}>
                      {t.footer.otherLanguage}
                    </LocaleSwitchLink>
                  </li>
                )}
              </ul>

              <h2 className={`${headingClass} mt-8`}>{t.footer.legal}</h2>
              <ul className={listClass}>
                <li>
                  <Link href="/privacy" className={linkClass}>
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className={linkClass}>
                    {t.footer.terms}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="text-sm text-ink-muted">
            © {companyConfig.legal.copyrightYear} {companyConfig.name}. {t.footer.rights}
          </p>
          <span data-tridot-anchor="section" className="inline-flex items-center">
            <TriDots size="sm" />
          </span>
        </div>
      </div>
    </footer>
  );
}
