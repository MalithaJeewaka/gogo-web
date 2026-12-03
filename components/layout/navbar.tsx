"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Briefcase,
  Building2,
  ChevronDown,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  HardHat,
  Layers,
  Leaf,
  Menu,
  Moon,
  Navigation,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Sun,
  Truck,
  UtensilsCrossed,
  Workflow,
  Wrench,
  X,
} from "lucide-react";
import { GogoLogo } from "@/components/ui/gogo-logo";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { useTheme } from "@/components/layout/theme-provider";
import { productsData } from "@/lib/products-data";
import { industriesData } from "@/lib/industries-data";
import { cn } from "@/lib/utils";

type MegaMenuKey = "products" | "solutions" | "industries" | null;

const productIcons = {
  Store,
  Layers,
  Truck,
  Cpu,
  Workflow,
  Sparkles,
};

const industryIcons = {
  ShoppingBag,
  Truck,
  Building2,
  Factory,
  HardHat,
  UtensilsCrossed,
  Navigation,
  Globe,
  GraduationCap,
  Wrench,
  Leaf,
  Briefcase,
};

const solutionMenuItems = [
  {
    title: "Digital Transformation OS",
    description: "Replace scattered spreadsheets with one unified operational ledger.",
    href: "/#transformation",
    icon: Layers,
  },
  {
    title: "Interactive BI Command Center",
    description: "Real-time cash, margin, stock, and branch visibility across operations.",
    href: "/#bi-command",
    icon: ShieldCheck,
  },
  {
    title: "Intelligent Automation",
    description: "Eliminate manual approvals, alerts, and repetitive back-office tasks.",
    href: "/#signature-features",
    icon: Workflow,
  },
  {
    title: "Applied AI Engineering",
    description: "Predictive forecasting, anomaly detection, and multilingual voice workflows.",
    href: "/#ai-intelligence",
    icon: BrainCircuit,
  },
  {
    title: "Business ROI Estimator",
    description: "Model operational savings, recovered hours, and payback timelines.",
    href: "/#roi-calculator",
    icon: Sparkles,
  },
  {
    title: "All Solutions Architecture",
    description: "Explore how our modular systems fit your exact operational scale.",
    href: "/solutions",
    icon: ArrowRight,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const { openDemoModal } = useDemoModal();
  const { theme, toggleTheme } = useTheme();
  const [menuState, setMenuState] = useState<{
    menu: MegaMenuKey;
    mobile: boolean;
    path: string;
  }>({ menu: null, mobile: false, path: pathname });
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const activeMenu = menuState.path === pathname ? menuState.menu : null;
  const mobileOpen = menuState.path === pathname ? menuState.mobile : false;

  const setActiveMenu = (menu: MegaMenuKey) =>
    setMenuState((prev) => ({ ...prev, menu, path: pathname }));

  const setMobileOpen = (updater: boolean | ((prev: boolean) => boolean)) =>
    setMenuState((prev) => {
      const currentMobile = prev.path === pathname ? prev.mobile : false;
      const nextMobile =
        typeof updater === "function" ? updater(currentMobile) : updater;
      return { ...prev, mobile: nextMobile, path: pathname };
    });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuState((prev) => ({ ...prev, menu: null, mobile: false }));
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuState((prev) => ({ ...prev, menu: null }));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const toggleMenu = (key: MegaMenuKey) => {
    setMenuState((prev) => {
      const currentMenu = prev.path === pathname ? prev.menu : null;
      return {
        ...prev,
        menu: currentMenu === key ? null : key,
        path: pathname,
      };
    });
  };

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none"
    >
      <div
        className={cn(
          "mx-auto max-w-7xl rounded-full transition-all duration-300 pointer-events-auto",
          scrolled || activeMenu
            ? "border border-zinc-200/90 bg-white/88 shadow-[0_14px_40px_rgba(15,23,42,0.08)] dark:border-white/12 dark:bg-[#08080d]/88 dark:shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            : "border border-zinc-200/70 bg-white/75 shadow-[0_6px_24px_rgba(15,23,42,0.05)] dark:border-white/8 dark:bg-[#08080d]/60 backdrop-blur-xl"
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg"
            onClick={() => setActiveMenu(null)}
          >
            <GogoLogo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-zinc-600 dark:text-zinc-300"
          >
            <Link
              href="/"
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              Home
            </Link>

            <button
              type="button"
              onClick={() => toggleMenu("products")}
              aria-expanded={activeMenu === "products"}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors cursor-pointer",
                activeMenu === "products"
                  ? "bg-violet-50 text-violet-800 dark:bg-white/10 dark:text-white"
                  : "hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-white/[0.06] dark:hover:text-white"
              )}
            >
              Products
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  activeMenu === "products" && "rotate-180 text-[#8A64D6]"
                )}
              />
            </button>

            <button
              type="button"
              onClick={() => toggleMenu("solutions")}
              aria-expanded={activeMenu === "solutions"}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors cursor-pointer",
                activeMenu === "solutions"
                  ? "bg-violet-50 text-violet-800 dark:bg-white/10 dark:text-white"
                  : "hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-white/[0.06] dark:hover:text-white"
              )}
            >
              Solutions
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  activeMenu === "solutions" && "rotate-180 text-[#8A64D6]"
                )}
              />
            </button>

            <button
              type="button"
              onClick={() => toggleMenu("industries")}
              aria-expanded={activeMenu === "industries"}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors cursor-pointer",
                activeMenu === "industries"
                  ? "bg-violet-50 text-violet-800 dark:bg-white/10 dark:text-white"
                  : "hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-white/[0.06] dark:hover:text-white"
              )}
            >
              Industries
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  activeMenu === "industries" && "rotate-180 text-[#8A64D6]"
                )}
              />
            </button>

            <Link
              href="/#our-approach"
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              Our Approach
            </Link>
            <Link
              href="/#about"
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              About
            </Link>
            <Link
              href="/#assessment"
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              Contact
            </Link>
          </nav>

          {/* Theme Switcher + CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "Light Studio (Cover)" : "Dark Obsidian"} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100/80 text-zinc-700 transition-colors hover:border-violet-400 hover:text-violet-700 dark:border-white/12 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:border-violet-400/50 dark:hover:text-white cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-[#8A64D6]" />
              )}
            </button>

            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => openDemoModal()}
            >
              Book a Demo
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-800 hover:bg-zinc-200 dark:border-white/12 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:bg-white/10 lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menus */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mx-auto mt-2.5 hidden max-w-6xl rounded-3xl border border-zinc-200 bg-white/95 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)] dark:border-white/12 dark:bg-[#0a0a10]/95 dark:shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl lg:block pointer-events-auto"
          >
            {activeMenu === "products" && (
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-zinc-200/80 dark:border-white/8 pb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
                      Modular Software Suite
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Production-ready retail &amp; enterprise systems alongside custom engineering capabilities.
                    </p>
                  </div>
                  <Link
                    href="/#products"
                    onClick={() => setActiveMenu(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-700 hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200"
                  >
                    Compare All Products
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {productsData.map((product) => {
                    const Icon = productIcons[product.iconName];
                    return (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        onClick={() => setActiveMenu(null)}
                        className={cn(
                          "group rounded-2xl border p-4 transition-all",
                          product.featured
                            ? "border-violet-300 bg-violet-50/70 hover:border-violet-400 dark:border-violet-500/35 dark:bg-violet-500/[0.07] dark:hover:border-violet-400/60 dark:hover:bg-violet-500/[0.12]"
                            : "border-zinc-200/80 bg-zinc-50/60 hover:border-zinc-300 hover:bg-zinc-100/70 dark:border-white/8 dark:bg-white/[0.02] dark:hover:border-white/20 dark:hover:bg-white/[0.05]"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-[#8A64D6] dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-300">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-medium",
                              product.status === "Available Now"
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                                : product.status === "Modular Deployment"
                                  ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                                  : "bg-zinc-200/80 text-zinc-700 dark:bg-zinc-500/20 dark:text-zinc-300"
                            )}
                          >
                            {product.status}
                          </span>
                        </div>
                        <h4 className="mt-3 text-sm font-semibold text-zinc-950 group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-200">
                          {product.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {product.tagline}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {activeMenu === "solutions" && (
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-zinc-200/80 dark:border-white/8 pb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
                      Enterprise Transformation Solutions
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      From operational visibility and workflow automation to custom applied intelligence.
                    </p>
                  </div>
                  <Link
                    href="/solutions"
                    onClick={() => setActiveMenu(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-700 hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200"
                  >
                    Explore Solutions Overview
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {solutionMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setActiveMenu(null)}
                        className="group rounded-2xl border border-zinc-200/80 bg-zinc-50/60 p-4 transition-all hover:border-violet-400 hover:bg-violet-50/40 dark:border-white/8 dark:bg-white/[0.02] dark:hover:border-violet-400/40 dark:hover:bg-white/[0.05]"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-[#8A64D6] dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-300">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h4 className="mt-3 text-sm font-semibold text-zinc-950 group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-200">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {item.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {activeMenu === "industries" && (
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-zinc-200/80 dark:border-white/8 pb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
                      12 Industry Verticals
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Dedicated operational playbooks engineered for Sri Lankan &amp; regional businesses.
                    </p>
                  </div>
                  <Link
                    href="/#industries"
                    onClick={() => setActiveMenu(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-700 hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200"
                  >
                    View Interactive Industry Matrix
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {industriesData.map((ind) => {
                    const Icon = industryIcons[ind.iconName];
                    return (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        onClick={() => setActiveMenu(null)}
                        className="group flex items-start gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-3 transition-all hover:border-violet-400 hover:bg-violet-50/40 dark:border-white/6 dark:bg-white/[0.02] dark:hover:border-violet-400/40 dark:hover:bg-white/[0.05]"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-[#8A64D6] dark:border-white/10 dark:bg-white/[0.04] dark:text-violet-300">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-zinc-950 group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-200">
                            {ind.shortName}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                            {ind.previewMetricValue}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-h-[82vh] overflow-y-auto rounded-3xl border border-zinc-200 bg-white/95 p-5 shadow-2xl dark:border-white/12 dark:bg-[#0a0a10]/95 backdrop-blur-2xl lg:hidden pointer-events-auto"
          >
            <div className="flex flex-col gap-1.5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.05]"
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === "products" ? null : "products"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.05] cursor-pointer"
                >
                  Products
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileAccordion === "products" && "rotate-180"
                    )}
                  />
                </button>
                {mobileAccordion === "products" && (
                  <div className="ml-3 mt-1 space-y-1 border-l border-zinc-200 dark:border-white/10 pl-3">
                    {productsData.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-2 text-xs text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.04] dark:hover:text-white"
                      >
                        {p.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === "solutions" ? null : "solutions"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.05] cursor-pointer"
                >
                  Solutions
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileAccordion === "solutions" && "rotate-180"
                    )}
                  />
                </button>
                {mobileAccordion === "solutions" && (
                  <div className="ml-3 mt-1 space-y-1 border-l border-zinc-200 dark:border-white/10 pl-3">
                    {solutionMenuItems.map((s) => (
                      <Link
                        key={s.title}
                        href={s.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-2 text-xs text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.04] dark:hover:text-white"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === "industries" ? null : "industries"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.05] cursor-pointer"
                >
                  Industries
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileAccordion === "industries" && "rotate-180"
                    )}
                  />
                </button>
                {mobileAccordion === "industries" && (
                  <div className="ml-3 mt-1 grid grid-cols-1 gap-1 border-l border-zinc-200 dark:border-white/10 pl-3">
                    {industriesData.map((i) => (
                      <Link
                        key={i.slug}
                        href={`/industries/${i.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-xs text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.04] dark:hover:text-white"
                      >
                        {i.shortName}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/#our-approach"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.05]"
              >
                Our Approach
              </Link>
              <Link
                href="/#about"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.05]"
              >
                About
              </Link>
              <Link
                href="/#assessment"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.05]"
              >
                Contact
              </Link>

              <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-white/10">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openDemoModal();
                  }}
                >
                  Book a Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
