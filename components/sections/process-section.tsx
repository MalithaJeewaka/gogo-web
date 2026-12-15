"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Check,
  Database,
  Hammer,
  Headphones,
  MousePointer2,
  Rocket,
  Search,
  Sparkles,
  Users,
  Zap,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal, SpotlightCard, TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const STEP_META = [
  { icon: Search, color: "#6A67CE", glow: "rgba(139, 103, 206, 0.22)", num: "01" },
  { icon: Hammer, color: "#FC636B", glow: "rgba(139, 103, 206, 0.22)", num: "02" },
  { icon: Rocket, color: "#FBBC05", glow: "rgba(139, 103, 206, 0.22)", num: "03" },
] as const;

/* ============================================================================ */
/* STAGE 01: FULL-CARD EDGE-TO-EDGE RADAR SCANNER                               */
/* ============================================================================ */

const RADAR_BLIPS = [
  { x: "24%", y: "34%", labelEn: "Manual Replies", labelSi: "අතින් පිළිතුරු", c: "#FC636B" },
  { x: "76%", y: "32%", labelEn: "Excel Silos", labelSi: "Excel ගොනු", c: "#FBBC05" },
  { x: "66%", y: "74%", labelEn: "Slow Web", labelSi: "මන්දගාමී වෙබ්", c: "#8B67CE" },
] as const;

function DiscoverRadarStage({ inView }: { inView: boolean }) {
  const { locale } = useLocaleCurrency();
  const reduce = useReducedMotion();
  const [playLock, setPlayLock] = useState(0);
  const [manual, setManual] = useState(false);
  const lockedIdx = reduce ? 0 : playLock;

  useEffect(() => {
    if (!inView || reduce || manual) return;
    const id = setInterval(() => {
      setPlayLock((i) => (i + 1) % RADAR_BLIPS.length);
    }, 2200);
    return () => clearInterval(id);
  }, [inView, reduce, manual]);

  return (
    <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden sm:h-[320px]">
      {/* Oversized Concentric Radar Rings filling the full card */}
      <span className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-ink/[0.08] dark:border-white/[0.08]" aria-hidden="true" />
      <span className="pointer-events-none absolute h-[220px] w-[220px] rounded-full border border-ink/[0.09] dark:border-white/[0.09]" aria-hidden="true" />
      <span className="pointer-events-none absolute h-[120px] w-[120px] rounded-full border border-[#8B67CE]/35" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-ink/[0.06] dark:bg-white/[0.06]" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-ink/[0.06] dark:bg-white/[0.06]" aria-hidden="true" />

      {/* Large Rotating Conic Radar Beam */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "linear" }}
          style={{
            background:
              "conic-gradient(from 0deg, rgba(139,103,206,0.42) 0deg, rgba(106,103,206,0.12) 60deg, transparent 92deg, transparent 360deg)",
          }}
          className="pointer-events-none absolute h-[320px] w-[320px] rounded-full"
        />
      )}

      {/* Center GOGO Hub */}
      <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] font-display text-xs font-extrabold text-white shadow-[0_0_32px_rgba(139,103,206,0.7)] ring-4 ring-surface-raised">
        GO
      </span>

      {/* Interactive Bottleneck Blips with Floating Target Labels */}
      {RADAR_BLIPS.map((blip, i) => {
        const active = i === lockedIdx;
        return (
          <button
            suppressHydrationWarning
            key={blip.labelEn}
            type="button"
            onClick={() => {
              setManual(true);
              setPlayLock(i);
            }}
            aria-label={locale === "si" ? blip.labelSi : blip.labelEn}
            style={{ left: blip.x, top: blip.y }}
            className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1.5 focus-visible:outline-none"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              {active && !reduce && (
                <motion.span
                  animate={{ scale: [1, 2.5], opacity: [0.85, 0] }}
                  transition={{ duration: 1.15, repeat: Infinity }}
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: blip.c }}
                />
              )}
              <span
                className={cn(
                  "relative h-3.5 w-3.5 rounded-full ring-2 ring-surface-raised transition-transform",
                  active ? "scale-125" : "opacity-70 hover:scale-110"
                )}
                style={{ backgroundColor: blip.c }}
              />
            </span>
            <motion.span
              animate={{ opacity: active ? 1 : 0.45, y: active ? 0 : 2 }}
              className="whitespace-nowrap rounded-full bg-surface-raised/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink shadow-sm ring-1 ring-line backdrop-blur-sm"
            >
              {locale === "si" ? blip.labelSi : blip.labelEn}
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================ */
/* STAGE 02: FULL-CARD EDGE-TO-EDGE LIVE APP BUILDER                            */
/* ============================================================================ */

function SprintBuildStage({ inView }: { inView: boolean }) {
  const { t, locale } = useLocaleCurrency();
  const w = t.howWeWork.weeks;
  const reduce = useReducedMotion();

  const [playWeek, setPlayWeek] = useState(0);
  const week = reduce ? 2 : playWeek;

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => {
      setPlayWeek((prev) => (prev + 1) % 3);
    }, 2400);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <div
      onClick={() => setPlayWeek((prev) => (prev + 1) % 3)}
      className="relative flex h-[300px] w-full cursor-pointer flex-col justify-center px-6 py-4 sm:h-[320px]"
    >
      {/* Floating minimal phase header */}
      <div className="mb-4 flex items-center justify-between" aria-hidden="true">
        <div className="flex items-center gap-2">
          <TriDots size="xs" animated={false} />
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-purple-text">
            {w.labels[week]}
          </span>
        </div>
        <span className="font-mono text-[10.5px] font-bold text-ink-muted">
          {week === 0 ? "WIREFRAME" : week === 1 ? "LIVE DATA" : "READY TO SHIP"}
        </span>
      </div>

      {/* Large Full-Width Animated App Canvas (no nested inner boxes!) */}
      <div className="relative min-h-[205px] w-full">
        <AnimatePresence mode="wait" initial={false}>
          {week === 0 && (
            <motion.div
              key="w0"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative grid grid-cols-3 gap-3"
              aria-hidden="true"
            >
              <div className="col-span-2 h-28 rounded-2xl border-2 border-dashed border-ink/20 bg-surface-sunken/50 dark:border-white/20 dark:bg-white/[0.03]" />
              <div className="h-28 rounded-2xl border-2 border-dashed border-[#FC636B]/55 bg-[#FC636B]/10" />
              <div className="col-span-2 h-16 rounded-2xl border-2 border-dashed border-ink/15 dark:border-white/15" />
              <div className="h-16 rounded-2xl border-2 border-dashed border-[#8B67CE]/45 bg-[#8B67CE]/10" />
              {/* Large Gliding Builder Cursor */}
              {!reduce && (
                <motion.span
                  animate={{ x: [20, 180, 105], y: [18, 92, 46] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute left-0 top-0 text-[#FC636B] drop-shadow-md"
                >
                  <MousePointer2 className="h-6 w-6 fill-[#FC636B]" />
                </motion.span>
              )}
            </motion.div>
          )}

          {week === 1 && (
            <motion.div
              key="w1"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
              aria-hidden="true"
            >
              <div className="flex h-32 items-end gap-2.5 pt-2">
                {[42, 66, 54, 86, 74, 98, 82].map((h, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: "easeOut" }}
                    className="flex-1 rounded-t-xl bg-gradient-to-t from-[#6A67CE] via-[#8B67CE] to-[#CBB6F8] shadow-[0_6px_18px_rgba(139,103,206,0.3)]"
                  />
                ))}
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#8B67CE]/14 px-4 py-2.5 font-mono text-xs font-bold text-brand-purple-text">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-[#FBBC05]" /> Live Data Stream
                </span>
                <span>200 OK</span>
              </div>
            </motion.div>
          )}

          {week === 2 && (
            <motion.div
              key="w2"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="flex h-[196px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#8B67CE]/25 via-[#6A67CE]/18 to-[#FC636B]/20 p-5 ring-1 ring-[#8B67CE]/30"
              aria-hidden="true"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-extrabold text-ink">v1.0 Polished</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FBBC05] px-3 py-1 font-mono text-xs font-extrabold text-[#1B1B1B] shadow-sm">
                  <Check className="h-3.5 w-3.5" /> {w.done}
                </span>
              </div>
              <div className="space-y-2.5">
                <span className="block h-2.5 w-3/4 rounded-full bg-ink/15 dark:bg-white/20" />
                <span className="block h-2.5 w-1/2 rounded-full bg-ink/10 dark:bg-white/15" />
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="h-2.5 flex-1 rounded-full bg-gogo-spectrum" />
                <span className="rounded-full bg-[#1B1B1B] px-4 py-1.5 font-mono text-xs font-extrabold text-white dark:bg-white dark:text-[#1B1B1B]">
                  {locale === "si" ? "අනුමතයි" : "Approved"}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle step progress dots */}
      <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === week ? "w-7 bg-[#FC636B]" : "w-2 bg-ink/15 dark:bg-white/15"
            )}
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================ */
/* STAGE 03: FULL-CARD EDGE-TO-EDGE ROCKET TRAJECTORY                           */
/* ============================================================================ */

function LaunchLiftoffStage({ inView }: { inView: boolean }) {
  const { locale } = useLocaleCurrency();
  const reduce = useReducedMotion();

  const [armedCount, setArmedCount] = useState(3);
  const armed = reduce ? 3 : armedCount;

  useEffect(() => {
    if (!inView || reduce) return;
    let step = 1;
    const id = setInterval(() => {
      step = (step % 4) + 1;
      setArmedCount(Math.min(3, step));
    }, 1150);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const launched = armed >= 3;
  const milestones = [
    { icon: Users, label: locale === "si" ? "කණ්ඩායම" : "Team", x: "18%", y: "74%", c: "#8B67CE" },
    { icon: Database, label: locale === "si" ? "දත්ත" : "Data", x: "50%", y: "58%", c: "#FC636B" },
    { icon: Headphones, label: locale === "si" ? "සහාය" : "Care", x: "80%", y: "34%", c: "#FBBC05" },
  ];

  return (
    <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden sm:h-[320px]">
      {/* Huge Sweeping SVG Trajectory Arc spanning the entire card */}
      <svg viewBox="0 0 360 260" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="runway-full-arc" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6A67CE" />
            <stop offset="50%" stopColor="#FC636B" />
            <stop offset="100%" stopColor="#FBBC05" />
          </linearGradient>
        </defs>
        <path
          d="M 28 220 Q 175 205 322 44"
          fill="none"
          stroke="currentColor"
          className="text-ink/10 dark:text-white/10"
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
        <motion.path
          d="M 28 220 Q 175 205 322 44"
          fill="none"
          stroke="url(#runway-full-arc)"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: armed / 3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Floating Milestone Ticks along the flight path */}
      {milestones.map((m, idx) => {
        const lit = idx < armed;
        const Icon = m.icon;
        return (
          <motion.span
            key={m.label}
            animate={{ opacity: lit ? 1 : 0.35, scale: lit ? 1 : 0.92 }}
            style={{ left: m.x, top: m.y }}
            className="absolute z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-surface-raised/90 px-2.5 py-1 font-mono text-[10.5px] font-bold text-ink shadow-sm ring-1 ring-line backdrop-blur-sm"
          >
            <Icon className="h-3.5 w-3.5" style={{ color: m.c }} aria-hidden="true" />
            {m.label}
          </motion.span>
        );
      })}

      {/* Large Animated Rocket gliding across the full card */}
      <motion.div
        animate={{
          x: armed === 1 ? -96 : armed === 2 ? 0 : 96,
          y: armed === 1 ? 66 : armed === 2 ? 12 : -62,
          rotate: armed === 3 ? 10 : 24,
        }}
        transition={{ type: "spring", stiffness: 170, damping: 20 }}
        className="relative z-20 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FBBC05] to-[#FC636B] text-[#1B1B1B] shadow-[0_0_40px_rgba(251,188,5,0.55)]"
      >
        <Rocket className="h-7 w-7" aria-hidden="true" />
      </motion.div>

      {/* Floating Live Status Beacon */}
      <motion.span
        animate={{ opacity: launched ? 1 : 0.4, scale: launched ? 1 : 0.95 }}
        className="absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-[#FBBC05]/18 px-3 py-1 font-mono text-[11px] font-bold text-brand-yellow-text"
      >
        <Sparkles className="h-3.5 w-3.5" />
        {launched ? (locale === "si" ? "සජීවීයි · LIVE" : "LIVE · 99.9%") : "ARMING..."}
      </motion.span>
    </div>
  );
}

const STAGE_VISUALS = [DiscoverRadarStage, SprintBuildStage, LaunchLiftoffStage];

/* ============================================================================ */
/* SECTION                                                                      */
/* ============================================================================ */

export function ProcessSection() {
  const { t } = useLocaleCurrency();
  const h = t.howWeWork;
  const [active, setActive] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });

  return (
    <section id={sectionIds.howWeWork} aria-labelledby="hw-title" className="relative overflow-hidden py-20 sm:py-28">
      <SectionAtmosphere variant="runway" />
      <div ref={sectionRef} className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="LAUNCH RUNWAY"
              headingId="hw-title"
              title={h.title}
              description={h.subtitle}
            />
            <FreeCheckButton size="md" className="self-start sm:self-end" />
          </div>
        </Reveal>

        {/* Glowing Spectrum Progress Connector (Desktop) */}
        <div className="relative mt-11 hidden lg:block" aria-hidden="true">
          <div className="h-[2px] w-full rounded-full bg-line" />
          <motion.div
            initial={false}
            animate={{ width: `${((active + 1) / 3) * 100}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="bg-gogo-spectrum -mt-[2px] h-[3px] rounded-full shadow-[0_0_16px_rgba(139,103,206,0.55)]"
          />
        </div>

        {/* 3 Full-Card Edge-to-Edge Animated Runway Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {h.steps.map((step, i) => {
            const meta = STEP_META[i];
            const Icon = meta.icon;
            const Visual = STAGE_VISUALS[i];
            const isSelected = active === i;

            return (
              <Reveal key={step.title} delay={i * 0.07}>
                <div
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="h-full"
                >
                  <SpotlightCard
                    accent={meta.glow}
                    className={cn(
                      "h-full transition-all duration-300",
                      isSelected && "ring-2 ring-[#8B67CE]/40"
                    )}
                  >
                    <div className="flex h-full flex-col justify-between">
                      {/* Top Floating Step Pill */}
                      <div className="flex items-center justify-between px-6 pt-6">
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-xl shadow-sm"
                          style={{
                            backgroundColor: meta.color,
                            color: i === 0 ? "#FFFFFF" : "#1B1B1B",
                          }}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="rounded-full border border-line bg-surface-sunken/80 px-3 py-1 font-mono text-[11px] font-bold text-ink-muted">
                          {meta.num} · {step.when}
                        </span>
                      </div>

                      {/* Full-Card Unboxed Animated Centerpiece */}
                      <div className="relative flex flex-1 items-center justify-center">
                        <Visual inView={inView} />
                      </div>

                      {/* Clean Minimal Title + Short Description anchored at bottom */}
                      <div className="px-6 pb-6 pt-2">
                        <h3 className="font-display text-xl font-extrabold tracking-[-0.025em] text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-snug text-ink-muted">{step.summary}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
