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

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

/* ============================================================================ */
/* STAGE 01 VISUAL: LIVE RADAR SCANNER -> BLUEPRINT LOCK                        */
/* ============================================================================ */

const RADAR_BLIPS = [
  { x: "26%", y: "30%", labelEn: "Manual Replies", labelSi: "අතින් පිළිතුරු", c: "#FC636B" },
  { x: "72%", y: "36%", labelEn: "Excel Silos", labelSi: "Excel ගොනු", c: "#FBBC05" },
  { x: "56%", y: "72%", labelEn: "Slow Web", labelSi: "මන්දගාමී වෙබ්", c: "#8B67CE" },
] as const;

function DiscoverRadarVisual({ inView }: { inView: boolean }) {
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

  const current = RADAR_BLIPS[lockedIdx];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
      {/* Radar Grid Stage */}
      <div className="relative mx-auto flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-[#0B0914]">
        {/* Concentric radar rings */}
        <span className="pointer-events-none absolute h-40 w-40 rounded-full border border-white/[0.08]" aria-hidden="true" />
        <span className="pointer-events-none absolute h-26 w-26 rounded-full border border-white/[0.08]" aria-hidden="true" />
        <span className="pointer-events-none absolute h-12 w-12 rounded-full border border-[#6A67CE]/35" aria-hidden="true" />
        <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/[0.05]" aria-hidden="true" />
        <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/[0.05]" aria-hidden="true" />

        {/* Rotating Conic Radar Beam */}
        {!reduce && (
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
            style={{
              background:
                "conic-gradient(from 0deg, rgba(106,103,206,0.48) 0deg, rgba(139,103,206,0.12) 55deg, transparent 85deg, transparent 360deg)",
            }}
            className="pointer-events-none absolute h-44 w-44 rounded-full"
          />
        )}

        {/* Center GOGO Hub */}
        <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#6A67CE] font-mono text-[9px] font-extrabold text-white shadow-[0_0_20px_rgba(106,103,206,0.8)]">
          GO
        </span>

        {/* Interactive Bottleneck Blips */}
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
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none"
            >
              <span className="relative flex h-4 w-4 items-center justify-center">
                {active && !reduce && (
                  <motion.span
                    animate={{ scale: [1, 2.2], opacity: [0.85, 0] }}
                    transition={{ duration: 1.1, repeat: Infinity }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: blip.c }}
                  />
                )}
                <span
                  className={cn(
                    "relative h-3 w-3 rounded-full ring-2 ring-[#0B0914] transition-transform",
                    active ? "scale-125" : "opacity-65 hover:scale-110"
                  )}
                  style={{ backgroundColor: blip.c }}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Locked Target Readout */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: current.c }} />
          <motion.span
            key={current.labelEn}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="truncate font-mono text-[11px] font-bold text-white"
          >
            {locale === "si" ? current.labelSi : current.labelEn}
          </motion.span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#6A67CE]/25 px-2 py-0.5 font-mono text-[10px] font-bold text-[#B8B6F8]">
          {locale === "si" ? "සැලැස්ම" : "BLUEPRINT"}
          <Check className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* STAGE 02 VISUAL: LIVE WEEKLY APP BUILDER (WIREFRAME -> DATA -> LIVE UI)      */
/* ============================================================================ */

function SprintBuildVisual({ inView }: { inView: boolean }) {
  const { t, locale } = useLocaleCurrency();
  const w = t.howWeWork.weeks;
  const reduce = useReducedMotion();

  const [playWeek, setPlayWeek] = useState(0);
  const [manual, setManual] = useState(false);
  const week = reduce ? 2 : playWeek;

  useEffect(() => {
    if (!inView || reduce || manual) return;
    const id = setInterval(() => {
      setPlayWeek((prev) => (prev + 1) % 3);
    }, 2400);
    return () => clearInterval(id);
  }, [inView, reduce, manual]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
      {/* Compact W1 / W2 / W3 Switcher */}
      <div role="group" className="mb-3 grid grid-cols-3 gap-1 rounded-full bg-white/[0.06] p-1">
        {w.labels.map((label, i) => (
          <button
            suppressHydrationWarning
            key={label}
            type="button"
            aria-pressed={week === i}
            onClick={() => {
              setManual(true);
              setPlayWeek(i);
            }}
            className={cn(
              "relative z-0 min-h-7 cursor-pointer rounded-full font-mono text-[10.5px] font-bold transition-colors",
              focusRing,
              week === i ? "text-[#1B1B1B]" : "text-white/55 hover:text-white"
            )}
          >
            {week === i && (
              <motion.span
                layoutId="runway-week-pill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#FC636B]"
              />
            )}
            {label}
          </button>
        ))}
      </div>

      {/* Live Morphing Device Screen */}
      <div className="relative h-36 overflow-hidden rounded-xl border border-white/10 bg-[#0B0914] p-3">
        <div className="mb-2.5 flex items-center justify-between" aria-hidden="true">
          <TriDots size="xs" animated={false} />
          <span className="font-mono text-[9.5px] font-bold text-white/50">
            {week === 0 ? "WIREFRAME" : week === 1 ? "API CONNECTED" : "READY TO SHIP"}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {week === 0 && (
            <motion.div
              key="w0"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="relative grid grid-cols-3 gap-2"
              aria-hidden="true"
            >
              <div className="col-span-2 h-14 rounded-lg border border-dashed border-white/25 bg-white/[0.03]" />
              <div className="h-14 rounded-lg border border-dashed border-[#FC636B]/45 bg-[#FC636B]/10" />
              <div className="col-span-3 h-7 rounded-lg border border-dashed border-white/20" />
              {/* Animated Builder Cursor */}
              {!reduce && (
                <motion.span
                  animate={{ x: [12, 110, 68], y: [8, 42, 18] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute left-0 top-0 text-[#FC636B]"
                >
                  <MousePointer2 className="h-4 w-4 fill-[#FC636B]" />
                </motion.span>
              )}
            </motion.div>
          )}

          {week === 1 && (
            <motion.div
              key="w1"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="space-y-2.5"
              aria-hidden="true"
            >
              <div className="flex h-14 items-end gap-1.5 rounded-lg bg-white/[0.04] p-2">
                {[38, 62, 50, 84, 72, 95].map((h, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-[#6A67CE] to-[#8B67CE]"
                  />
                ))}
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#6A67CE]/20 px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#CBB6F8]">
                <span className="inline-flex items-center gap-1">
                  <Zap className="h-3 w-3 text-[#FBBC05]" /> Live Data Stream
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
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex h-24 flex-col justify-between rounded-xl bg-gradient-to-br from-[#8B67CE]/30 via-[#6A67CE]/20 to-[#FC636B]/25 p-3 ring-1 ring-white/15"
              aria-hidden="true"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-extrabold text-white">v1.0 Polished</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FBBC05] px-2 py-0.5 font-mono text-[9.5px] font-extrabold text-[#1B1B1B]">
                  <Check className="h-2.5 w-2.5" /> {w.done}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 flex-1 rounded-full bg-white/25" />
                <span className="h-6 rounded-full bg-white px-3 font-mono text-[9.5px] font-extrabold leading-6 text-[#1B1B1B]">
                  {locale === "si" ? "අනුමතයි" : "Approved"}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* STAGE 03 VISUAL: INTERACTIVE LIFTOFF CONSOLE & ROCKET TRAJECTORY             */
/* ============================================================================ */

function LaunchLiftoffVisual({ inView }: { inView: boolean }) {
  const { locale } = useLocaleCurrency();
  const reduce = useReducedMotion();

  const [armedCount, setArmedCount] = useState(3);
  const [manual, setManual] = useState(false);
  const armed = reduce ? 3 : armedCount;

  useEffect(() => {
    if (!inView || reduce || manual) return;
    let step = 1;
    const id = setInterval(() => {
      step = (step % 4) + 1; // 1 -> 2 -> 3 -> 4(liftoff hold)
      setArmedCount(Math.min(3, step));
    }, 1150);
    return () => clearInterval(id);
  }, [inView, reduce, manual]);

  const systems = [
    { icon: Users, labelEn: "Team", labelSi: "කණ්ඩායම", c: "#8B67CE" },
    { icon: Database, labelEn: "Data", labelSi: "දත්ත", c: "#FC636B" },
    { icon: Headphones, labelEn: "Care", labelSi: "සහාය", c: "#FBBC05" },
  ];

  const launched = armed >= 3;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
      {/* Trajectory Sky Viewport */}
      <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-[#0B0914]">
        {/* Animated SVG Launch Curve */}
        <svg viewBox="0 0 240 110" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="runway-arc" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6A67CE" />
              <stop offset="50%" stopColor="#FC636B" />
              <stop offset="100%" stopColor="#FBBC05" />
            </linearGradient>
          </defs>
          <path
            d="M 24 92 Q 110 88 212 20"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <motion.path
            d="M 24 92 Q 110 88 212 20"
            fill="none"
            stroke="url(#runway-arc)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: armed / 3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        {/* Animated Rocket Badge gliding up the trajectory */}
        <motion.div
          animate={{
            x: armed === 1 ? -54 : armed === 2 ? 0 : 62,
            y: armed === 1 ? 24 : armed === 2 ? 4 : -24,
            rotate: armed === 3 ? 12 : 24,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
          className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FBBC05] to-[#FC636B] text-[#1B1B1B] shadow-[0_0_28px_rgba(251,188,5,0.55)]"
        >
          <Rocket className="h-5 w-5" aria-hidden="true" />
        </motion.div>

        {/* Live Status Beacon */}
        <motion.span
          animate={{ opacity: launched ? 1 : 0.35, scale: launched ? 1 : 0.94 }}
          className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#FBBC05]/18 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#FBBC05]"
        >
          <Sparkles className="h-3 w-3" />
          {launched ? (locale === "si" ? "සජීවීයි · LIVE" : "LIVE · 99.9%") : "ARMING..."}
        </motion.span>
      </div>

      {/* 3 Interactive Pre-Flight System Switches */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {systems.map((sys, i) => {
          const on = i < armed;
          const Icon = sys.icon;
          return (
            <button
              suppressHydrationWarning
              key={sys.labelEn}
              type="button"
              onClick={() => {
                setManual(true);
                setArmedCount(i + 1);
              }}
              className={cn(
                "flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 font-mono text-[10.5px] font-bold transition-all",
                focusRing,
                on
                  ? "border-white/20 bg-white/10 text-white"
                  : "border-white/[0.06] bg-white/[0.02] text-white/40 hover:text-white/75"
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" style={on ? { color: sys.c } : undefined} />
              <span>{locale === "si" ? sys.labelSi : sys.labelEn}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const STAGE_VISUALS = [DiscoverRadarVisual, SprintBuildVisual, LaunchLiftoffVisual];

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

        {/* 3 Visual Animated Runway Cards (Minimum Text, Maximum Visual Clarity) */}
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
                      "flex h-full flex-col justify-between p-5 transition-all duration-300 sm:p-6",
                      isSelected && "ring-2 ring-[#8B67CE]/40"
                    )}
                  >
                    {/* Compact Minimal Header + Short Description */}
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm"
                            style={{
                              backgroundColor: meta.color,
                              color: i === 0 ? "#FFFFFF" : "#1B1B1B",
                            }}
                            aria-hidden="true"
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <h3 className="font-display text-xl font-extrabold tracking-[-0.025em] text-ink">
                            {step.title}
                          </h3>
                        </div>
                        <span className="shrink-0 rounded-full border border-line bg-surface-sunken px-2.5 py-1 font-mono text-[11px] font-bold text-ink-muted">
                          {meta.num} · {step.when}
                        </span>
                      </div>
                      <p className="mt-2.5 text-[13.5px] leading-snug text-ink-muted">{step.summary}</p>
                    </div>

                    {/* Visual Animated Stage */}
                    <div className="mt-4 flex-1">
                      <Visual inView={inView} />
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
