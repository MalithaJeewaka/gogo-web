"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Asterisk,
  Link2,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConnectedFieldCanvas } from "@/components/ui/connected-field-canvas";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useSimulator, type ServiceKey } from "@/components/layout/simulator-context";

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const { t } = useLocaleCurrency();
  const { jumpToService } = useSimulator();
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % t.hero.rotating.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [t.hero.rotating.length]);

  const floatingPills: Array<{
    key: ServiceKey;
    label: string;
    bg: string;
    text: string;
    icon: React.ComponentType<{ className?: string }>;
    position: string;
    rotate: number;
    floatDelay: number;
  }> = [
    {
      key: "ai",
      label: t.hero.pills.ai,
      bg: "bg-[#8C67CE]",
      text: "text-white",
      icon: Sparkles,
      position: "md:-left-6 md:top-6 lg:-left-10",
      rotate: -9,
      floatDelay: 0,
    },
    {
      key: "software",
      label: t.hero.pills.software,
      bg: "bg-[#15AD41]",
      text: "text-white",
      icon: Terminal,
      position: "md:right-10 md:-top-4 lg:right-16",
      rotate: 7,
      floatDelay: 0.4,
    },
    {
      key: "web",
      label: t.hero.pills.web,
      bg: "bg-[#FBCA00]",
      text: "text-[#18181B]",
      icon: Link2,
      position: "md:left-12 md:-bottom-10",
      rotate: 6,
      floatDelay: 0.8,
    },
    {
      key: "branding",
      label: t.hero.pills.branding,
      bg: "bg-[#FC5A78]",
      text: "text-white",
      icon: Asterisk,
      position: "md:-right-6 md:bottom-2 lg:-right-12",
      rotate: -7,
      floatDelay: 1.2,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Crisp White Studio Grid Canvas (Cover.webp) */}
      <div className="pointer-events-none absolute inset-0 bg-studio-grid" />
      <ConnectedFieldCanvas variant="hero" />

      {/* Soft Purple & Yellow Edge Glows (Cover.webp exact palette) */}
      <div
        className="pointer-events-none absolute -left-32 -top-28 h-[460px] w-[460px] rounded-full bg-[#8C67CE]/35 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/3 -top-32 h-[320px] w-[460px] rounded-full bg-[#FC5A78]/25 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#FBCA00]/40 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 h-[340px] w-[340px] rounded-full bg-[#FBCA00]/25 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full bg-[#F7F7FA] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C67CE]"
        >
          <span className="h-2 w-2 rounded-full bg-[#8C67CE]" />
          {t.hero.eyebrow}
        </motion.div>

        {/* Focal Headline Stage with 4 Floating Service Pills */}
        <div className="relative mx-auto mt-10 max-w-4xl py-6 md:py-10">
          {/* Desktop Floating Pills around Headline */}
          {floatingPills.map((pill) => {
            const Icon = pill.icon;
            return (
              <motion.button
                key={pill.key}
                type="button"
                onClick={() => jumpToService(pill.key)}
                initial={{ opacity: 0, scale: 0.85, rotate: pill.rotate }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: pill.rotate,
                  y: [0, -6, 0],
                }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.15 },
                  scale: { duration: 0.5, delay: 0.15 },
                  y: {
                    duration: 3.6,
                    delay: pill.floatDelay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.08, rotate: 0 }}
                whileTap={{ scale: 0.96 }}
                className={`hidden md:inline-flex absolute ${pill.position} z-20 items-center gap-2 rounded-full ${pill.bg} ${pill.text} px-4 py-2 text-xs font-semibold shadow-[0_14px_30px_rgba(24,24,27,0.14)] cursor-pointer`}
              >
                <Icon className="h-3.5 w-3.5" />
                {pill.label}
              </motion.button>
            );
          })}

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl font-bold tracking-[-0.04em] text-[#18181B] sm:text-6xl lg:text-[68px] lg:leading-[1.06]"
          >
            <span className="block">{t.hero.titleTop}</span>
            <span className="relative mt-1 grid justify-items-center">
              {t.hero.rotating.map((phrase) => (
                <span
                  key={`sizer-${phrase}`}
                  aria-hidden="true"
                  className="col-start-1 row-start-1 invisible select-none pointer-events-none pb-1"
                >
                  {phrase}
                </span>
              ))}

              <AnimatePresence initial={false}>
                <motion.span
                  key={t.hero.rotating[headlineIndex]}
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="col-start-1 row-start-1 pb-1 bg-gradient-to-r from-[#8C67CE] via-[#FC5A78] to-[#FBCA00] bg-clip-text text-transparent will-change-transform"
                >
                  {t.hero.rotating[headlineIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>
        </div>

        {/* Mobile Interactive Service Pills */}
        <div className="mt-4 flex flex-wrap justify-center gap-2 md:hidden">
          {floatingPills.map((pill) => {
            const Icon = pill.icon;
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => jumpToService(pill.key)}
                className={`inline-flex items-center gap-1.5 rounded-full ${pill.bg} ${pill.text} px-3.5 py-1.5 text-xs font-semibold shadow-sm cursor-pointer`}
              >
                <Icon className="h-3.5 w-3.5" />
                {pill.label}
              </button>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Button variant="primary" size="lg" asChild>
            <Link href="#simulator">
              {t.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="secondary" size="lg" onClick={() => openDemoModal()}>
            {t.hero.secondaryCta}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
