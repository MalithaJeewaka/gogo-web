"use client";

import React from "react";
import Link from "next/link";
import { Globe2 } from "lucide-react";
import { GogoLogo } from "@/components/ui/gogo-logo";
import { EmailLink, PhoneLink, WhatsAppLink } from "@/components/ui/contact-links";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { LocaleSwitchLink } from "@/components/layout/locale-switch-link";
import { companyConfig } from "@/lib/company";
import { homeHref, homeSectionHref, navGroups, pageHref, sectionIds } from "@/lib/navigation";

// Product and industry link columns are hidden while features.productPages /
// features.industryPages are false. Link columns mirror the main menu (brief 4.6).

const linkClass =
  "inline-flex min-h-6 items-center rounded-md text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple pointer-coarse:min-h-11 dark:text-zinc-400 dark:hover:text-white";

const headingClass = "text-sm font-semibold text-ink";
const listClass = "mt-4 space-y-2 text-[15px] pointer-coarse:space-y-0";

export function Footer() {
  const { t, locale } = useLocaleCurrency();
  const { openFreeCheck } = useFreeCheck();
  const other = locale === "si" ? "en" : "si";

  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-surface-sunken text-zinc-700 dark:bg-black dark:text-zinc-400">
      <div className="pointer-events-none absolute inset-0 z-0 bg-studio-grid" aria-hidden="true" />

      {/* Extra bottom space on phones/tablets so the sticky action bar never covers the footer */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-6 lg:px-8 lg:pt-20 lg:pb-10">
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
            <p className="max-w-xs text-[15px] leading-relaxed">{t.footer.tagline}</p>

            <address className="space-y-1 text-[15px] not-italic">
              <div>
                <WhatsAppLink className={linkClass} iconClassName="text-brand-green-text" />
              </div>
              <div>
                <PhoneLink className={linkClass} iconClassName="text-brand-purple-text" />
              </div>
              <div>
                <EmailLink className={linkClass} iconClassName="text-brand-purple-text" />
              </div>
              <p className="inline-flex min-h-6 items-center gap-2">
                <Globe2 className="h-4 w-4 shrink-0 text-brand-purple-text" aria-hidden="true" />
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
                <li>
                  {/* "View in Sinhala" is English text; "View in English" is the English link from /si */}
                  <LocaleSwitchLink target={other} hrefLang={other} lang="en" className={linkClass}>
                    {t.footer.otherLanguage}
                  </LocaleSwitchLink>
                </li>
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

        <div className="mt-14 border-t border-line pt-8">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            © {companyConfig.legal.copyrightYear} {companyConfig.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
