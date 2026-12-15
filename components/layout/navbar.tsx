"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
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
} from "@/components/ui/icons";
import { GogoLogo } from "@/components/ui/gogo-logo";
import { TriDots } from "@/components/ui/brand-primitives";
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
import { features } from "@/lib/features";

const icons = { SplitSquareHorizontal: Columns2, Wrench, Sunrise, Calculator, BadgeCheck };

const itemSwatches: Record<string, string> = {
  beforeAfter: "bg-[#8B67CE]/15 text-[#8B67CE]",
  fourThings: "bg-[#6A67CE]/15 text-[#6A67CE]",
  morningMessage: "bg-[#FBBC05]/20 text-[#B88200] dark:text-[#FBBC05]",
  savings: "bg-[#FC636B]/16 text-[#D64550] dark:text-[#FC636B]",
  ourWork: "bg-[#8B67CE]/15 text-[#8B67CE]",
};

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

type Category = NavGroupKey | "howWeWork" | "careers" | "contact";

const sectionToCategory: Record<string, Category | undefined> = {
  [sectionIds.beforeAfter]: "whatWeFix",
  [sectionIds.whatWeFix]: "whatWeFix",
  [sectionIds.morningMessage]: "whatWeFix",
  [sectionIds.savings]: "results",
  [sectionIds.ourWork]: "results",
  [sectionIds.howWeWork]: "howWeWork",
  [sectionIds.freeCheck]: "contact",
};

function useScrollSpy() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  useEffect(() => {
    const targets = Object.values(sectionIds)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (targets.length < 3) return;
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
  "relative inline-flex h-9 items-center whitespace-nowrap rounded-full px-3.5 text-[13.5px] font-semibold transition-colors hover:text-ink";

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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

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
            "relative overflow-hidden rounded-full border transition-all duration-300",
            scrolled || openGroup
              ? "border-black/[0.08] bg-white/88 shadow-[0_18px_50px_rgba(27,27,27,0.10)] backdrop-blur-2xl dark:border-white/12 dark:bg-[#0E0C18]/88 dark:shadow-[0_20px_54px_rgba(0,0,0,0.68)]"
              : "border-black/[0.05] bg-white/72 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0E0C18]/68"
          )}
        >
          <div className="flex h-15 items-center justify-between gap-2 px-4 sm:h-16 sm:px-5">
            <Link
              href={homeHref(locale)}
              aria-label={t.nav.homeAria}
              className={cn("flex shrink-0 items-center rounded-lg transition-transform hover:scale-[1.015]", focusRing)}
            >
              <GogoLogo size="sm" eager />
            </Link>

            {/* Desktop navigation pill rail */}
            <nav
              aria-label={t.nav.primaryAria}
              className="hidden items-center gap-0.5 rounded-full bg-surface-sunken/70 p-1 text-ink-muted ring-1 ring-black/[0.04] lg:flex dark:bg-white/[0.04] dark:ring-white/[0.06]"
            >
              {navGroups.map((group) => {
                const open = openGroup === group.key;
                const active = activeCategory === group.key;
                const highlighted = open || active;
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
                      highlighted && "text-ink"
                    )}
                  >
                    {highlighted && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-surface-raised shadow-[0_2px_10px_rgba(139,103,206,0.14)] ring-1 ring-[#8B67CE]/20"
                      />
                    )}
                    {t.nav.groups[group.key]}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180 text-[#8B67CE]")}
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
                    className={cn(linkBase, focusRing, active && "text-ink")}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-surface-raised shadow-[0_2px_10px_rgba(139,103,206,0.14)] ring-1 ring-[#8B67CE]/20"
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Controls + Signature CTA */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                suppressHydrationWarning
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? t.nav.toLight : t.nav.toDark}
                title={theme === "dark" ? t.nav.toLight : t.nav.toDark}
                className={cn(
                  "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-sunken/70 text-ink transition-colors hover:border-[#8B67CE]/45 sm:h-10 sm:w-10",
                  focusRing
                )}
              >
                <Sun className="hidden h-4 w-4 text-[#8B67CE] dark:block" aria-hidden="true" />
                <Moon className="block h-4 w-4 text-[#8B67CE] dark:hidden" aria-hidden="true" />
              </button>

              <button
                suppressHydrationWarning
                type="button"
                onClick={toggleCurrency}
                title={t.nav.currencyToggleTitle}
                aria-label={`${t.nav.currency}: ${currency === "LKR" ? t.nav.currencyLkr : t.nav.currencyUsd}`}
                className={cn(
                  "hidden h-10 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface-sunken/70 px-3 font-mono text-xs font-semibold text-ink transition-colors hover:border-[#8B67CE]/45 sm:inline-flex lg:hidden xl:inline-flex",
                  focusRing
                )}
              >
                <Globe className="h-3.5 w-3.5 text-[#8B67CE]" aria-hidden="true" />
                {currency === "LKR" ? "LKR" : "USD"}
              </button>

              {/* Hidden while features.languageSwitch is false */}
              {features.languageSwitch && (
              <div
                role="group"
                aria-label={t.nav.languageAria}
                className="inline-flex rounded-full border border-line bg-surface-sunken/70 p-0.5 text-xs font-semibold"
              >
                {(["en", "si"] as const).map((lng) => (
                  <LocaleSwitchLink
                    key={lng}
                    target={lng}
                    hrefLang={lng}
                    lang={lng === "si" && locale === "en" ? undefined : lng}
                    aria-current={locale === lng ? "true" : undefined}
                    title={t.nav.langTitles[lng]}
                    className={cn(
                      "inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2.5 transition-all sm:h-9 sm:min-w-9",
                      focusRing,
                      locale === lng
                        ? "bg-[#1B1B1B] text-white shadow-xs dark:bg-white dark:text-[#1B1B1B]"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {t.nav.langLabels[lng]}
                  </LocaleSwitchLink>
                ))}
              </div>
              )}

              <button
                suppressHydrationWarning
                type="button"
                onClick={() => openFreeCheck()}
                className={cn(
                  "group/cta hidden h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1B1B1B] pl-4 pr-2 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(27,27,27,0.16)] transition-all hover:bg-[#272235] hover:shadow-[0_12px_28px_rgba(139,103,206,0.3)] sm:inline-flex dark:bg-white dark:text-[#1B1B1B] dark:hover:bg-[#F3EEFF]",
                  focusRing
                )}
              >
                <span>{t.nav.freeCheck}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#8B67CE] text-white transition-transform duration-200 group-hover/cta:rotate-45">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              <button
                suppressHydrationWarning
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                className={cn(
                  "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-sunken/70 text-ink lg:hidden",
                  focusRing
                )}
              >
                {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* Live GOGO Spectrum Scroll Progress Hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: "0% 50%" }}
            className={cn(
              "bg-gogo-spectrum pointer-events-none absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-300",
              scrolled ? "opacity-100" : "opacity-0"
            )}
          />
        </div>

        {/* Desktop floating glass dropdown */}
        <AnimatePresence>
          {currentGroup && (
            <motion.div
              key={currentGroup.key}
              ref={panelRef}
              id={`${baseId}-${currentGroup.key}`}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.12 } }}
              onKeyDown={onPanelKeyDown}
              style={panelLeft !== null ? { left: panelLeft } : undefined}
              className="absolute left-1/2 top-full mt-2.5 hidden w-[25rem] -translate-x-1/2 rounded-[26px] border border-line bg-white/95 p-2.5 shadow-[0_28px_80px_rgba(27,27,27,0.14)] backdrop-blur-2xl dark:bg-[#110E1C]/95 dark:shadow-[0_28px_80px_rgba(0,0,0,0.85)] lg:block"
            >
              <div className="mb-1.5 flex items-center justify-between px-3 pt-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {t.nav.groups[currentGroup.key]}
                </span>
                <TriDots size="xs" />
              </div>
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
                          "group flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-surface-sunken",
                          focusRing,
                          active && "bg-surface-sunken"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                            itemSwatches[item.key] ?? "bg-[#8B67CE]/15 text-[#8B67CE]"
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14.5px] font-bold text-ink">{copy.label}</span>
                          <span className="block truncate text-[12.5px] text-ink-muted">{copy.description}</span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-ink-muted opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {currentGroup.key === "results" && (
                <div className="mt-2 flex items-center justify-between gap-3 border-t border-line px-3 pt-2.5 xl:hidden">
                  <span className="text-[12.5px] font-medium text-ink-muted">{t.nav.showMoneyIn}</span>
                  <div className="inline-flex rounded-full bg-surface-sunken p-0.5 font-mono text-xs font-semibold">
                    {(["LKR", "USD"] as const).map((c) => (
                      <button
                        suppressHydrationWarning
                        key={c}
                        type="button"
                        data-nav-item
                        aria-pressed={currency === c}
                        onClick={() => setCurrency(c)}
                        className={cn(
                          "inline-flex h-8 min-w-12 cursor-pointer items-center justify-center rounded-full px-3",
                          focusRing,
                          currency === c ? "bg-[#1B1B1B] text-white dark:bg-white dark:text-[#1B1B1B]" : "text-ink-muted"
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

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.15 } }}
              id="mobile-nav"
              aria-label={t.nav.primaryAria}
              className="mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[28px] border border-line bg-white/96 p-3 shadow-2xl backdrop-blur-2xl dark:bg-[#110E1C]/96 lg:hidden"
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
                          "flex min-h-12 w-full cursor-pointer items-center justify-between rounded-xl px-4 text-base font-bold text-ink hover:bg-surface-sunken",
                          focusRing
                        )}
                      >
                        {t.nav.groups[group.key]}
                        <ChevronDown
                          aria-hidden="true"
                          className={cn("h-5 w-5 transition-transform duration-200", expanded && "rotate-180 text-[#8B67CE]")}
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
                                  "flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-[15px] font-semibold text-ink hover:bg-surface-sunken",
                                  focusRing
                                )}
                              >
                                <Icon className="h-4 w-4 shrink-0 text-[#8B67CE]" aria-hidden="true" />
                                <span>
                                  {copy.label}
                                  <span className="block text-[12.5px] font-normal text-ink-muted">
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
                      "flex min-h-12 items-center rounded-xl px-4 text-base font-bold text-ink hover:bg-surface-sunken",
                      focusRing
                    )}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="mt-2 flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-surface-sunken px-4 py-2">
                  <span className="text-sm font-medium text-ink-muted">{t.nav.currency}</span>
                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={toggleCurrency}
                    title={t.nav.currencyToggleTitle}
                    className={cn(
                      "min-h-10 cursor-pointer rounded-full bg-surface-raised px-4 font-mono text-xs font-bold text-ink ring-1 ring-line",
                      focusRing
                    )}
                  >
                    {currency === "LKR" ? t.nav.currencyLkr : t.nav.currencyUsd}
                  </button>
                </div>

                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openFreeCheck();
                  }}
                  className={cn(
                    "mt-3 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#754FBE] px-5 text-[15px] font-semibold text-white shadow-[0_10px_28px_rgba(139,103,206,0.34)]",
                    focusRing
                  )}
                >
                  {t.nav.freeCheck}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
