"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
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
  Navigation,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  UtensilsCrossed,
  Workflow,
  Wrench,
  X,
} from "lucide-react";
import { GogoLogo } from "@/components/ui/gogo-logo";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { productsData } from "@/lib/products-data";
import { industriesData } from "@/lib/industries-data";
import { cn } from "@/lib/utils";

type MegaMenuKey = "products" | "industries" | null;

const productIcons = { Store, Layers, Truck, Cpu, Workflow, Sparkles };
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

export function Navbar() {
  const pathname = usePathname();
  const { openDemoModal } = useDemoModal();
  const { locale, t, currency, toggleCurrency } = useLocaleCurrency();
  const [menuState, setMenuState] = useState<{
    menu: MegaMenuKey;
    mobile: boolean;
    path: string;
  }>({ menu: null, mobile: false, path: pathname });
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

  const homePrefix = locale === "si" ? "/si" : "/";
  const anchorPrefix = locale === "si" ? "/si" : "";

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none"
    >
      <div
        className={cn(
          "mx-auto max-w-7xl rounded-full transition-all duration-300 pointer-events-auto",
          scrolled || activeMenu
            ? "bg-white/90 shadow-[0_14px_40px_rgba(24,24,27,0.08)] backdrop-blur-2xl"
            : "bg-white/75 shadow-[0_6px_24px_rgba(24,24,27,0.04)] backdrop-blur-xl"
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <Link
            href={homePrefix}
            className="flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C67CE]"
            onClick={() => setActiveMenu(null)}
          >
            <GogoLogo size="sm" variant="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-zinc-600"
          >
            <Link
              href={homePrefix}
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-[#F7F7FA] hover:text-[#18181B]"
            >
              {t.nav.home}
            </Link>

            <Link
              href={`${anchorPrefix}/#simulator`}
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-[#F7F7FA] hover:text-[#18181B]"
            >
              {t.nav.simulator}
            </Link>

            <button
              type="button"
              onClick={() => toggleMenu("products")}
              aria-expanded={activeMenu === "products"}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors cursor-pointer",
                activeMenu === "products"
                  ? "bg-[#F7F7FA] text-[#8C67CE]"
                  : "hover:bg-[#F7F7FA] hover:text-[#18181B]"
              )}
            >
              {t.nav.products}
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  activeMenu === "products" && "rotate-180 text-[#8C67CE]"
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
                  ? "bg-[#F7F7FA] text-[#8C67CE]"
                  : "hover:bg-[#F7F7FA] hover:text-[#18181B]"
              )}
            >
              {t.nav.industries}
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  activeMenu === "industries" && "rotate-180 text-[#8C67CE]"
                )}
              />
            </button>

            <Link
              href={`${anchorPrefix}/#roi-calculator`}
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-[#F7F7FA] hover:text-[#18181B]"
            >
              {t.nav.roi}
            </Link>

            <Link
              href={`${anchorPrefix}/#assessment`}
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-[#F7F7FA] hover:text-[#18181B]"
            >
              {t.nav.contact}
            </Link>
          </nav>

          {/* Language (EN/සිං), Currency (LKR/USD), Demo CTA */}
          <div className="flex items-center gap-2">
            {/* Currency Auto-Detect Toggle */}
            <button
              type="button"
              onClick={toggleCurrency}
              title="Toggle Sri Lanka LKR / International USD"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#F7F7FA] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#18181B] transition-colors hover:bg-[#EEEEF4] cursor-pointer"
            >
              <Globe className="h-3 w-3 text-[#8C67CE]" />
              {currency === "LKR" ? "LKR Rs." : "USD $"}
            </button>

            {/* EN / සිං Language Switcher */}
            <div className="inline-flex rounded-full bg-[#F7F7FA] p-0.5 text-[11px] font-semibold">
              <Link
                href="/"
                className={cn(
                  "rounded-full px-2.5 py-1 transition-colors",
                  locale === "en"
                    ? "bg-[#18181B] text-white"
                    : "text-zinc-600 hover:text-[#18181B]"
                )}
              >
                EN
              </Link>
              <Link
                href="/si"
                className={cn(
                  "rounded-full px-2.5 py-1 transition-colors",
                  locale === "si"
                    ? "bg-[#8C67CE] text-white"
                    : "text-zinc-600 hover:text-[#18181B]"
                )}
              >
                සිං
              </Link>
            </div>

            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => openDemoModal()}
            >
              {t.nav.bookDemo}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F7FA] text-[#18181B] hover:bg-[#EEEEF4] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menus (Borderless #F7F7FA surfaces) */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mx-auto mt-2.5 hidden max-w-6xl rounded-3xl bg-white/95 p-6 shadow-[0_30px_80px_rgba(24,24,27,0.12)] backdrop-blur-2xl lg:block pointer-events-auto"
          >
            {activeMenu === "products" && (
              <div className="grid grid-cols-3 gap-3">
                {productsData.map((product) => {
                  const Icon = productIcons[product.iconName];
                  return (
                    <Link
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      onClick={() => setActiveMenu(null)}
                      className="group rounded-2xl bg-[#F7F7FA] p-4 transition-all hover:bg-[#EFEFF6]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#8C67CE] shadow-xs">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-zinc-700">
                          {product.status}
                        </span>
                      </div>
                      <h4 className="mt-3 text-sm font-semibold text-[#18181B] group-hover:text-[#8C67CE]">
                        {product.shortName}
                      </h4>
                      <p className="mt-1 text-xs text-zinc-600 line-clamp-1">
                        {product.tagline}
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}

            {activeMenu === "industries" && (
              <div className="grid grid-cols-4 gap-2.5">
                {industriesData.map((ind) => {
                  const Icon = industryIcons[ind.iconName];
                  return (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      onClick={() => setActiveMenu(null)}
                      className="group flex items-center gap-3 rounded-xl bg-[#F7F7FA] p-3 transition-all hover:bg-[#EFEFF6]"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#8C67CE]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="truncate text-xs font-semibold text-[#18181B] group-hover:text-[#8C67CE]">
                        {ind.shortName}
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-h-[82vh] overflow-y-auto rounded-3xl bg-white/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden pointer-events-auto"
          >
            <div className="flex flex-col gap-1.5">
              <Link
                href={homePrefix}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#F7F7FA]"
              >
                {t.nav.home}
              </Link>
              <Link
                href={`${anchorPrefix}/#simulator`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#F7F7FA]"
              >
                {t.nav.simulator}
              </Link>
              <Link
                href={`${anchorPrefix}/#products`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#F7F7FA]"
              >
                {t.nav.products}
              </Link>
              <Link
                href={`${anchorPrefix}/#industries`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#F7F7FA]"
              >
                {t.nav.industries}
              </Link>
              <Link
                href={`${anchorPrefix}/#roi-calculator`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#F7F7FA]"
              >
                {t.nav.roi}
              </Link>

              <div className="mt-2 flex items-center justify-between rounded-xl bg-[#F7F7FA] px-3.5 py-2.5">
                <span className="text-xs font-medium text-zinc-600">Currency</span>
                <button
                  type="button"
                  onClick={toggleCurrency}
                  className="rounded-full bg-white px-3 py-1 font-mono text-xs font-semibold text-[#18181B] shadow-xs cursor-pointer"
                >
                  {currency === "LKR" ? "Sri Lanka (LKR)" : "International (USD)"}
                </button>
              </div>

              <div className="mt-3">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openDemoModal();
                  }}
                >
                  {t.nav.bookDemo}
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
