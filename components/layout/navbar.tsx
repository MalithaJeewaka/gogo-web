"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  ChevronDown,
  Columns2,
  Globe,
  Menu,
  Moon,
  Sun,
  Sunrise,
  Wrench,
  X,
} from "lucide-react";
import { GogoLogo } from "@/components/ui/gogo-logo";
import { Button } from "@/components/ui/button";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";
import { useUiState } from "@/components/layout/ui-state";
import { LocaleSwitchLink } from "@/components/layout/locale-switch-link";
import {
  homeHref,
  homeSectionHref,
  navGroups,
  pageHref,
  sectionIds,
  type NavGroupKey,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

// Products and Industries menus are hidden while features.productPages /
// features.industryPages are false. The dropdown panel below is the old
// mega-menu panel, reused for the grouped home page sections.

const icons = { SplitSquareHorizontal: Columns2, Wrench, Sunrise, Calculator, BadgeCheck };

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

type Category = NavGroupKey | "howWeWork" | "careers" | "contact";

// Which menu entry a home page section belongs to (scroll-spy)
const sectionToCategory: Record<string, Category | undefined> = {
  [sectionIds.beforeAfter]: "whatWeFix",
  [sectionIds.whatWeFix]: "whatWeFix",
  [sectionIds.morningMessage]: "whatWeFix",
  [sectionIds.savings]: "results",
  [sectionIds.ourWork]: "results",
  [sectionIds.howWeWork]: "howWeWork",
  [sectionIds.freeCheck]: "contact",
};

/** Highlights the menu category of the section in the middle of the screen (home page only). */
function useScrollSpy() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  useEffect(() => {
    const targets = Object.values(sectionIds)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (targets.length < 3) return; // not the home page
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        const current = targets.find((t) => visible.get(t.id));
        setActiveSection(current ? current.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return activeSection;
}

const linkBase =
  "inline-flex h-10 items-center whitespace-nowrap rounded-full px-3 transition-colors hover:bg-zinc-900/[0.06] hover:text-ink dark:hover:bg-white/[0.07]";

export function Navbar() {
  const { openFreeCheck } = useFreeCheck();
  const { locale, t, currency, setCurrency, toggleCurrency } = useLocaleCurrency();
  const { theme, toggleTheme } = useTheme();
  const { menuOpen: mobileOpen, setMenuOpen: setMobileOpen } = useUiState();
  const [openGroup, setOpenGroup] = useState<NavGroupKey | null>(null);
  const [mobileGroup, setMobileGroup] = useState<NavGroupKey | null>("whatWeFix");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<NavGroupKey, HTMLButtonElement | null>>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const activeSection = useScrollSpy();
  const activeCategory = activeSection ? sectionToCategory[activeSection] : undefined;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeGroup = useCallback(
    (returnFocus: boolean) => {
      const current = openGroup;
      setOpenGroup(null);
      if (current && returnFocus) triggerRefs.current[current]?.focus();
    },
    [openGroup]
  );

  // Escape closes everything; clicking outside closes the dropdown
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openGroup) closeGroup(true);
      if (mobileOpen) setMobileOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openGroup, mobileOpen, closeGroup, setMobileOpen]);

  const focusPanelItem = (index: number | "first" | "last") => {
    requestAnimationFrame(() => {
      const items = panelRef.current?.querySelectorAll<HTMLElement>("[data-nav-item]");
      if (!items?.length) return;
      const i = index === "first" ? 0 : index === "last" ? items.length - 1 : index;
      items[(i + items.length) % items.length]?.focus();
    });
  };

  const onTriggerKeyDown = (key: NavGroupKey) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpenGroup(key);
      focusPanelItem("first");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpenGroup(key);
      focusPanelItem("last");
    }
  };

  const onPanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(panelRef.current?.querySelectorAll<HTMLElement>("[data-nav-item]") ?? []);
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusPanelItem(i + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusPanelItem(i - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusPanelItem("first");
    } else if (e.key === "End") {
      e.preventDefault();
      focusPanelItem("last");
    } else if (e.key === "Tab") {
      setOpenGroup(null);
    }
  };

  const simpleLinks: { key: Category; href: string; label: string }[] = [
    { key: "howWeWork", href: homeSectionHref(locale, sectionIds.howWeWork), label: t.nav.howWeWork },
    { key: "careers", href: pageHref(locale, "/careers"), label: t.nav.careers },
    { key: "contact", href: homeSectionHref(locale, sectionIds.freeCheck), label: t.nav.contact },
  ];

  const currentGroup = navGroups.find((g) => g.key === openGroup);

  // Centre the dropdown under its trigger
  const [panelLeft, setPanelLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!openGroup) return;
    const trigger = triggerRefs.current[openGroup];
    const bar = navRef.current;
    if (!trigger || !bar) return;
    const tr = trigger.getBoundingClientRect();
    const b = bar.getBoundingClientRect();
    setPanelLeft(tr.left + tr.width / 2 - b.left);
  }, [openGroup]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div ref={navRef} className="pointer-events-auto relative mx-auto max-w-7xl">
        <div
          className={cn(
            "rounded-full border transition-[background-color,border-color,box-shadow] duration-300",
            scrolled || openGroup
              ? "border-zinc-200/80 bg-white/90 shadow-[0_18px_50px_rgba(24,24,27,0.12)] backdrop-blur-2xl dark:border-white/12 dark:bg-[#0B0B11]/90 dark:shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
              : "border-zinc-200/60 bg-white/75 backdrop-blur-xl dark:border-white/8 dark:bg-[#0B0B11]/70"
          )}
        >
          <div className="flex h-16 items-center justify-between gap-2 px-4 sm:px-5">
            <Link
              href={homeHref(locale)}
              aria-label={t.nav.homeAria}
              className={cn("flex shrink-0 items-center rounded-lg", focusRing)}
            >
              <GogoLogo size="sm" eager />
            </Link>

            {/* Desktop navigation */}
            <nav
              aria-label={t.nav.primaryAria}
              className="hidden items-center gap-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 lg:flex"
            >
              {navGroups.map((group) => {
                const open = openGroup === group.key;
                const active = activeCategory === group.key;
                return (
                  <button
                    suppressHydrationWarning
                    key={group.key}
                    ref={(el) => {
                      triggerRefs.current[group.key] = el;
                    }}
                    type="button"
                    aria-expanded={open}
                    aria-haspopup="true"
                    aria-controls={`${baseId}-${group.key}`}
                    onClick={() => setOpenGroup(open ? null : group.key)}
                    onKeyDown={onTriggerKeyDown(group.key)}
                    className={cn(
                      linkBase,
                      "cursor-pointer gap-1",
                      focusRing,
                      (open || active) && "bg-zinc-900/[0.07] text-ink dark:bg-white/[0.08]"
                    )}
                  >
                    {t.nav.groups[group.key]}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
                    />
                  </button>
                );
              })}
              {simpleLinks.map((link) => {
                const active = activeCategory === link.key;
                return (
                  <Link
                    key={link.key}
                    href={link.href}
                    aria-current={active ? "location" : undefined}
                    className={cn(linkBase, focusRing, active && "bg-zinc-900/[0.07] text-ink dark:bg-white/[0.08]")}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Theme, currency (LKR/USD), language (EN/SI), free business check */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                suppressHydrationWarning
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? t.nav.toLight : t.nav.toDark}
                title={theme === "dark" ? t.nav.toLight : t.nav.toDark}
                className={cn(
                  "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-zinc-900/[0.04] text-zinc-700 transition-colors hover:bg-zinc-900/[0.08] dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/10",
                  focusRing
                )}
              >
                {/* Both icons render; CSS shows the right one, so nothing flips after hydration */}
                <Sun className="hidden h-4 w-4 text-[#FBCA00] dark:block" aria-hidden="true" />
                <Moon className="block h-4 w-4 text-brand-purple-text dark:hidden" aria-hidden="true" />
              </button>

              <button
                suppressHydrationWarning
                type="button"
                onClick={toggleCurrency}
                title={t.nav.currencyToggleTitle}
                aria-label={`${t.nav.currency}: ${currency === "LKR" ? t.nav.currencyLkr : t.nav.currencyUsd}`}
                className={cn(
                  "hidden h-10 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-900/[0.04] px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-900/[0.08] dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/10 sm:inline-flex lg:hidden xl:inline-flex",
                  focusRing
                )}
              >
                <Globe className="h-3.5 w-3.5 text-brand-purple-text" aria-hidden="true" />
                {currency === "LKR" ? "LKR Rs." : "USD $"}
              </button>

              <div
                role="group"
                aria-label={t.nav.languageAria}
                className="inline-flex rounded-full border border-zinc-200 bg-zinc-900/[0.04] p-0.5 text-xs font-semibold dark:border-white/10 dark:bg-white/[0.05]"
              >
                {(["en", "si"] as const).map((lng) => (
                  <LocaleSwitchLink
                    key={lng}
                    target={lng}
                    hrefLang={lng}
                    // The label is in that language, except "SI" on English pages
                    lang={lng === "si" && locale === "en" ? undefined : lng}
                    aria-current={locale === lng ? "true" : undefined}
                    title={t.nav.langTitles[lng]}
                    className={cn(
                      "inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 transition-colors",
                      focusRing,
                      locale === lng
                        ? "bg-[#18181B] text-[#FFFFFF] dark:bg-white dark:text-[#060609]"
                        : "text-zinc-700 hover:text-ink dark:text-zinc-300"
                    )}
                  >
                    {t.nav.langLabels[lng]}
                  </LocaleSwitchLink>
                ))}
              </div>

              <Button
                variant="primary"
                size="sm"
                className="hidden h-10 text-[13px] sm:inline-flex"
                onClick={() => openFreeCheck()}
              >
                {t.nav.freeCheck}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>

              <button
                suppressHydrationWarning
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                className={cn(
                  "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-zinc-900/[0.04] text-zinc-800 hover:bg-zinc-900/[0.08] dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10 lg:hidden",
                  focusRing
                )}
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop dropdown (compact version of the old mega-menu panel) */}
        <AnimatePresence>
          {currentGroup && (
            <motion.div
              key={currentGroup.key}
              ref={panelRef}
              id={`${baseId}-${currentGroup.key}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: "easeOut" } }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.12, ease: "easeOut" } }}
              onKeyDown={onPanelKeyDown}
              style={panelLeft !== null ? { left: panelLeft } : undefined}
              className="absolute left-1/2 top-full mt-2.5 hidden w-[26rem] -translate-x-1/2 rounded-3xl border border-zinc-200 bg-white/95 p-3 shadow-[0_30px_90px_rgba(24,24,27,0.14)] backdrop-blur-2xl dark:border-white/12 dark:bg-[#0B0B12]/95 dark:shadow-[0_30px_90px_rgba(0,0,0,0.85)] lg:block"
            >
              <ul className="space-y-1">
                {currentGroup.items.map((item) => {
                  const Icon = icons[item.icon];
                  const copy = t.nav.items[item.key];
                  const active = activeSection === item.id;
                  return (
                    <li key={item.key}>
                      <Link
                        data-nav-item
                        href={homeSectionHref(locale, item.id)}
                        aria-current={active ? "location" : undefined}
                        onClick={() => setOpenGroup(null)}
                        className={cn(
                          "group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-surface-sunken",
                          focusRing,
                          active && "bg-surface-sunken"
                        )}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-purple/12 text-brand-purple-text">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-[15px] font-semibold text-ink">{copy.label}</span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-ink-muted">
                            {copy.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {/* Currency lives here on narrower desktops, where the bar has no room for it */}
              {currentGroup.key === "results" && (
                <div className="mt-2 flex items-center justify-between gap-3 border-t border-line px-3 pt-3 xl:hidden">
                  <span className="text-[13px] font-medium text-ink-muted">{t.nav.showMoneyIn}</span>
                  <div className="inline-flex rounded-full bg-surface-sunken p-0.5 text-[13px] font-semibold">
                    {(["LKR", "USD"] as const).map((c) => (
                      <button
                        suppressHydrationWarning
                        key={c}
                        type="button"
                        data-nav-item
                        aria-pressed={currency === c}
                        onClick={() => setCurrency(c)}
                        className={cn(
                          "inline-flex h-9 min-w-12 cursor-pointer items-center justify-center rounded-full px-3",
                          focusRing,
                          currency === c ? "bg-[#18181B] text-[#FFFFFF] dark:bg-white dark:text-[#060609]" : "text-ink-muted"
                        )}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile and tablet menu: accordion groups */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: "easeOut" } }}
              id="mobile-nav"
              aria-label={t.nav.primaryAria}
              className="mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-zinc-200 bg-white/95 p-3 shadow-2xl backdrop-blur-2xl dark:border-white/12 dark:bg-[#0B0B12]/95 lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {navGroups.map((group) => {
                  const expanded = mobileGroup === group.key;
                  const panelId = `${baseId}-m-${group.key}`;
                  return (
                    <div key={group.key}>
                      <button
                        suppressHydrationWarning
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() => setMobileGroup(expanded ? null : group.key)}
                        className={cn(
                          "flex min-h-12 w-full cursor-pointer items-center justify-between rounded-xl px-4 text-base font-semibold text-ink hover:bg-zinc-900/[0.05] dark:hover:bg-white/[0.06]",
                          focusRing
                        )}
                      >
                        {t.nav.groups[group.key]}
                        <ChevronDown
                          aria-hidden="true"
                          className={cn("h-5 w-5 transition-transform duration-200", expanded && "rotate-180")}
                        />
                      </button>
                      <ul id={panelId} hidden={!expanded} className="mb-1 ml-2 border-l border-line pl-2">
                        {group.items.map((item) => {
                          const Icon = icons[item.icon];
                          const copy = t.nav.items[item.key];
                          return (
                            <li key={item.key}>
                              <Link
                                href={homeSectionHref(locale, item.id)}
                                onClick={() => setMobileOpen(false)}
                                aria-current={activeSection === item.id ? "location" : undefined}
                                className={cn(
                                  "flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-[15px] font-medium text-ink hover:bg-zinc-900/[0.05] dark:hover:bg-white/[0.06]",
                                  focusRing
                                )}
                              >
                                <Icon className="h-5 w-5 shrink-0 text-brand-purple-text" aria-hidden="true" />
                                <span>
                                  {copy.label}
                                  <span className="block text-[13px] font-normal text-ink-muted">
                                    {copy.description}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}

                {simpleLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center rounded-xl px-4 text-base font-semibold text-ink hover:bg-zinc-900/[0.05] dark:hover:bg-white/[0.06]",
                      focusRing
                    )}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="mt-2 flex min-h-12 items-center justify-between gap-3 rounded-xl bg-zinc-900/[0.04] px-4 py-2 dark:bg-white/[0.05]">
                  <span className="text-sm font-medium text-ink-muted">{t.nav.currency}</span>
                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={toggleCurrency}
                    title={t.nav.currencyToggleTitle}
                    className={cn(
                      "min-h-11 cursor-pointer rounded-full bg-zinc-900/[0.08] px-4 text-sm font-semibold text-ink dark:bg-white/10",
                      focusRing
                    )}
                  >
                    {currency === "LKR" ? t.nav.currencyLkr : t.nav.currencyUsd}
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="mt-3 min-h-12 w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openFreeCheck();
                  }}
                >
                  {t.nav.freeCheck}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
