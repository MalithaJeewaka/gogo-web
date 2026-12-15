"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Bot,
  Check,
  CodeXml,
  Earth,
  Globe,
  LayoutDashboard,
  Lock,
  Megaphone,
  MessagesSquare,
  Palette,
  Receipt,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Mascot } from "@/components/ui/mascot";
import { Reveal, SpotlightCard, TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

const ZONES = ["Asia/Colombo", "Australia/Sydney", "Europe/London", "America/New_York"];

const subscribeMinute = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};
const currentMinute = () => Math.floor(Date.now() / 60_000);

/* ============================================================================ */
/* 01. FULL-CARD ORBITING 4-CRAFT CONSTELLATION                                 */
/* ============================================================================ */

const ORBIT_NODES = [
  { icon: Bot, color: "#8B67CE", fg: "#FFFFFF", x: 18, y: 24 },
  { icon: CodeXml, color: "#6A67CE", fg: "#FFFFFF", x: 82, y: 24 },
  { icon: Megaphone, color: "#FC636B", fg: "#1B1B1B", x: 82, y: 76 },
  { icon: Palette, color: "#FBBC05", fg: "#1B1B1B", x: 18, y: 76 },
] as const;

function OneTeamConstellation({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const reduce = useReducedMotion();
  const [playIdx, setPlayIdx] = useState(0);
  const [manual, setManual] = useState(false);
  const active = reduce ? 0 : playIdx;

  useEffect(() => {
    if (!inView || reduce || manual) return;
    const id = setInterval(() => {
      setPlayIdx((i) => (i + 1) % ORBIT_NODES.length);
    }, 1800);
    return () => clearInterval(id);
  }, [inView, reduce, manual]);

  const currentNode = ORBIT_NODES[active];

  return (
    <div className="relative flex h-[250px] w-full items-center justify-center overflow-hidden">
      {/* Large Rotating Dashed Orbit Rings */}
      <motion.span
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-48 w-48 rounded-full border border-dashed border-ink/15 dark:border-white/15"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute h-64 w-64 rounded-full border border-ink/[0.06] dark:border-white/[0.06]"
        aria-hidden="true"
      />

      {/* SVG Convergence Wires + Animated Pulse Beam */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {ORBIT_NODES.map((node, i) => {
          const lit = i === active;
          return (
            <g key={i}>
              <line
                x1={node.x}
                y1={node.y}
                x2="50"
                y2="50"
                stroke={lit ? node.color : "currentColor"}
                className={lit ? undefined : "text-ink/12 dark:text-white/12"}
                strokeWidth={lit ? "1.8" : "0.8"}
                strokeDasharray={lit ? undefined : "2 2"}
                vectorEffect="non-scaling-stroke"
              />
              {lit && !reduce && (
                <motion.circle
                  r="2.6"
                  fill={node.color}
                  initial={{ cx: node.x, cy: node.y, opacity: 1 }}
                  animate={{ cx: 50, cy: 50, opacity: [1, 1, 0] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Center Pulsing GOGO Core */}
      <div className="relative z-10">
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] font-display text-base font-extrabold text-white shadow-[0_0_36px_rgba(139,103,206,0.7)] ring-4 ring-surface-raised">
          GO
          {!reduce && (
            <motion.span
              key={active}
              initial={{ scale: 0.9, opacity: 0.7 }}
              animate={{ scale: 1.7, opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="pointer-events-none absolute inset-0 rounded-full border-2"
              style={{ borderColor: currentNode.color }}
            />
          )}
        </span>
      </div>

      {/* 4 Large Interactive Craft Nodes */}
      {ORBIT_NODES.map((node, i) => {
        const Icon = node.icon;
        const lit = i === active;
        return (
          <button
            suppressHydrationWarning
            key={i}
            type="button"
            aria-label={t.hero.chips[i]}
            onClick={() => {
              setManual(true);
              setPlayIdx(i);
            }}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none"
          >
            <motion.span
              animate={{
                scale: lit ? 1.2 : 0.96,
                boxShadow: lit ? `0 0 28px ${node.color}88` : "0 4px 12px rgba(0,0,0,0.12)",
              }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl ring-4 ring-surface-raised"
              style={{ backgroundColor: node.color, color: node.fg }}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================ */
/* 02. FULL-CARD DIRECT-TO-BUILDERS LIVE SYNC ANIMATION                         */
/* ============================================================================ */

function DirectBuilderVisual({ inView }: { inView: boolean }) {
  const { t, locale } = useLocaleCurrency();
  const d = t.whyUs.direct;
  const reduce = useReducedMotion();

  const [playStage, setPlayStage] = useState(0);
  const stage = reduce ? 2 : playStage;

  useEffect(() => {
    if (!inView || reduce) return;
    let step = 0;
    const id = setInterval(() => {
      step = (step + 1) % 4;
      setPlayStage(Math.min(2, step));
    }, 1150);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <div className="flex h-[250px] w-full flex-col justify-center px-6">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        {/* Left: Client Ping */}
        <div className="space-y-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">{d.you}</span>
          <motion.div
            animate={{
              scale: stage === 0 ? 1.04 : 1,
              borderColor: stage === 0 ? "#8B67CE" : "rgba(139,103,206,0.18)",
            }}
            className="rounded-2xl rounded-tr-xs border bg-surface-sunken/80 p-3 text-xs font-medium leading-snug text-ink dark:bg-white/[0.06]"
          >
            {d.q}
          </motion.div>
          <span className="inline-flex items-center rounded-full bg-[#8B67CE]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-brand-purple-text">
            0 middlemen
          </span>
        </div>

        {/* Center: Direct Glowing Lightning Wire */}
        <div className="relative flex flex-col items-center gap-1.5" aria-hidden="true">
          <div className="relative h-1 w-10 overflow-hidden rounded-full bg-ink/10 dark:bg-white/15">
            {stage >= 1 && !reduce && (
              <motion.span
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.65, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8B67CE] to-[#FBBC05]"
              />
            )}
          </div>
          <Zap className={cn("h-4 w-4 transition-colors", stage >= 1 ? "text-[#FBBC05]" : "text-ink-muted/40")} />
        </div>

        {/* Right: Live Preview Updating in Real Time */}
        <div className="space-y-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-purple-text">
            {d.builder}
          </span>
          <div className="rounded-2xl border border-line bg-surface-sunken/80 p-3 dark:bg-white/[0.05]">
            <div className="mb-2.5 flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#6A67CE]" />
              <span className="h-2 w-2 rounded-full bg-[#FC636B]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
            </div>
            <div className="h-2 w-2/3 rounded-full bg-ink/15 dark:bg-white/15" aria-hidden="true" />
            <motion.div
              animate={{
                scale: stage >= 2 ? 1.12 : 0.88,
                backgroundColor: stage >= 2 ? "#FBBC05" : "#8B67CE",
                color: stage >= 2 ? "#1B1B1B" : "#FFFFFF",
              }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="mt-3 flex h-8 items-center justify-center rounded-full font-mono text-[11px] font-extrabold shadow-md"
            >
              {stage >= 2 ? (locale === "si" ? "යාවත්කාලීනයි ✓" : "Updated ✓") : "Sign Up"}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 03. FULL-CARD GLOBAL SIGNAL ARCS + LIVE CLOCKS                               */
/* ============================================================================ */

function WorldwideArcsVisual({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const w = t.whyUs.worldwide;
  const reduce = useReducedMotion();

  const minute = useSyncExternalStore(subscribeMinute, currentMinute, () => 0);
  const time = (zone: string) =>
    minute
      ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(
          new Date(minute * 60_000)
        )
      : "--:--";

  const arcs = [
    { d: "M 150 96 Q 82 24 24 54", target: { cx: 24, cy: 54 }, color: "#8B67CE", label: "NY" },
    { d: "M 150 96 Q 118 18 86 30", target: { cx: 86, cy: 30 }, color: "#FC636B", label: "LDN" },
    { d: "M 150 96 Q 204 54 252 104", target: { cx: 252, cy: 104 }, color: "#FBBC05", label: "SYD" },
  ];

  return (
    <div className="flex h-[250px] w-full flex-col justify-between px-6 py-2">
      {/* Large Edge-to-Edge Animated Global Signal Arc Map */}
      <div className="relative h-32 w-full overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 280 130" className="relative z-10 h-full w-full">
          {arcs.map((arc, idx) => (
            <g key={arc.label}>
              <path
                d={arc.d}
                fill="none"
                stroke="currentColor"
                className="text-ink/12 dark:text-white/12"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              <motion.path
                d={arc.d}
                fill="none"
                stroke={arc.color}
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: reduce ? 1 : 0, opacity: 0.9 }}
                animate={
                  inView && !reduce
                    ? { pathLength: [0, 1, 1], opacity: [0.35, 1, 0.4] }
                    : { pathLength: 1 }
                }
                transition={{
                  duration: 2.6,
                  delay: idx * 0.45,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <circle cx={arc.target.cx} cy={arc.target.cy} r="4.5" fill={arc.color} />
            </g>
          ))}
          {/* Colombo Origin Hub */}
          <circle cx="150" cy="96" r="6.5" fill="#8B67CE" />
          {!reduce && (
            <motion.circle
              cx="150"
              cy="96"
              r="6.5"
              fill="none"
              stroke="#8B67CE"
              strokeWidth="2"
              animate={{ r: [6.5, 18], opacity: [0.9, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          )}
        </svg>
      </div>

      {/* Crisp Live World Clocks Strip */}
      <ul className="grid grid-cols-2 gap-2">
        {w.places.map((place, i) => (
          <li
            key={place}
            className={cn(
              "flex items-center justify-between rounded-xl px-3 py-2",
              i === 0
                ? "bg-gradient-to-r from-[#8B67CE] to-[#6A67CE] text-white shadow-sm"
                : "bg-surface-sunken/80 text-ink dark:bg-white/[0.06]"
            )}
          >
            <span className={cn("truncate text-[11px] font-semibold", i === 0 ? "text-white/85" : "text-ink-muted")}>
              {place}
            </span>
            <span className="font-mono text-xs font-extrabold tabular-nums" suppressHydrationWarning>
              {time(ZONES[i])}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ============================================================================ */
/* 04. FULL-CARD INTERACTIVE MODULAR STACK ARCHITECTURE                         */
/* ============================================================================ */

const MODULE_META = [
  { icon: Globe, color: "#8B67CE", fg: "#FFFFFF" },
  { icon: Bot, color: "#6A67CE", fg: "#FFFFFF" },
  { icon: LayoutDashboard, color: "#FC636B", fg: "#1B1B1B" },
  { icon: Megaphone, color: "#FBBC05", fg: "#1B1B1B" },
  { icon: Palette, color: "#8B67CE", fg: "#FFFFFF" },
] as const;

const DEMO_PRESETS = [
  [true, true, false, false, false],
  [true, true, true, false, false],
  [true, true, true, true, true],
  [false, true, true, true, false],
];

function ModularStackVisual({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const f = t.whyUs.flexible;
  const reduce = useReducedMotion();

  const [modulesOn, setModulesOn] = useState<boolean[]>([true, true, true, false, false]);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!inView || reduce || manual) return;
    let p = 1;
    const id = setInterval(() => {
      p = (p + 1) % DEMO_PRESETS.length;
      setModulesOn(DEMO_PRESETS[p]);
    }, 2600);
    return () => clearInterval(id);
  }, [inView, reduce, manual]);

  const activeIndices = modulesOn.map((on, i) => (on ? i : -1)).filter((i) => i >= 0);

  return (
    <div className="flex min-h-[220px] w-full flex-col justify-center gap-5 px-6 py-4">
      {/* Clickable Module Switches */}
      <div className="flex flex-wrap gap-2">
        {f.modules.map((mod, i) => {
          const on = modulesOn[i];
          const meta = MODULE_META[i];
          const Icon = meta.icon;
          return (
            <button
              suppressHydrationWarning
              key={mod}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setManual(true);
                setModulesOn((prev) => prev.map((v, j) => (j === i ? !v : v)));
              }}
              className={cn(
                "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-all active:scale-95",
                focusRing,
                on ? "shadow-sm" : "border border-line bg-surface-sunken/70 text-ink-muted hover:text-ink"
              )}
              style={on ? { backgroundColor: meta.color, color: meta.fg } : undefined}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {mod}
            </button>
          );
        })}
      </div>

      {/* Unboxed Snapping Live Architecture Blocks */}
      <div className="flex min-h-[82px] flex-wrap items-center gap-2.5">
        <AnimatePresence mode="popLayout">
          {activeIndices.length > 0 ? (
            activeIndices.map((idx) => {
              const meta = MODULE_META[idx];
              const Icon = meta.icon;
              return (
                <motion.div
                  key={f.modules[idx]}
                  layout
                  initial={reduce ? false : { opacity: 0, scale: 0.72, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.72, y: -10 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface-sunken/80 px-4 py-2.5 shadow-sm dark:bg-white/[0.06]"
                >
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl"
                    style={{ backgroundColor: meta.color, color: meta.fg }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-bold text-ink">{f.modules[idx]}</span>
                </motion.div>
              );
            })
          ) : (
            <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-xs text-ink-muted">
              {f.hint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Wide Morphing Spectrum Capacity Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold">
          <span className="text-ink-muted">{f.yourPlan}</span>
          <span className="text-brand-purple-text" aria-live="polite">
            {f.parts.replace("{n}", String(activeIndices.length))}
          </span>
        </div>
        <div className="flex h-2.5 gap-1.5 overflow-hidden rounded-full bg-surface-sunken p-0.5 dark:bg-white/10" aria-hidden="true">
          {modulesOn.map((on, i) =>
            on ? (
              <motion.span
                key={i}
                layout
                className="h-full flex-1 rounded-full"
                style={{ backgroundColor: MODULE_META[i].color }}
              />
            ) : null
          )}
          {Array.from({ length: Math.max(0, 5 - activeIndices.length) }).map((_, i) => (
            <span key={`e-${i}`} className="h-full flex-1" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 05. FULL-CARD MILESTONE UNLOCK CONVEYOR + MASCOT                             */
/* ============================================================================ */

function MilestoneConveyorVisual({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const c = t.whyUs.clear;
  const r = t.whyUs.reasons;
  const reduce = useReducedMotion();

  const [playGate, setPlayGate] = useState(2);
  const [manual, setManual] = useState(false);
  const gate = reduce ? 2 : playGate;

  useEffect(() => {
    if (!inView || reduce || manual) return;
    const id = setInterval(() => {
      setPlayGate((g) => (g + 1) % 3);
    }, 1700);
    return () => clearInterval(id);
  }, [inView, reduce, manual]);

  const gateColors = ["#6A67CE", "#FC636B", "#FBBC05"];

  return (
    <div className="flex min-h-[220px] w-full flex-col justify-between gap-5 px-6 py-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBBC05]/18 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-yellow-text">
          <ShieldCheck className="h-3.5 w-3.5" />
          0% HIDDEN FEES
        </span>
        <span className="font-mono text-[11px] font-bold text-ink-muted">{gate + 1} / 3 UNLOCKED</span>
      </div>

      {/* Large Unboxed Track + 3 Interactive Unlock Gates */}
      <div className="relative py-2">
        <div className="pointer-events-none absolute left-10 right-10 top-8 h-[3px] rounded-full bg-ink/10 dark:bg-white/10" aria-hidden="true">
          <motion.div
            animate={{ width: `${(gate / 2) * 100}%` }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            className="bg-gogo-spectrum h-full rounded-full"
          />
        </div>

        <ol className="relative z-10 grid grid-cols-3 gap-2">
          {c.milestones.map((ms, idx) => {
            const unlocked = idx <= gate;
            const current = idx === gate;
            const col = gateColors[idx];
            return (
              <li key={ms}>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => {
                    setManual(true);
                    setPlayGate(idx);
                  }}
                  className="flex w-full cursor-pointer flex-col items-center gap-2.5 rounded-xl p-1 text-center focus-visible:outline-none"
                >
                  <motion.span
                    animate={{
                      scale: current ? 1.15 : 1,
                      backgroundColor: unlocked ? col : "rgba(139,103,206,0.14)",
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full shadow-md ring-4 ring-surface-raised"
                    style={{ color: unlocked ? (idx === 0 ? "#FFFFFF" : "#1B1B1B") : undefined }}
                  >
                    {unlocked ? <Check className="h-5 w-5" /> : <Lock className="h-4 w-4 text-ink-muted" />}
                  </motion.span>
                  <span className={cn("text-xs font-bold leading-tight", unlocked ? "text-ink" : "text-ink-muted")}>
                    {ms}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Unboxed Mascot Companion */}
      <div className="flex items-center gap-3 pt-1">
        <Mascot
          size="sm"
          alt={t.mascot.alt}
          tapLabel={t.mascot.tapAria}
          tips={r.map((item) => item.tip)}
          className="shrink-0"
        />
        <div className="min-w-0">
          <p className="font-display text-sm font-extrabold text-ink">{t.whyUs.mascotTitle}</p>
          <p className="text-xs text-ink-muted">{t.whyUs.mascotLine}</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* SECTION                                                                      */
/* ============================================================================ */

export function WhoWeAreSection() {
  const { t } = useLocaleCurrency();
  const copy = t.whyUs;
  const r = copy.reasons;

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.18 });

  return (
    <section
      id={sectionIds.whyUs}
      aria-labelledby="why-title"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <SectionAtmosphere variant="dna" />
      <div ref={sectionRef} className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="STUDIO DNA"
            headingId="why-title"
            title={copy.title}
            description={copy.subtitle}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Tile 01: One Team (4 cols) */}
          <Reveal className="lg:col-span-4">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className="h-full">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between px-6 pt-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-purple-text">
                    01 · {r[0].tab}
                  </span>
                  <TriDots size="xs" />
                </div>
                <OneTeamConstellation inView={inView} />
                <div className="px-6 pb-6 pt-2">
                  <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink">
                    {r[0].title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-ink-muted">{r[0].forYou}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Tile 02: Direct to Builders (4 cols) */}
          <Reveal delay={0.05} className="lg:col-span-4">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className="h-full">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between px-6 pt-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-indigo-text">
                    02 · {r[1].tab}
                  </span>
                  <MessagesSquare className="h-4 w-4 text-[#6A67CE]" aria-hidden="true" />
                </div>
                <DirectBuilderVisual inView={inView} />
                <div className="px-6 pb-6 pt-2">
                  <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink">
                    {r[1].title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-ink-muted">{r[1].forYou}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Tile 03: Worldwide (4 cols) */}
          <Reveal delay={0.1} className="lg:col-span-4">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className="h-full">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between px-6 pt-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-yellow-text">
                    03 · {r[4].tab}
                  </span>
                  <Earth className="h-4 w-4 text-[#FBBC05]" aria-hidden="true" />
                </div>
                <WorldwideArcsVisual inView={inView} />
                <div className="px-6 pb-6 pt-2">
                  <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink">
                    {r[4].title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-ink-muted">{r[4].forYou}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Tile 04: Flexible Scope (7 cols) */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className="h-full">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between px-6 pt-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-pink-text">
                    04 · {r[2].tab}
                  </span>
                  <SlidersHorizontal className="h-4 w-4 text-[#FC636B]" aria-hidden="true" />
                </div>
                <ModularStackVisual inView={inView} />
                <div className="px-6 pb-6 pt-2">
                  <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-2xl">
                    {r[2].title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-ink-muted">{r[2].forYou}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Tile 05: Clear Pricing (5 cols) */}
          <Reveal delay={0.16} className="lg:col-span-5">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className="h-full">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between px-6 pt-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-yellow-text">
                    05 · {r[3].tab}
                  </span>
                  <Receipt className="h-4 w-4 text-[#FBBC05]" aria-hidden="true" />
                </div>
                <MilestoneConveyorVisual inView={inView} />
                <div className="px-6 pb-6 pt-2">
                  <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-2xl">
                    {r[3].title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-ink-muted">{r[3].forYou}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
