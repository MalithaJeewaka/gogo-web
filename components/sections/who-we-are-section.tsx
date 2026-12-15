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
  Sparkles,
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
/* 01. ORBITING 4-CRAFT CONSTELLATION CONVERGING INTO GOGO CORE                 */
/* ============================================================================ */

const ORBIT_NODES = [
  { icon: Bot, color: "#8B67CE", fg: "#FFFFFF", x: 18, y: 22, angle: 0 },
  { icon: CodeXml, color: "#6A67CE", fg: "#FFFFFF", x: 82, y: 22, angle: 90 },
  { icon: Megaphone, color: "#FC636B", fg: "#1B1B1B", x: 82, y: 78, angle: 180 },
  { icon: Palette, color: "#FBBC05", fg: "#1B1B1B", x: 18, y: 78, angle: 270 },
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
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-3.5 text-white">
      <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#0B0914]">
        {/* Dashed orbital rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <motion.span
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="h-32 w-32 rounded-full border border-dashed border-white/15"
          />
        </div>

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
                  stroke={lit ? node.color : "rgba(255,255,255,0.12)"}
                  strokeWidth={lit ? "1.4" : "0.7"}
                  strokeDasharray={lit ? undefined : "2 2"}
                  vectorEffect="non-scaling-stroke"
                />
                {lit && !reduce && (
                  <motion.circle
                    r="2.4"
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
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] font-display text-sm font-extrabold text-white shadow-[0_0_28px_rgba(139,103,206,0.75)] ring-2 ring-white/20">
            GO
            {!reduce && (
              <motion.span
                key={active}
                initial={{ scale: 0.9, opacity: 0.7 }}
                animate={{ scale: 1.65, opacity: 0 }}
                transition={{ duration: 0.9 }}
                className="pointer-events-none absolute inset-0 rounded-full border-2"
                style={{ borderColor: currentNode.color }}
              />
            )}
          </span>
        </div>

        {/* 4 Interactive Craft Nodes */}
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
                  scale: lit ? 1.18 : 0.95,
                  boxShadow: lit ? `0 0 22px ${node.color}88` : "0 0 0 rgba(0,0,0,0)",
                }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="flex h-10 w-10 items-center justify-center rounded-2xl ring-2 ring-[#0B0914]"
                style={{ backgroundColor: node.color, color: node.fg }}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </button>
          );
        })}
      </div>

      {/* Live Synced Craft Label */}
      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-white">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: currentNode.color }} />
          {t.hero.chips[active]}
        </span>
        <span className="font-mono text-[10px] font-bold text-[#CBB6F8]">1 ROOF</span>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 02. DIRECT-TO-BUILDERS LIVE REQUEST -> INSTANT UI UPDATE ANIMATION           */
/* ============================================================================ */

function DirectBuilderVisual({ inView }: { inView: boolean }) {
  const { t, locale } = useLocaleCurrency();
  const d = t.whyUs.direct;
  const reduce = useReducedMotion();

  const [playStage, setPlayStage] = useState(0); // 0=ping, 1=beam, 2=shipped
  const stage = reduce ? 2 : playStage;

  useEffect(() => {
    if (!inView || reduce) return;
    let step = 0;
    const id = setInterval(() => {
      step = (step + 1) % 4; // 0->1->2->3(hold)
      setPlayStage(Math.min(2, step));
    }, 1150);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-3.5 text-white">
      <div className="grid min-h-44 grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl bg-[#0B0914] p-3">
        {/* Left: Client Ping */}
        <div className="space-y-2">
          <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-white/45">{d.you}</span>
          <motion.div
            animate={{ scale: stage === 0 ? 1.04 : 1, borderColor: stage === 0 ? "#8B67CE" : "rgba(255,255,255,0.12)" }}
            className="rounded-xl rounded-tr-xs border bg-white/[0.07] p-2.5 text-[11px] leading-snug text-white/90"
          >
            {d.q}
          </motion.div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[9px] text-white/55">
            0 middlemen
          </span>
        </div>

        {/* Center: Direct Glowing Wire */}
        <div className="relative flex flex-col items-center gap-1" aria-hidden="true">
          <div className="relative h-0.5 w-8 overflow-hidden rounded-full bg-white/15">
            {stage >= 1 && !reduce && (
              <motion.span
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#6A67CE] to-[#FBBC05]"
              />
            )}
          </div>
          <Zap className={cn("h-3.5 w-3.5 transition-colors", stage >= 1 ? "text-[#FBBC05]" : "text-white/25")} />
        </div>

        {/* Right: Live Preview Updating in Real Time */}
        <div className="space-y-2">
          <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#B8B6F8]">{d.builder}</span>
          <div className="rounded-xl border border-white/10 bg-[#171326] p-2.5">
            <div className="mb-2 flex gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6A67CE]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FC636B]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FBBC05]" />
            </div>
            <div className="h-2 w-2/3 rounded-full bg-white/15" aria-hidden="true" />
            {/* CTA Button physically grows & illuminates when builder ships! */}
            <motion.div
              animate={{
                scale: stage >= 2 ? 1.12 : 0.86,
                backgroundColor: stage >= 2 ? "#FBBC05" : "#6A67CE",
                color: stage >= 2 ? "#1B1B1B" : "#FFFFFF",
              }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="mt-2.5 flex h-7 items-center justify-center gap-1 rounded-full font-mono text-[10px] font-extrabold shadow-md"
            >
              {stage >= 2 ? (
                <>
                  {locale === "si" ? "යාවත්කාලීනයි" : "Updated"}
                  <Check className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                </>
              ) : (
                "Sign Up"
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Live latency strip */}
      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#B8B6F8]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6A67CE]" />
          {stage >= 2 ? (locale === "si" ? "පෙරදසුන සූදානම්" : "Live preview pushed") : "Syncing direct..."}
        </span>
        <span className="font-mono text-[10px] font-bold text-[#FBBC05]">DIRECT</span>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 03. WORLDWIDE ORBITAL SIGNAL ARCS + LIVE TICKING CLOCKS                      */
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

  // Stylized coordinates: Colombo hub -> NY (left), London (top-left), Sydney (right)
  const arcs = [
    { d: "M 132 58 Q 74 16 28 34", target: { cx: 28, cy: 34 }, color: "#8B67CE", label: "NY" },
    { d: "M 132 58 Q 108 14 82 22", target: { cx: 82, cy: 22 }, color: "#FC636B", label: "LDN" },
    { d: "M 132 58 Q 178 36 212 68", target: { cx: 212, cy: 68 }, color: "#FBBC05", label: "SYD" },
  ];

  return (
    <div className="flex flex-1 flex-col gap-3">
      {/* Animated Global Signal Arc Map (grows to fill a taller row) */}
      <div className="relative min-h-24 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0B0914]" aria-hidden="true">
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
        <svg viewBox="0 0 240 88" className="relative z-10 h-full w-full">
          {arcs.map((arc, idx) => (
            <g key={arc.label}>
              <path d={arc.d} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" strokeDasharray="3 3" />
              <motion.path
                d={arc.d}
                fill="none"
                stroke={arc.color}
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: reduce ? 1 : 0, opacity: 0.9 }}
                animate={
                  inView && !reduce
                    ? { pathLength: [0, 1, 1], opacity: [0.3, 1, 0.35] }
                    : { pathLength: 1 }
                }
                transition={{
                  duration: 2.6,
                  delay: idx * 0.45,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <circle cx={arc.target.cx} cy={arc.target.cy} r="3.5" fill={arc.color} />
            </g>
          ))}
          {/* Colombo Origin Hub */}
          <circle cx="132" cy="58" r="5" fill="#8B67CE" />
          {!reduce && (
            <motion.circle
              cx="132"
              cy="58"
              r="5"
              fill="none"
              stroke="#CBB6F8"
              strokeWidth="1.5"
              animate={{ r: [5, 14], opacity: [0.9, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          )}
        </svg>
        <span className="absolute bottom-1.5 left-2.5 font-mono text-[9.5px] font-bold text-[#CBB6F8]">
          CMB → GLOBAL
        </span>
      </div>

      {/* Live 2x2 World Clocks */}
      <ul className="grid grid-cols-2 gap-2">
        {w.places.map((place, i) => (
          <li
            key={place}
            className={cn(
              "rounded-xl px-3 py-2",
              i === 0
                ? "bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] text-white"
                : "border border-white/10 bg-white/[0.05] text-white"
            )}
          >
            <span className="block truncate text-[10.5px] font-medium text-white/75">{place}</span>
            <span className="block font-mono text-base font-extrabold tabular-nums" suppressHydrationWarning>
              {time(ZONES[i])}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ============================================================================ */
/* 04. FLEXIBLE MODULAR SCOPE: INTERACTIVE ANIMATED STACK ARCHITECTURE DOCK     */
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

  // Gently showcase snapping modules in/out until the user clicks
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
    // flex-1 chain: when the row is taller than this tile, the dock grows instead of
    // leaving a hole between the heading and the module switches.
    <div className="flex flex-1 flex-col gap-4">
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
                "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full px-3 text-xs font-bold transition-all active:scale-95",
                focusRing,
                on ? "shadow-sm" : "border border-line bg-surface-raised text-ink-muted hover:text-ink"
              )}
              style={on ? { backgroundColor: meta.color, color: meta.fg } : undefined}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {mod}
            </button>
          );
        })}
      </div>

      {/* Animated Obsidian Live Architecture Dock */}
      <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
        <div className="mb-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-white/65">
            <Sparkles className="h-3.5 w-3.5 text-[#FC636B]" />
            {f.yourPlan}
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#FBBC05]" aria-live="polite">
            {f.parts.replace("{n}", String(activeIndices.length))}
          </span>
        </div>

        {/* Snapping Animated Architecture Blocks */}
        <div className="flex min-h-[76px] flex-1 flex-wrap content-center items-center gap-2 rounded-xl bg-[#0B0914] p-3">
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
                    className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 shadow-md"
                  >
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-lg"
                      style={{ backgroundColor: meta.color, color: meta.fg }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-bold text-white">{f.modules[idx]}</span>
                  </motion.div>
                );
              })
            ) : (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-mono text-xs text-white/45"
              >
                {f.hint}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Morphing Spectrum Capacity Bar */}
        <div className="mt-3 flex h-2 gap-1 overflow-hidden rounded-full bg-white/10 p-0.5" aria-hidden="true">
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
/* 05. MILESTONE UNLOCK CONVEYOR + REACTIVE MASCOT                              */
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
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
        <div className="mb-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#FBBC05]">
            <ShieldCheck className="h-3.5 w-3.5" />
            0% HIDDEN FEES
          </span>
          <span className="font-mono text-[10px] font-bold text-white/55">
            {gate + 1} / 3 UNLOCKED
          </span>
        </div>

        {/* Animated Track + 3 Interactive Unlock Gates */}
        <div className="relative pt-1">
          <div className="pointer-events-none absolute left-8 right-8 top-6 h-[2px] bg-white/10" aria-hidden="true">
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
                    className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl p-1.5 text-center transition-colors hover:bg-white/[0.04] focus-visible:outline-none"
                  >
                    <motion.span
                      animate={{
                        scale: current ? 1.12 : 1,
                        backgroundColor: unlocked ? col : "rgba(255,255,255,0.08)",
                      }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className="flex h-9 w-9 items-center justify-center rounded-full shadow-md ring-2 ring-[#120F1E]"
                      style={{ color: unlocked ? (idx === 0 ? "#FFFFFF" : "#1B1B1B") : "rgba(255,255,255,0.45)" }}
                    >
                      {unlocked ? <Check className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
                    </motion.span>
                    <span className={cn("text-[11px] font-bold leading-tight", unlocked ? "text-white" : "text-white/45")}>
                      {ms}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Mascot Companion Strip */}
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface-sunken/60 px-4 py-3 dark:bg-white/[0.03]">
        <Mascot
          size="sm"
          alt={t.mascot.alt}
          tapLabel={t.mascot.tapAria}
          tips={r.map((item) => item.tip)}
          className="shrink-0"
        />
        <div className="min-w-0">
          <p className="font-display text-sm font-extrabold text-ink">{t.whyUs.mascotTitle}</p>
          <p className="mt-0.5 text-xs text-ink-muted">{t.whyUs.mascotLine}</p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* TILE HEADER: one shared rhythm for every bento card                          */
/*   eyebrow (Caption 3) -12px- heading (Heading 6 / 5) -8px- body (Body 6)     */
/*   card padding 24px, 24px between the text block and the visual              */
/* ============================================================================ */

// Shell gets padding; the inner wrapper gets layout (see SpotlightCard contentClassName).
const tileShell = "h-full p-6";
const tileBody = "flex flex-col justify-between gap-6";

function TileHeader({
  num,
  tab,
  title,
  body,
  icon,
  eyebrowClass,
  dark = false,
  large = false,
}: {
  num: string;
  tab: string;
  title: string;
  body: string;
  icon: React.ReactNode;
  eyebrowClass: string;
  dark?: boolean;
  large?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span className={cn("min-w-0 font-mono text-xs font-semibold uppercase tracking-[0.12em]", eyebrowClass)}>
          {num} · {tab}
        </span>
        <span className="flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      </div>
      <h3
        className={cn(
          "font-display mt-3 text-xl font-bold tracking-[-0.01em] text-balance",
          large && "sm:text-2xl",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h3>
      <p className={cn("mt-2 text-sm text-pretty", dark ? "text-white/65" : "text-ink-muted")}>{body}</p>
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Tile 01: One Team, Four Crafts (4 cols) */}
          <Reveal className="lg:col-span-4">
            <SpotlightCard accent="rgba(139, 103, 206, 0.24)" className={tileShell} contentClassName={tileBody}>
              <TileHeader
                num="01"
                tab={r[0].tab}
                title={r[0].title}
                body={r[0].forYou}
                eyebrowClass="text-brand-purple-text"
                icon={<TriDots size="xs" />}
              />
              <OneTeamConstellation inView={inView} />
            </SpotlightCard>
          </Reveal>

          {/* Tile 02: Direct to Builders (4 cols) */}
          <Reveal delay={0.05} className="lg:col-span-4">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className={tileShell} contentClassName={tileBody}>
              <TileHeader
                num="02"
                tab={r[1].tab}
                title={r[1].title}
                body={r[1].forYou}
                eyebrowClass="text-brand-indigo-text"
                icon={<MessagesSquare className="h-5 w-5 text-[#6A67CE]" />}
              />
              <DirectBuilderVisual inView={inView} />
            </SpotlightCard>
          </Reveal>

          {/* Tile 03: Colombo -> Worldwide Live Arcs & Clocks (4 cols) */}
          <Reveal delay={0.1} className="lg:col-span-4">
            <SpotlightCard dark className={tileShell} contentClassName={tileBody}>
              <TileHeader
                dark
                num="03"
                tab={r[4].tab}
                title={r[4].title}
                body={r[4].forYou}
                eyebrowClass="text-[#CBB6F8]"
                icon={<Earth className="h-5 w-5 text-[#FBBC05]" />}
              />
              <WorldwideArcsVisual inView={inView} />
            </SpotlightCard>
          </Reveal>

          {/* Tile 04: Interactive Modular Scope Dock (7 cols) */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className={tileShell} contentClassName={tileBody}>
              <TileHeader
                large
                num="04"
                tab={r[2].tab}
                title={r[2].title}
                body={r[2].forYou}
                eyebrowClass="text-brand-pink-text"
                icon={<SlidersHorizontal className="h-5 w-5 text-[#FC636B]" />}
              />
              <ModularStackVisual inView={inView} />
            </SpotlightCard>
          </Reveal>

          {/* Tile 05: Milestone Unlock Conveyor + Mascot (5 cols) */}
          <Reveal delay={0.16} className="lg:col-span-5">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className={tileShell} contentClassName={tileBody}>
              <TileHeader
                large
                num="05"
                tab={r[3].tab}
                title={r[3].title}
                body={r[3].forYou}
                eyebrowClass="text-brand-yellow-text"
                icon={<Receipt className="h-5 w-5 text-[#FBBC05]" />}
              />
              <MilestoneConveyorVisual inView={inView} />
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
