"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clapperboard,
  CodeXml,
  Megaphone,
  Palette,
  Sparkles,
  TrendingUp,
  Zap,
} from "@/components/ui/icons";
import WebThreads from "@/components/ui/WebThreads";
import { Mascot } from "@/components/ui/mascot";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { Magnetic, SpeechCapsule, StudioPill, TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { WhatsAppLink } from "@/components/ui/contact-links";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";
import { useIsDesktop } from "@/lib/use-media-query";
import { homeSectionHref, sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const MORPH_WORDS_EN = [
  { word: "momentum.", bg: "#8B67CE", fg: "#FFFFFF" },
  { word: "velocity.", bg: "#6A67CE", fg: "#FFFFFF" },
  { word: "customers.", bg: "#FC636B", fg: "#1B1B1B" },
  { word: "clarity.", bg: "#FBBC05", fg: "#1B1B1B" },
];

const CRAFT_DECK = [
  {
    key: "ai",
    color: "#8B67CE",
    icon: Bot,
    tagEn: "AI AGENT · 0.4s REPLY",
    tagSi: "AI සහායක · තත් 0.4",
    metric: "46",
    metricLabelEn: "tasks auto-resolved today",
    metricLabelSi: "අද ස්වයංක්‍රීයව නිම කළ කාර්යයන්",
  },
  {
    key: "software",
    color: "#6A67CE",
    icon: CodeXml,
    tagEn: "CLOUD OPS · LIVE SYNC",
    tagSi: "CLOUD පද්ධති · සජීවී",
    metric: "99.9%",
    metricLabelEn: "multi-branch stock accuracy",
    metricLabelSi: "ශාඛා අතර තොග නිරවද්‍යතාව",
  },
  {
    key: "marketing",
    color: "#FC636B",
    icon: Megaphone,
    tagEn: "CONTENT ENGINE · ON AIR",
    tagSi: "අන්තර්ගත සැලැස්ම · සක්‍රීය",
    metric: "3.4×",
    metricLabelEn: "inbound social reach",
    metricLabelSi: "සමාජ මාධ්‍ය ආකර්ෂණය",
  },
  {
    key: "branding",
    color: "#FBBC05",
    icon: Palette,
    tagEn: "IDENTITY SYSTEM · UNIFIED",
    tagSi: "සන්නාම පද්ධතිය · ඒකාබද්ධ",
    metric: "100%",
    metricLabelEn: "on-brand across every touchpoint",
    metricLabelSi: "සෑම තැනකම එකම අනන්‍යතාව",
  },
] as const;

const MARQUEE_EN = [
  "24/7 AI AGENTS",
  "WORKFLOW AUTOPILOT",
  "HIGH-SPEED WEB APPS",
  "E-COMMERCE STORES",
  "CLOUD DASHBOARDS",
  "REELS & CAMPAIGNS",
  "BRAND IDENTITY SYSTEMS",
  "WHATSAPP AUTOMATION",
];

const MARQUEE_SI = [
  "24/7 AI සහායකයන්",
  "වැඩ ප්‍රවාහ ස්වයංක්‍රීයකරණය",
  "වේගවත් වෙබ් යෙදුම්",
  "ONLINE සාප්පු",
  "CLOUD DASHBOARDS",
  "සමාජ මාධ්‍ය CAMPAIGNS",
  "සන්නාම අනන්‍යතා",
  "WHATSAPP ස්වයංක්‍රීයකරණය",
];

export function HeroSection() {
  const { t, locale, formatAmount } = useLocaleCurrency();
  const { theme } = useTheme();
  const { openFreeCheck } = useFreeCheck();
  const isDesktop = useIsDesktop();
  const reduce = useReducedMotion();

  const [activeCraft, setActiveCraft] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [hoveredDeck, setHoveredDeck] = useState(false);

  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 600], [0, -90]);
  const orbY2 = useTransform(scrollY, [0, 600], [0, 70]);

  // Cycle the kinetic headline speech-bubble & right studio deck smoothly
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setWordIdx((i) => (i + 1) % MORPH_WORDS_EN.length);
      if (!hoveredDeck) {
        setActiveCraft((i) => (i + 1) % CRAFT_DECK.length);
      }
    }, 3600);
    return () => clearInterval(id);
  }, [reduce, hoveredDeck]);

  const activeWord = MORPH_WORDS_EN[wordIdx];
  const currentDeck = CRAFT_DECK[activeCraft];

  const selectCraft = (idx: number) => {
    setActiveCraft(idx);
    setWordIdx(idx);
  };

  const marqueeItems = locale === "si" ? MARQUEE_SI : MARQUEE_EN;

  return (
    <section
      id={sectionIds.top}
      aria-labelledby="hero-title"
      className="relative flex flex-col justify-between overflow-x-clip pt-26 pb-0 lg:min-h-[100svh] lg:pt-28"
    >
      <SectionAtmosphere variant="runway" />
      {/* Parallax Brand Spectrum Ambient Orbs (exact Gogo Logo Puple.png hues) */}
      <motion.div
        style={reduce ? undefined : { y: orbY }}
        className="pointer-events-none absolute -left-32 top-8 h-[440px] w-[440px] rounded-full bg-[#8B67CE]/20 blur-[135px] dark:bg-[#8B67CE]/26"
        aria-hidden="true"
      />
      <motion.div
        style={reduce ? undefined : { y: orbY2 }}
        className="pointer-events-none absolute right-[-6rem] top-24 h-[360px] w-[360px] rounded-full bg-[#6A67CE]/16 blur-[130px] dark:bg-[#6A67CE]/22"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#FC636B]/12 to-[#FBBC05]/14 blur-[130px]"
        aria-hidden="true"
      />

      {/* WebGL Fiber Wave (desktop) */}
      {isDesktop && (
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 68%, transparent 92%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 68%, transparent 92%)",
          }}
          aria-hidden="true"
        >
          <WebThreads
            preset="fiber"
            colors={theme === "dark" ? ["#8B67CE", "#6A67CE"] : undefined}
            lightMode={theme === "light"}
            frequency={5}
            spread={0.22}
            taper={0.15}
            brightness={0.45}
            opacity={0.78}
          />
        </div>
      )}

      {/* Subtle radial readability veil */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_68%_58%_at_28%_46%,rgba(250,249,253,0.92)_0%,rgba(250,249,253,0.55)_56%,transparent_100%)] dark:bg-[radial-gradient(ellipse_68%_58%_at_28%_46%,rgba(8,7,13,0.88)_0%,rgba(8,7,13,0.52)_56%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Main Spatial Split Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 xl:col-span-7">
          <motion.div
            data-enter=""
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <StudioPill>
              {locale === "si" ? "GOGO DIGITAL LABS · ශ්‍රී ලංකාවේ සිට ලොවටම" : "GOGO DIGITAL LABS · STUDIO"}
            </StudioPill>
          </motion.div>

          <motion.h1
            id="hero-title"
            data-enter=""
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-6 text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-ink sm:text-6xl lg:text-[4.25rem] xl:text-[5rem] [&:lang(si)]:text-[2rem] [&:lang(si)]:leading-[1.22] [&:lang(si)]:tracking-normal sm:[&:lang(si)]:text-5xl lg:[&:lang(si)]:text-[3.25rem]"
          >
            <span className="block">{t.hero.titleA}</span>

            {locale === "en" ? (
              <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span>More</span>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => selectCraft((wordIdx + 1) % MORPH_WORDS_EN.length)}
                  title="Click to switch focus"
                  className="group/word relative inline-flex cursor-pointer items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple rounded-full"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeWord.word}
                      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, y: -18, scale: 0.95 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <SpeechCapsule
                        color={activeWord.bg}
                        textColor={activeWord.fg}
                        className="shadow-[0_14px_36px_rgba(139,103,206,0.32)] transition-transform duration-200 group-hover/word:scale-[1.03]"
                      >
                        {activeWord.word}
                      </SpeechCapsule>
                    </motion.span>
                  </AnimatePresence>
                </button>
              </span>
            ) : (
              <span className="mt-2 inline-block">
                <SpeechCapsule color="#8B67CE" textColor="#FFFFFF">
                  {t.hero.titleB}
                </SpeechCapsule>
              </span>
            )}
          </motion.h1>

          <motion.p
            data-enter=""
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[18px]"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Interactive Craft Quick-Selector Pills */}
          <motion.div
            data-enter=""
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {t.hero.chips.map((chip, i) => {
              const item = CRAFT_DECK[i];
              const Icon = item.icon;
              const selected = activeCraft === i;
              return (
                <button
                  suppressHydrationWarning
                  key={chip}
                  type="button"
                  onClick={() => selectCraft(i)}
                  className={cn(
                    "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple",
                    selected
                      ? "border-transparent bg-[#1B1B1B] text-white shadow-[0_8px_22px_rgba(27,27,27,0.16)] dark:bg-white dark:text-[#1B1B1B]"
                      : "border-line bg-surface-raised/85 text-ink-muted hover:border-[#8B67CE]/40 hover:text-ink"
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {chip}
                </button>
              );
            })}
          </motion.div>

          {/* Magnetic CTAs */}
          <motion.div
            data-enter=""
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => openFreeCheck()}
                  className="group/hero-cta inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#1B1B1B] pl-7 pr-2.5 text-[15px] font-bold text-white shadow-[0_16px_40px_rgba(27,27,27,0.22)] transition-all hover:bg-[#272238] hover:shadow-[0_20px_48px_rgba(139,103,206,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple sm:w-auto dark:bg-white dark:text-[#1B1B1B] dark:hover:bg-[#F4EFFE]"
                >
                  <span>{t.hero.primary}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8B67CE] text-white transition-transform duration-200 group-hover/hero-cta:rotate-45">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </Magnetic>

              <Link
                href={homeSectionHref(locale, sectionIds.ourWork)}
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full border border-line bg-surface-raised/90 px-6 text-[15px] font-semibold text-ink backdrop-blur-md transition-all hover:border-[#8B67CE]/45 hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple sm:w-auto"
              >
                <span>{t.hero.secondary}</span>
                <ArrowDownRight className="h-4 w-4 text-[#8B67CE]" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-2 text-[14px] text-ink-muted">
              <span>{t.hero.whatsappLine}</span>
              <WhatsAppLink
                className="font-semibold text-ink underline-offset-4 hover:underline"
                iconClassName="text-[#25D366]"
              />
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D GOGO Live Studio Deck + Mascot Companion */}
        <motion.div
          data-enter=""
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setHoveredDeck(true)}
          onMouseLeave={() => setHoveredDeck(false)}
          className="relative lg:col-span-6 xl:col-span-5"
        >
          <TiltCard3D intensity={6} className="group">
            <div className="relative overflow-hidden rounded-[32px] border border-white/12 bg-[#13101F] p-5 text-white shadow-[0_32px_90px_rgba(19,16,31,0.34)] sm:p-6 dark:border-white/14 dark:shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
              {/* Dynamic ambient glow matching active craft colour */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-35 blur-[70px] transition-colors duration-500"
                style={{ backgroundColor: currentDeck.color }}
                aria-hidden="true"
              />

              {/* Studio Window Chrome */}
              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <TriDots size="sm" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">
                    {locale === "si" ? currentDeck.tagSi : currentDeck.tagEn}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-2.5 py-1 font-mono text-[11px] font-semibold text-white/90">
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full"
                    style={{ backgroundColor: currentDeck.color }}
                  />
                  LIVE
                </span>
              </div>

              {/* Deck Switcher Rail */}
              <div
                role="tablist"
                aria-label={t.nav.items.fourThings.label}
                className="relative z-10 mt-4 grid grid-cols-4 gap-1.5 rounded-2xl bg-white/[0.05] p-1"
              >
                {CRAFT_DECK.map((item, i) => {
                  const Icon = item.icon;
                  const on = activeCraft === i;
                  return (
                    <button
                      suppressHydrationWarning
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => selectCraft(i)}
                      className={cn(
                        "relative flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B67CE]",
                        on ? "text-white" : "text-white/55 hover:text-white/85"
                      )}
                    >
                      {on && (
                        <motion.span
                          layoutId="hero-deck-tab"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 -z-10 rounded-xl bg-white/14 ring-1 ring-white/15"
                        />
                      )}
                      <Icon className="h-3.5 w-3.5 shrink-0" style={on ? { color: item.color } : undefined} />
                      <span className="hidden truncate sm:inline">{t.hero.chips[i].split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Live Craft Stage */}
              <div className="relative z-10 mt-4 min-h-[228px] rounded-2xl border border-white/[0.08] bg-[#0B0914]/85 p-4">
                <AnimatePresence mode="wait" initial={false}>
                  {activeCraft === 0 && (
                    <motion.div
                      key="deck-ai"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="space-y-3"
                    >
                      <div className="flex justify-end">
                        <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-white/10 px-3.5 py-2.5 text-[13.5px] text-white/90">
                          {t.whatWeFix.ai.chat.samples[0].q}
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8B67CE] text-xs font-extrabold text-white shadow-[0_0_20px_rgba(139,103,206,0.6)]">
                          GO
                        </span>
                        <div className="space-y-2">
                          <div className="rounded-2xl rounded-tl-sm bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] px-3.5 py-2.5 text-[13.5px] font-medium text-white shadow-lg">
                            {t.whatWeFix.ai.chat.samples[0].a}
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FBBC05]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FBBC05]">
                              <Zap className="h-3 w-3" /> 0.4s auto-reply
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-2.5 py-0.5 text-[11px] text-white/75">
                              <CheckCircle2 className="h-3 w-3 text-[#8B67CE]" />
                              {t.whatWeFix.ai.chat.checkedByPerson}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeCraft === 1 && (
                    <motion.div
                      key="deck-software"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="space-y-3.5"
                    >
                      <div className="flex items-baseline justify-between">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                            {t.whatWeFix.software.dashboard.sales}
                          </p>
                          <p className="font-display mt-0.5 text-2xl font-extrabold tabular-nums text-white">
                            {formatAmount(1284500)}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#6A67CE]/25 px-2.5 py-1 font-mono text-xs font-bold text-[#B8B6F8]">
                          <TrendingUp className="h-3.5 w-3.5" /> +38.4%
                        </span>
                      </div>

                      {/* Animated 7-bar sparkline */}
                      <div className="flex h-24 items-end gap-2 pt-2">
                        {[38, 52, 46, 70, 64, 92, 84].map((h, idx) => (
                          <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                            <motion.span
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ duration: 0.45, delay: idx * 0.04, ease: "easeOut" }}
                              className={cn(
                                "w-full rounded-t-md",
                                idx === 5
                                  ? "bg-gradient-to-t from-[#6A67CE] to-[#8B67CE] shadow-[0_0_16px_rgba(106,103,206,0.55)]"
                                  : "bg-white/14"
                              )}
                            />
                            <span className="font-mono text-[10px] text-white/45">
                              {t.whatWeFix.software.dashboard.days[idx]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeCraft === 2 && (
                    <motion.div
                      key="deck-marketing"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { label: "Reel 01", views: "42.8K", bg: "from-[#FC636B] to-[#8B67CE]" },
                          { label: "Carousel", views: "18.4K", bg: "from-[#8B67CE] to-[#6A67CE]" },
                          { label: "Drop Story", views: "29.1K", bg: "from-[#FBBC05] to-[#FC636B]" },
                        ].map((card) => (
                          <div
                            key={card.label}
                            className="group/reel relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3"
                          >
                            <div className={cn("h-16 rounded-lg bg-gradient-to-br opacity-85", card.bg)} />
                            <div className="mt-2 flex items-center justify-between">
                              <span className="text-[11px] font-semibold text-white/85">{card.label}</span>
                              <Clapperboard className="h-3 w-3 text-[#FC636B]" />
                            </div>
                            <p className="font-mono text-xs font-bold text-white">{card.views}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3 py-2 text-xs">
                        <span className="text-white/75">{t.whatWeFix.marketing.planned}</span>
                        <span className="font-mono font-bold text-[#FC636B]">30d locked</span>
                      </div>
                    </motion.div>
                  )}

                  {activeCraft === 3 && (
                    <motion.div
                      key="deck-branding"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="space-y-3.5"
                    >
                      <div className="flex items-center justify-between rounded-xl bg-white/[0.05] p-3">
                        <div className="flex items-center gap-3">
                          <span className="font-display flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8B67CE] text-lg font-extrabold text-white shadow-[0_8px_20px_rgba(139,103,206,0.45)]">
                            Aa
                          </span>
                          <div>
                            <p className="font-display text-sm font-bold text-white">GOGO Spectrum System</p>
                            <p className="font-mono text-[11px] text-white/55">Logo · Type · Motion · Packaging</p>
                          </div>
                        </div>
                        <Sparkles className="h-4 w-4 text-[#FBBC05]" />
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { hex: "#8B67CE", name: "Violet" },
                          { hex: "#6A67CE", name: "Indigo" },
                          { hex: "#FC636B", name: "Coral" },
                          { hex: "#FBBC05", name: "Amber" },
                        ].map((sw) => (
                          <div key={sw.hex} className="rounded-xl bg-white/[0.04] p-2 text-center">
                            <span
                              className="mx-auto block h-8 w-full rounded-lg ring-1 ring-white/15"
                              style={{ backgroundColor: sw.hex }}
                            />
                            <span className="mt-1.5 block font-mono text-[10px] text-white/70">{sw.hex}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Telemetry + Interactive Mascot Companion */}
              <div className="relative z-10 mt-4 flex items-center justify-between gap-4 pr-20">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-display text-2xl font-extrabold tabular-nums"
                      style={{ color: currentDeck.color }}
                    >
                      {currentDeck.metric}
                    </span>
                    <span className="text-xs text-white/65">
                      {locale === "si" ? currentDeck.metricLabelSi : currentDeck.metricLabelEn}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard3D>

          {/* Interactive 3D Mascot perched on the corner of the studio deck */}
          <div className=" -bottom-5 right-2 z-20 mt-4 flex justify-end sm:absolute sm:mt-0 lg:-right-4 lg:-bottom-6">
            <Mascot
              size="md"
              idle
              eager
              showTipInitially
              initialTipDesktopOnly
              bubbleSide="left"
              tips={t.mascot.heroTips}
              alt={t.mascot.alt}
              tapLabel={t.mascot.tapAria}
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Infinite Kinetic Capability Ribbon */}
      <div className="relative z-10 mt-8 border-y border-line bg-surface-raised/75 py-3.5 backdrop-blur-md">
        <div className="flex overflow-hidden select-none" aria-hidden="true">
          <div className="animate-marquee flex min-w-max shrink-0 items-center gap-8 pr-8">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span className="font-mono text-xs font-bold tracking-[0.16em] text-ink/80">
                  {item}
                </span>
                <TriDots size="xs" animated={false} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
