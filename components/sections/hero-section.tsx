"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "@/components/ui/icons";
import WebThreads from "@/components/ui/WebThreads";
import { GogoLogoMotion } from "@/components/ui/gogo-logo-motion";
import { Magnetic, SpeechCapsule, StudioPill, TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { WhatsAppLink } from "@/components/ui/contact-links";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";
import { useIsDesktop } from "@/lib/use-media-query";
import { homeSectionHref, sectionIds } from "@/lib/navigation";

const MORPH_WORDS_EN = [
  { word: "momentum.", bg: "#8B67CE", fg: "#FFFFFF" },
  { word: "velocity.", bg: "#6A67CE", fg: "#FFFFFF" },
  { word: "customers.", bg: "#FC636B", fg: "#1B1B1B" },
  { word: "clarity.", bg: "#FBBC05", fg: "#1B1B1B" },
];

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
  const { t, locale } = useLocaleCurrency();
  const { theme } = useTheme();
  const { openFreeCheck } = useFreeCheck();
  const isDesktop = useIsDesktop();
  const reduce = useReducedMotion();

  const [wordIdx, setWordIdx] = useState(0);

  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 600], [0, -90]);
  const orbY2 = useTransform(scrollY, [0, 600], [0, 70]);

  // Cycle the kinetic headline speech-bubble smoothly
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setWordIdx((i) => (i + 1) % MORPH_WORDS_EN.length);
    }, 3600);
    return () => clearInterval(id);
  }, [reduce]);

  const activeWord = MORPH_WORDS_EN[wordIdx];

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
        <div className="lg:col-span-6">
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
                  onClick={() => setWordIdx((wordIdx + 1) % MORPH_WORDS_EN.length)}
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
                        className="text-white shadow-[0_14px_36px_rgba(139,103,206,0.32)] transition-transform duration-200 group-hover/word:scale-[1.03] dark:text-[#1B1B1B]"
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

        {/* Right Column: Kinetic GOGO Digital Labs Brand Motion Graphic */}
        <motion.div
          data-enter=""
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          <GogoLogoMotion />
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
