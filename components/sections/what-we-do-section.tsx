"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Bot,
  CodeXml,
  Heart,
  Megaphone,
  Palette,
  UserCheck,
  Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { POST_STYLE, SAMPLE_WEEK } from "@/components/ui/post-type";
import { Reveal, SpotlightCard } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import LightRays from "@/components/ui/LightRays";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import type { ServiceKey } from "@/lib/i18n";
import { serviceTone, tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

/* ============================================================================ */
/* 01. AI & AUTOMATION: ONE CLEAN AUTO-CYCLING NEURAL AGENT ANIMATION           */
/* ============================================================================ */

function AiAgentAnimation({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const c = t.whatWeFix.ai.chat;
  const reduce = useReducedMotion();

  const [activeQ, setActiveQ] = useState(0);
  const [typing, setTyping] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => {
      setActiveQ((prev) => {
        const next = (prev + 1) % c.samples.length;
        setTyping(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setTyping(false), 620);
        return next;
      });
    }, 3800);
    return () => clearInterval(id);
  }, [inView, reduce, c.samples.length]);

  const sample = c.samples[activeQ];

  return (
    <div className="relative flex h-full flex-col justify-between pt-2">
      {/* Minimal Live Status Strip */}
      <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#8B67CE] text-[10px] font-extrabold text-white">
            GO
            {!reduce && (
              <motion.span
                animate={{ scale: [1, 1.55, 1], opacity: [0.55, 0, 0.55] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full border border-[#8B67CE]"
              />
            )}
          </span>
          <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
            {[0.4, 0.9, 0.6, 1, 0.5].map((h, i) => (
              <motion.span
                key={i}
                animate={
                  reduce
                    ? undefined
                    : {
                        scaleY: typing ? [0.35, 1, 0.4] : [0.3, h, 0.3],
                      }
                }
                transition={{
                  duration: typing ? 0.45 : 1.3,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut",
                }}
                style={{ originY: 1 }}
                className="h-full w-1 rounded-full bg-gradient-to-t from-[#6A67CE] to-[#8B67CE]"
              />
            ))}
          </div>
          <span className="font-mono text-[11px] font-semibold text-ink-muted">
            {typing ? c.typing : "AI AGENT · ONLINE"}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-[#FBBC05]/18 px-2.5 py-0.5 font-mono text-[11px] font-bold text-brand-yellow-text">
          <Zap className="h-3 w-3" /> 0.4s
        </span>
      </div>

      {/* Live Auto-Streaming Conversation */}
      <div aria-live="polite" className="min-h-[140px] space-y-3">
        <motion.div
          key={`q-${activeQ}`}
          initial={reduce ? false : { opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="flex justify-end"
        >
          <p
            lang={sample.lang}
            className="max-w-[84%] rounded-2xl rounded-tr-xs bg-surface-sunken px-4 py-2.5 text-[13.5px] font-medium text-ink dark:bg-white/10"
          >
            {sample.q}
          </p>
        </motion.div>

        <AnimatePresence mode="wait" initial={false}>
          {typing ? (
            <motion.div
              key="dots"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-xs bg-[#8B67CE]/18 px-4 py-3"
            >
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.12 }}
                  className="h-1.5 w-1.5 rounded-full bg-[#8B67CE]"
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`a-${activeQ}`}
              initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2.5"
            >
              <p
                lang={sample.lang}
                className="max-w-[88%] rounded-2xl rounded-tl-xs bg-gradient-to-r from-[#8B67CE] to-[#6A67CE] px-4 py-2.5 text-[13.5px] font-medium text-white shadow-[0_8px_24px_rgba(139,103,206,0.32)]"
              >
                {sample.a}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-sunken px-3 py-1 font-mono text-[11px] font-medium text-ink-muted dark:bg-white/[0.06]">
                <UserCheck className="h-3.5 w-3.5 text-[#8B67CE]" />
                {c.checkedByPerson}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 02. SOFTWARE & WEB: ONE CLEAN LIVE TELEMETRY BAR CHART ANIMATION             */
/* ============================================================================ */

const BARS = [44, 62, 52, 78, 68, 94, 82];
const ORDERS = [11, 14, 12, 19, 16, 24, 21];

function SoftwareDashboardAnimation({ inView }: { inView: boolean }) {
  const { t, formatAmount } = useLocaleCurrency();
  const s = t.whatWeFix.software;
  const reduce = useReducedMotion();

  const [selectedDay, setSelectedDay] = useState(5);
  const [manualDay, setManualDay] = useState(false);

  useEffect(() => {
    if (!inView || reduce || manualDay) return;
    const id = setInterval(() => {
      setSelectedDay((d) => (d + 1) % BARS.length);
    }, 2000);
    return () => clearInterval(id);
  }, [inView, reduce, manualDay]);

  return (
    <div className="relative flex h-full flex-col justify-between pt-2">
      <div className="flex items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            {s.dashboard.sales}
          </span>
          <motion.p
            key={selectedDay}
            initial={reduce ? false : { opacity: 0.5, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-2xl font-extrabold tabular-nums text-ink"
          >
            {formatAmount(Math.round(180000 * (BARS[selectedDay] / 50)))}
          </motion.p>
        </div>
        <div className="rounded-xl bg-[#8B67CE]/12 px-3 py-1.5 text-right ring-1 ring-[#8B67CE]/25 dark:bg-[#8B67CE]/20">
          <p className="font-mono text-[10px] font-bold uppercase text-brand-purple-text">
            {s.dashboard.orders}
          </p>
          <motion.p
            key={`ord-${selectedDay}`}
            initial={reduce ? false : { scale: 0.85 }}
            animate={{ scale: 1 }}
            className="font-display text-lg font-extrabold tabular-nums text-ink"
          >
            {ORDERS[selectedDay]}
          </motion.p>
        </div>
      </div>

      {/* Live Stepping 7-Day Bars */}
      <div className="mt-5 flex h-32 items-end gap-2">
        {BARS.map((h, i) => {
          const active = selectedDay === i;
          return (
            <button
              suppressHydrationWarning
              key={i}
              type="button"
              onClick={() => {
                setManualDay(true);
                setSelectedDay(i);
              }}
              aria-label={`${s.dashboard.days[i]}: ${ORDERS[i]} ${s.dashboard.orders}`}
              className="group/bar flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1.5 focus-visible:outline-none"
            >
              <motion.span
                animate={{
                  height: `${h}%`,
                  scaleY: active ? 1.04 : 1,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                style={{ originY: 1 }}
                className={cn(
                  "relative w-full rounded-t-lg transition-colors",
                  active
                    ? "bg-gradient-to-t from-[#6A67CE] via-[#8B67CE] to-[#CBB6F8] shadow-[0_0_20px_rgba(139,103,206,0.48)]"
                    : "bg-ink/10 group-hover/bar:bg-[#8B67CE]/40 dark:bg-white/12"
                )}
              />
              <span
                className={cn(
                  "font-mono text-[11px]",
                  active ? "font-bold text-brand-purple-text" : "text-ink-muted"
                )}
              >
                {s.dashboard.days[i]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 03. GROWTH & SOCIAL: ONE CLEAN AUTO-CYCLING LIVE FORMAT STAGE                */
/* ============================================================================ */

function SocialEngineAnimation({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const m = t.whatWeFix.marketing;
  const reduce = useReducedMotion();

  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => {
      setStepIdx((i) => (i + 1) % SAMPLE_WEEK.length);
    }, 3000);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const picked = SAMPLE_WEEK[stepIdx];
  const PickedIcon = POST_STYLE[picked.type].icon;

  return (
    <div className="relative flex h-full flex-col justify-between pt-2">
      <div className="min-h-[132px] py-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={picked.type}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="flex items-center justify-between gap-4"
          >
            {/* Animated Creative Preview Tile */}
            <div className="relative flex h-28 w-28 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FC636B] via-[#8B67CE] to-[#FBBC05] p-2 shadow-lg">
              {picked.type === "story" && (
                <div className="absolute inset-x-2.5 top-2.5 flex gap-1" aria-hidden="true">
                  {[0, 1, 2].map((seg) => (
                    <span key={seg} className="h-1 flex-1 overflow-hidden rounded-full bg-black/30">
                      {seg === 0 && (
                        <motion.span
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 2.6, ease: "linear" }}
                          className="block h-full bg-white"
                        />
                      )}
                    </span>
                  ))}
                </div>
              )}

              {picked.type === "reel" && !reduce ? (
                <div className="flex h-11 items-end gap-1" aria-hidden="true">
                  {[0.5, 1, 0.7, 0.9, 0.4].map((h, idx) => (
                    <motion.span
                      key={idx}
                      animate={{ scaleY: [0.3, h, 0.35] }}
                      transition={{ duration: 0.7, repeat: Infinity, delay: idx * 0.1 }}
                      style={{ originY: 1 }}
                      className="h-full w-1.5 rounded-full bg-white"
                    />
                  ))}
                </div>
              ) : (
                <PickedIcon className="h-9 w-9 text-white drop-shadow-md" aria-hidden="true" />
              )}

              {!reduce && (
                <motion.span
                  animate={{ y: [8, -28], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute bottom-2 right-2"
                  aria-hidden="true"
                >
                  <Heart className="h-3.5 w-3.5 fill-white text-white" />
                </motion.span>
              )}
            </div>

            {/* Live Format Info + Animated Timeline Bar */}
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-pink-text">
                  {m.days[picked.day]} · {m.postTypes[picked.type]}
                </span>
                <span className="rounded-full bg-[#FBBC05]/18 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-brand-yellow-text">
                  +3.4× reach
                </span>
              </div>
              <p className="text-base font-bold leading-snug text-ink">{m.postTitles[picked.type]}</p>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-sunken dark:bg-white/10" aria-hidden="true">
                <motion.div
                  key={`bar-${picked.type}`}
                  initial={{ width: reduce ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.8, ease: "linear" }}
                  className="bg-gogo-spectrum h-full rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal passive progress indicators (no tab clutter) */}
      <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
        {SAMPLE_WEEK.map((item, idx) => (
          <span
            key={item.type}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              idx === stepIdx ? "w-7 bg-[#8B67CE]" : "w-2 bg-ink/15 dark:bg-white/15"
            )}
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 04. BRAND IDENTITY: ONE CLEAN AUTO-MORPHING 3-SURFACE BRAND KIT ANIMATION    */
/* ============================================================================ */

const BRAND_THEMES = [
  {
    a: "#8B67CE",
    b: "#FBBC05",
    c: "#6A67CE",
    d: "#FC636B",
    ink: "#FFFFFF",
    radius: "20px",
    font: "font-display tracking-tight",
  },
  {
    a: "#FC636B",
    b: "#6A67CE",
    c: "#FBBC05",
    d: "#8B67CE",
    ink: "#1B1B1B",
    radius: "999px",
    font: "font-display italic",
  },
  {
    a: "#1B1B1B",
    b: "#8B67CE",
    c: "#FBBC05",
    d: "#FC636B",
    ink: "#FFFFFF",
    radius: "10px",
    font: "font-mono tracking-[0.2em] uppercase",
  },
];

function BrandSystemAnimation({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const b = t.whatWeFix.brand;
  const reduce = useReducedMotion();

  const [style, setStyle] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => {
      setStyle((s) => (s + 1) % BRAND_THEMES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const p = BRAND_THEMES[style];

  return (
    <div
      onClick={() => setStyle((s) => (s + 1) % BRAND_THEMES.length)}
      className="relative flex h-full cursor-pointer flex-col justify-between pt-2"
    >
      <div className="grid grid-cols-3 gap-3.5" aria-hidden="true">
        {/* 1. Kinetic Signboard with Sheen */}
        <div className="space-y-2 text-center">
          <motion.div
            animate={{ backgroundColor: p.a, color: p.ink }}
            transition={{ duration: 0.45 }}
            className="relative flex h-28 items-center justify-center overflow-hidden rounded-2xl p-2 shadow-md"
          >
            <motion.span
              key={`b1-${style}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn("text-base font-extrabold", p.font)}
            >
              {b.name}
            </motion.span>
            {!reduce && (
              <motion.span
                animate={{ x: ["-130%", "200%"] }}
                transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.4 }}
                className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            )}
          </motion.div>
          <span className="block font-mono text-[11px] font-medium text-ink-muted">{b.items[0]}</span>
        </div>

        {/* 2. Orbiting Social Motion Card */}
        <div className="space-y-2 text-center">
          <motion.div
            animate={{ backgroundColor: p.b }}
            transition={{ duration: 0.45 }}
            className="relative mx-auto flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl p-2 shadow-md"
          >
            {!reduce && (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute h-18 w-18 rounded-full border border-dashed border-black/25"
              />
            )}
            <motion.span
              animate={{ borderRadius: p.radius, backgroundColor: p.a, color: p.ink }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={cn(
                "relative z-10 flex h-13 w-13 items-center justify-center text-xs font-extrabold shadow-md",
                p.font
              )}
            >
              {b.name.slice(0, 2)}
            </motion.span>
          </motion.div>
          <span className="block font-mono text-[11px] font-medium text-ink-muted">{b.items[1]}</span>
        </div>

        {/* 3. Floating 3D-feel Packaging Mockup */}
        <div className="space-y-2 text-center">
          <div className="flex h-28 items-center justify-center rounded-2xl bg-surface-sunken/80 p-2 dark:bg-white/[0.05]">
            <motion.div
              animate={
                reduce
                  ? { backgroundColor: p.a, color: p.ink }
                  : { backgroundColor: p.a, color: p.ink, y: [0, -5, 0], rotate: [-2, 2, -2] }
              }
              transition={{
                backgroundColor: { duration: 0.45 },
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              }}
              className="flex h-22 w-15 flex-col items-center justify-between rounded-t-2xl rounded-b-lg p-2 shadow-lg ring-1 ring-black/10 dark:ring-white/15"
            >
              <span className="h-1.5 w-6 rounded-full bg-white/35" />
              <span className={cn("text-[10px] font-extrabold", p.font)}>{b.name}</span>
              <span className="h-2 w-full rounded-sm" style={{ backgroundColor: p.b }} />
            </motion.div>
          </div>
          <span className="block font-mono text-[11px] font-medium text-ink-muted">{b.items[2]}</span>
        </div>
      </div>

      {/* Morphing Spectrum Swatch Bar */}
      <div className="mt-4 flex h-2.5 gap-1.5 overflow-hidden rounded-full bg-surface-sunken p-0.5 dark:bg-white/10" aria-hidden="true">
        {[p.a, p.b, p.c, p.d].map((hex, idx) => (
          <motion.span
            key={idx}
            animate={{ backgroundColor: hex, flexGrow: idx === style % 4 ? 2.4 : 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="h-full rounded-full"
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================ */
/* ASYMMETRIC ARCHITECTURAL BENTO GRID                                          */
/* ============================================================================ */

const BENTO_LAYOUT: {
  key: ServiceKey;
  span: string;
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  Animation: React.ComponentType<{ inView: boolean }>;
}[] = [
  { key: "ai", span: "lg:col-span-7", num: "01", icon: Bot, Animation: AiAgentAnimation },
  { key: "software", span: "lg:col-span-5", num: "02", icon: CodeXml, Animation: SoftwareDashboardAnimation },
  { key: "marketing", span: "lg:col-span-5", num: "03", icon: Megaphone, Animation: SocialEngineAnimation },
  { key: "branding", span: "lg:col-span-7", num: "04", icon: Palette, Animation: BrandSystemAnimation },
];

function BentoCard({
  serviceKey,
  num,
  icon: Icon,
  Animation,
}: {
  serviceKey: ServiceKey;
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  Animation: React.ComponentType<{ inView: boolean }>;
}) {
  const { t } = useLocaleCurrency();
  const card = t.whatWeFix.cards[serviceKey];
  const tone = tones[serviceTone[serviceKey]];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });

  return (
    <div ref={ref} className="h-full">
      <SpotlightCard id={`service-${serviceKey}`} accent={tone.glow} className="flex h-full flex-col p-6 sm:p-7">
        {/* Title + Very Short Description */}
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm", tone.tile)}
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-xl">
                {card.title}
              </h3>
            </div>
            <span className="font-mono text-xs font-bold text-ink-muted/60">{num}</span>
          </div>
          <p className="mt-2 text-[13.5px] leading-snug text-ink-muted">{card.change}</p>
        </div>

        {/* Single Focused Animation (no tabs, no inner borders) */}
        <div className="mt-5 flex-1">
          <Animation inView={inView} />
        </div>
      </SpotlightCard>
    </div>
  );
}

export function WhatWeDoSection() {
  const { t } = useLocaleCurrency();
  const copy = t.whatWeFix;

  return (
    <section
      id={sectionIds.whatWeFix}
      aria-labelledby="fix-title"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <SectionAtmosphere variant="lab" />
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-75 dark:opacity-90" aria-hidden="true">
        <LightRays preset="sunbeam" raysOrigin="top-right" raysColor="#8B67CE" glow={0.3} />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="INTERACTIVE STUDIO LAB"
              headingId="fix-title"
              title={copy.title}
              description={copy.subtitle}
            />
            <FreeCheckButton variant="secondary" className="self-start sm:self-end" />
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {BENTO_LAYOUT.map(({ key, span, num, icon, Animation }, idx) => (
            <Reveal key={key} delay={idx * 0.06} className={span}>
              <BentoCard serviceKey={key} num={num} icon={icon} Animation={Animation} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
