"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Bot, CodeXml, Megaphone, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import WebThreads from "@/components/ui/WebThreads";
import { Mascot } from "@/components/ui/mascot";
import { WhatsAppLink } from "@/components/ui/contact-links";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";
import { useIsDesktop } from "@/lib/use-media-query";
import { homeSectionHref, sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

// The four services, in ServiceKey order. Labels, not links. Ink text on the
// green/pink/yellow fills, white only on the darker purple (contrast).
const chipStyles = [
  { cls: "bg-brand-purple-strong text-[#FFFFFF]", icon: Bot, pos: "left-0 top-4", rotate: -6 },
  { cls: "bg-brand-green text-[#18181B]", icon: CodeXml, pos: "right-0 top-16", rotate: 5 },
  { cls: "bg-brand-pink text-[#18181B]", icon: Megaphone, pos: "left-0 bottom-24 xl:-left-4", rotate: 4 },
  { cls: "bg-brand-yellow text-[#18181B]", icon: Palette, pos: "right-2 bottom-10", rotate: -5 },
];

// data-enter: under reduced motion, globals.css shows these at once (Framer Motion
// would still fade their opacity)
const enter = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
  "data-enter": "",
});

export function HeroSection() {
  const { t, locale } = useLocaleCurrency();
  const { theme } = useTheme();
  const { openFreeCheck } = useFreeCheck();
  // The thread animation only runs on desktop-sized screens (not phones or narrow tablets)
  const isDesktop = useIsDesktop();

  return (
    <section
      id={sectionIds.top}
      aria-labelledby="hero-title"
      className="relative flex items-center overflow-x-clip pt-28 pb-16 md:min-h-[80svh] lg:min-h-[100svh] lg:pt-24"
    >
      {/* Soft ambient colour (static) */}
      <div
        className="pointer-events-none absolute -left-32 -top-28 h-[420px] w-[420px] rounded-full bg-[#8C67CE]/20 blur-[130px] dark:bg-[#8C67CE]/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-[320px] w-[320px] rounded-full bg-[#FBCA00]/20 blur-[120px] dark:bg-[#FBCA00]/12"
        aria-hidden="true"
      />

      {/* The one decorative WebGL effect on the page (desktop only) */}
      {isDesktop && (
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 68%, transparent 90%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 68%, transparent 90%)",
          }}
          aria-hidden="true"
        >
          <WebThreads
            preset="fiber"
            colors={theme === "dark" ? ["#8C67CE", "#8C67CE"] : undefined}
            lightMode={theme === "light"}
            frequency={5}
            spread={0.2}
            taper={0.15}
            brightness={0.45}
            opacity={0.8}
          />
        </div>
      )}

      {/* Readability scrim behind the text column */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_70%_60%_at_30%_50%,rgba(250,250,252,0.94)_0%,rgba(250,250,252,0.6)_55%,transparent_100%)] dark:bg-[radial-gradient(ellipse_70%_60%_at_30%_50%,rgba(6,6,9,0.88)_0%,rgba(6,6,9,0.55)_55%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Text column (on phones the headline leaves room for the mascot on its right) */}
        <div className="lg:col-span-7">
          <motion.h1
            id="hero-title"
            {...enter(0.05)}
            // Sinhala words run longer: a step smaller on /si so the tagline stays two or three lines
            className="pr-[88px] text-[2.35rem] font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:pr-[120px] sm:text-6xl lg:pr-0 lg:text-7xl xl:text-[5.25rem] [&:lang(si)]:text-[1.9rem] [&:lang(si)]:leading-[1.2] [&:lang(si)]:tracking-normal sm:[&:lang(si)]:text-5xl lg:[&:lang(si)]:text-[3.4rem] xl:[&:lang(si)]:text-[3.75rem]"
          >
            <span className="block text-brand-purple-text">{t.hero.titleA}</span>
            <span className="relative inline-block">
              <span className="relative z-10">{t.hero.titleB}</span>
              <span
                className="absolute inset-x-[-0.06em] bottom-[0.06em] h-[0.3em] -rotate-1 rounded-sm bg-brand-yellow/85 dark:bg-brand-yellow/70"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          <motion.p
            {...enter(0.14)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Phones and tablets: the four services in a row */}
          <motion.ul {...enter(0.18)} className="mt-6 flex flex-wrap gap-2 lg:hidden">
            {t.hero.chips.map((chip, i) => {
              const s = chipStyles[i];
              const Icon = s.icon;
              return (
                <li
                  key={chip}
                  className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold", s.cls)}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {chip}
                </li>
              );
            })}
          </motion.ul>

          <motion.div {...enter(0.24)} className="mt-9">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button variant="primary" size="lg" className="min-h-12 w-full sm:w-auto" onClick={() => openFreeCheck()}>
                {t.hero.primary}
              </Button>
              <Button variant="secondary" size="lg" className="min-h-12 w-full sm:w-auto" asChild>
                <Link href={homeSectionHref(locale, sectionIds.ourWork)}>
                  {t.hero.secondary}
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-2 text-[15px] text-ink-muted">
              {t.hero.whatsappLine}
              <WhatsAppLink className="font-semibold text-ink underline-offset-4 hover:underline" iconClassName="text-brand-green-text" />
            </p>
          </motion.div>
        </div>

        {/* The mascot. Phones and tablets: small, beside the headline. Desktop: its own
            column with the four services around it. One element at every size, so its
            image can load eagerly without a wasted preload. */}
        <motion.div
          {...enter(0.12)}
          className="absolute right-3 top-0 sm:right-6 lg:relative lg:right-auto lg:col-span-5 lg:flex lg:h-[460px] lg:items-center lg:justify-center"
        >
          <div
            className="absolute left-1/2 top-1/2 hidden h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-tint-purple ring-1 ring-[#7A54BE]/15 lg:block dark:ring-[#CDBDF2]/10"
            aria-hidden="true"
          />
          <div
            className="absolute left-1/2 top-1/2 hidden h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#8C67CE]/30 lg:block"
            aria-hidden="true"
          />
          <ul className="absolute inset-0 hidden lg:block" aria-label={t.nav.items.fourThings.label}>
            {t.hero.chips.map((chip, i) => {
              const s = chipStyles[i];
              const Icon = s.icon;
              return (
                <motion.li
                  key={chip}
                  initial={{ opacity: 0, scale: 0.9, rotate: s.rotate }}
                  animate={{ opacity: 1, scale: 1, rotate: s.rotate }}
                  transition={{ duration: 0.45, delay: 0.3 + i * 0.08, ease: "easeOut" }}
                  className={cn(
                    "absolute z-20 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-[0_14px_30px_rgba(24,24,27,0.14)]",
                    s.cls,
                    s.pos
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {chip}
                </motion.li>
              );
            })}
          </ul>
          <div className="relative z-10 lg:mt-10">
            <Mascot
              size="hero"
              idle
              eager
              showTipInitially
              initialTipDesktopOnly
              bubbleSide="responsive"
              tips={t.mascot.heroTips}
              alt={t.mascot.alt}
              tapLabel={t.mascot.tapAria}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
