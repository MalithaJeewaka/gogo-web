"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  Link2,
  MousePointer2,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import LightRays from "@/components/ui/LightRays";
import WebThreads from "@/components/ui/WebThreads";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";
import { useSimulator, type ServiceKey } from "@/components/layout/simulator-context";
import { cn } from "@/lib/utils";

function GogoHeroMascot({ theme }: { theme: "dark" | "light" }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, y: [0, -8, 0], scale: 1 }}
      transition={{
        opacity: { duration: 0.6, delay: 0.3 },
        x: { duration: 0.6, delay: 0.3 },
        scale: { duration: 0.6, delay: 0.3 },
        y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={{ scale: 1.08, rotate: -3 }}
      className="hidden lg:flex flex-col items-center select-none pointer-events-auto cursor-pointer"
    >
      {/* Speech Bubble Prompt */}
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "mb-1 rounded-full border px-3 py-1 text-[11px] font-semibold shadow-sm backdrop-blur-md",
          theme === "dark"
            ? "border-white/15 bg-[#14141E]/95 text-zinc-100"
            : "border-zinc-200 bg-white/95 text-[#18181B]"
        )}
      >
        Try the live demo ↓
      </motion.div>

      {/* Real GOGO Mascot Character */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-x-4 bottom-2 h-8 rounded-full bg-[#8C67CE]/35 blur-xl"
          aria-hidden="true"
        />
        <Image
          src="/mascot/mascot-cutout.png"
          alt="GOGO Mascot"
          width={148}
          height={174}
          priority
          className="relative h-[142px] w-auto object-contain drop-shadow-[0_16px_28px_rgba(140,103,206,0.32)]"
        />
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  const { locale, t } = useLocaleCurrency();
  const { theme } = useTheme();
  const { jumpToService } = useSimulator();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const floatingPills: Array<{
    key: ServiceKey;
    label: string;
    bg: string;
    text: string;
    pointerColor: string;
    pointerCorner: string;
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
      pointerColor: "text-[#8C67CE]",
      pointerCorner: "-right-3 -bottom-3 -rotate-12",
      icon: Sparkles,
      position: "md:left-0 md:top-2 lg:left-2",
      rotate: -8,
      floatDelay: 0,
    },
    {
      key: "software",
      label: t.hero.pills.software,
      bg: "bg-[#15AD41]",
      text: "text-white",
      pointerColor: "text-[#15AD41]",
      pointerCorner: "-left-3 -bottom-3 rotate-12",
      icon: Terminal,
      position: "md:right-0 md:top-2 lg:right-2",
      rotate: 7,
      floatDelay: 0.4,
    },
    {
      key: "web",
      label: t.hero.pills.web,
      bg: "bg-[#FBCA00]",
      text: "text-[#18181B]",
      pointerColor: "text-[#D9A700]",
      pointerCorner: "-right-3 -top-3 rotate-90",
      icon: Link2,
      position: "md:left-4 md:bottom-1 lg:left-8",
      rotate: 5,
      floatDelay: 0.8,
    },
    {
      key: "branding",
      label: t.hero.pills.branding,
      bg: "bg-[#FC5A78]",
      text: "text-white",
      pointerColor: "text-[#FC5A78]",
      pointerCorner: "-left-3 -top-3 -rotate-45",
      icon: Asterisk,
      position: "md:right-4 md:bottom-1 lg:right-8",
      rotate: -6,
      floatDelay: 1.2,
    },
  ];

  const isEn = locale === "en";

  return (
    <section
      className={cn(
        "relative flex min-h-[100dvh] items-center justify-center overflow-hidden pt-24 pb-16",
        theme === "dark" ? "bg-[#060609]" : "bg-white"
      )}
    >
      {/* Crisp square grid (#E7E7EE on white, subtle grid on dark) */}
      <div className="pointer-events-none absolute inset-0 bg-studio-grid" />

      {/* Soft Purple & Yellow Ambient Edge Glows */}
      <div
        className="pointer-events-none absolute -left-32 -top-28 h-[420px] w-[420px] rounded-full bg-[#8C67CE]/20 dark:bg-[#8C67CE]/25 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-[360px] w-[360px] rounded-full bg-[#FBCA00]/22 dark:bg-[#FBCA00]/16 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-1/4 h-[320px] w-[440px] rounded-full bg-[#8C67CE]/14 dark:bg-[#8C67CE]/18 blur-[130px]"
        aria-hidden="true"
      />

      {/* Interactive LightRays atmosphere with gradual bottom fade */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, #000000 0%, #000000 65%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, #000000 0%, #000000 65%, transparent 100%)",
        }}
      >
        <LightRays
          raysOrigin="top-center"
          raysColor="#8C67CE"
          raysSpeed={0.9}
          lightSpread={0.75}
          rayLength={2.4}
          glow={theme === "light" ? 0.35 : 0.6}
          haze={0.28}
          intensity={theme === "light" ? 0.65 : 1.15}
          followMouse
          mouseInfluence={0.12}
          lightMode={theme === "light"}
          opacity={theme === "light" ? 0.55 : 0.85}
        />
      </div>

      {/* Interactive WebThreads weaving across the middle of the hero */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000000 18%, #000000 82%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000000 18%, #000000 82%, transparent 100%)",
        }}
        aria-hidden="true"
      >
        <WebThreads
          colors={["#5227FF", "#FF9FFC"]}
          coreColor="#ffffff"
          lightMode={theme === "light"}
          threadCount={6}
          speed={0.2}
          frequency={isMobile ? 3.4 : 5}
          spread={isMobile ? 0.08 : 0.18}
          taper={isMobile ? 0.55 : 1}
          position={0.5}
          pinch={0.5}
          nodes={1}
          angle={0}
          glow={0.02}
          falloff={0.6}
          thickness={1.1}
          brightness={0.5}
          opacity={0.85}
          depth={0}
          pulses={0}
          fade={0}
          grain={0.05}
          mouseStrength={0.5}
          mirror
          shimmer={false}
          intro
          mouseInteraction
          pulseOnClick
          paused={false}
        />
      </div>

      {/* Soft radial readability scrim right behind the center headline */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-[2]",
          theme === "dark"
            ? "bg-[radial-gradient(ellipse_55%_42%_at_50%_46%,rgba(6,6,9,0.72)_0%,rgba(6,6,9,0.32)_55%,transparent_100%)]"
            : "bg-[radial-gradient(ellipse_55%_42%_at_50%_46%,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.4)_55%,transparent_100%)]"
        )}
        aria-hidden="true"
      />

      {/* Smooth bottom blend into the page canvas */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 bg-gradient-to-b from-transparent",
          theme === "dark" ? "to-[#060609]" : "to-[#FAFAFC]"
        )}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] shadow-xs backdrop-blur-md",
            theme === "dark"
              ? "border-white/10 bg-[#0F0F16]/90 text-[#B79CF0]"
              : "border-zinc-200/80 bg-white/90 text-[#6D48B6]"
          )}
        >
          <span className="h-2 w-2 rounded-full bg-[#8C67CE]" />
          {t.hero.eyebrow}
        </motion.div>

        {/* Focal Headline Stage with 4 Outer Floating Service Pills + Tiny Cursor Pointers */}
        <div className="relative mx-auto mt-10 w-full max-w-5xl py-8 md:py-12">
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
                <MousePointer2
                  className={`pointer-events-none absolute ${pill.pointerCorner} h-3.5 w-3.5 ${pill.pointerColor} fill-current drop-shadow-xs`}
                  aria-hidden="true"
                />
              </motion.button>
            );
          })}

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className={cn(
              "mx-auto max-w-2xl text-4xl font-bold tracking-[-0.04em] text-[#18181B] dark:text-white sm:text-6xl lg:text-[72px] lg:leading-[1.06]",
              theme === "dark"
                ? "drop-shadow-[0_4px_26px_rgba(6,6,9,0.9)]"
                : "drop-shadow-[0_2px_18px_rgba(255,255,255,0.95)]"
            )}
          >
            {isEn ? (
              <>
                <span className="block">
                  Build <span className="text-[#8C67CE]">Smarter.</span>
                </span>
                <span className="block mt-1">
                  Grow <span className="text-[#FBCA00]">Faster.</span>
                </span>
              </>
            ) : (
              <>
                <span className="block">{t.hero.titleTop}</span>
                <span className="block mt-1 text-[#8C67CE]">
                  {t.hero.rotating[0]}
                </span>
              </>
            )}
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
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="relative mx-auto mt-9 flex w-full max-w-5xl flex-wrap items-center justify-center gap-3.5"
        >
          <Button variant="primary" size="lg" asChild>
            <Link href="#simulator">
              {t.hero.primaryCta}
              <ArrowDown className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/solutions">
              {t.hero.secondaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>

          {/* Real GOGO Mascot standing cleanly to the right of the CTAs */}
          <Link
            href="#simulator"
            aria-label="Jump to interactive simulator"
            className="hidden lg:block absolute right-4 -bottom-8 xl:right-8"
          >
            <GogoHeroMascot theme={theme} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
