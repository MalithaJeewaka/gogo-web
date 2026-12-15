"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Bot,
  Check,
  CheckCircle2,
  CodeXml,
  FileText,
  Globe,
  Heart,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  Palette,
  Play,
  RotateCcw,
  ShoppingCart,
  Sparkles,
  UserCheck,
  Workflow,
  Zap,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { POST_STYLE, SAMPLE_WEEK } from "@/components/ui/post-type";
import { Reveal, SpotlightCard, TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import type { ServiceKey } from "@/lib/i18n";
import { serviceTone, tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

/* --- Compact spring pill tabs inside Bento modules --------------------------- */

function BentoTabs<K extends string>({
  layoutKey,
  label,
  items,
  value,
  onChange,
}: {
  layoutKey: string;
  label: string;
  items: { key: K; label: string; icon: React.ComponentType<{ className?: string }> }[];
  value: K;
  onChange: (k: K) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-line bg-surface-sunken/85 p-1"
    >
      {items.map(({ key, label: text, icon: Icon }) => {
        const on = value === key;
        return (
          <button
            suppressHydrationWarning
            key={key}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(key)}
            className={cn(
              "relative z-0 inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors",
              focusRing,
              on ? "text-white dark:text-[#1B1B1B]" : "text-ink-muted hover:text-ink"
            )}
          >
            {on && (
              <motion.span
                layoutId={layoutKey}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#1B1B1B] dark:bg-white"
              />
            )}
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {text}
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================ */
/* 01. AI & AUTOMATION: NEURAL CHAT + LASER SCANNER + NODE GRAPH AUTOPILOT      */
/* ============================================================================ */

function AiNeuralChat({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const c = t.whatWeFix.ai.chat;
  const reduce = useReducedMotion();

  const [activeQ, setActiveQ] = useState(0);
  const [typing, setTyping] = useState(false);
  const [userLocked, setUserLocked] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerQuery = (idx: number, manual = false) => {
    if (manual) setUserLocked(true);
    setActiveQ(idx);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (reduce) {
      setTyping(false);
      return;
    }
    setTyping(true);
    timerRef.current = setTimeout(() => setTyping(false), 620);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Auto-cycle live queries while visible unless user clicked manually
  useEffect(() => {
    if (!inView || reduce || userLocked) return;
    const id = setInterval(() => {
      setActiveQ((prev) => {
        const next = (prev + 1) % c.samples.length;
        setTyping(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setTyping(false), 620);
        return next;
      });
    }, 4400);
    return () => clearInterval(id);
  }, [inView, reduce, userLocked, c.samples.length]);

  const sample = c.samples[activeQ];

  return (
    <div className="space-y-3">
      {/* Interactive prompt pills */}
      <div className="flex flex-wrap gap-1.5">
        {c.samples.map((s, i) => (
          <button
            suppressHydrationWarning
            key={s.q}
            type="button"
            lang={s.lang}
            aria-pressed={activeQ === i}
            onClick={() => triggerQuery(i, true)}
            className={cn(
              "min-h-8 cursor-pointer rounded-full px-3 py-1 text-left text-xs font-semibold transition-all",
              focusRing,
              activeQ === i
                ? "bg-[#8B67CE] text-white shadow-[0_6px_18px_rgba(139,103,206,0.38)]"
                : "border border-line bg-surface-raised text-ink-muted hover:border-[#8B67CE]/40 hover:text-ink"
            )}
          >
            {s.q}
          </button>
        ))}
      </div>

      {/* Animated Obsidian AI Core + Live Chat Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#8B67CE]/30 blur-2xl"
          aria-hidden="true"
        />

        {/* Top AI Neural Activity Header */}
        <div className="relative z-10 mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#8B67CE] text-[10px] font-extrabold">
              GO
              {!reduce && (
                <motion.span
                  animate={{ scale: [1, 1.55, 1], opacity: [0.55, 0, 0.55] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-[#CBB6F8]"
                />
              )}
            </span>
            {/* Live Audio/Neural Equalizer Bars */}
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
                  className="h-full w-1 rounded-full bg-gradient-to-t from-[#6A67CE] to-[#CBB6F8]"
                />
              ))}
            </div>
            <span className="font-mono text-[10.5px] font-semibold text-white/70">
              {typing ? c.typing : "AI AGENT · ONLINE"}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#FBBC05]/15 px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#FBBC05]">
            <Zap className="h-3 w-3" /> 0.4s
          </span>
        </div>

        {/* Message exchange */}
        <div aria-live="polite" className="relative z-10 min-h-[126px] space-y-2.5">
          <motion.div
            key={`q-${activeQ}`}
            initial={reduce ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="flex justify-end"
          >
            <p lang={sample.lang} className="max-w-[84%] rounded-2xl rounded-tr-xs bg-white/12 px-3.5 py-2 text-[13px] text-white/95">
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
                className="flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-xs bg-[#8B67CE]/25 px-3.5 py-2.5"
              >
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.12 }}
                    className="h-1.5 w-1.5 rounded-full bg-[#CBB6F8]"
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`a-${activeQ}`}
                initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2"
              >
                <p
                  lang={sample.lang}
                  className="max-w-[88%] rounded-2xl rounded-tl-xs bg-gradient-to-r from-[#8B67CE] to-[#6A67CE] px-3.5 py-2 text-[13px] font-medium text-white shadow-[0_8px_24px_rgba(139,103,206,0.35)]"
                >
                  {sample.a}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.08] px-2.5 py-0.5 font-mono text-[10.5px] text-white/80">
                    <UserCheck className="h-3 w-3 text-[#FBBC05]" />
                    {c.checkedByPerson}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function AiLaserScanner({ inView }: { inView: boolean }) {
  const { t, formatAmount } = useLocaleCurrency();
  const d = t.whatWeFix.ai.documents;
  const reduce = useReducedMotion();
  const [playPhase, setPlayPhase] = useState(0); // 0=scanning, 1..3=fields extracted, 4=filed
  const phase = reduce ? 4 : playPhase;

  useEffect(() => {
    if (reduce || !inView) return;
    let step = 0;
    const id = setInterval(() => {
      step = (step + 1) % 6; // 0..4 active, 5 hold
      setPlayPhase(Math.min(4, step));
    }, 850);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const replay = () => {
    if (reduce) return;
    setPlayPhase(0);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
      <div className="grid items-center gap-4 sm:grid-cols-[0.95fr_1.25fr]">
        {/* Left: Stylized PDF Document with Sweeping Laser Beam */}
        <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#1A162B] p-3.5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#FC636B]">
              <FileText className="h-3.5 w-3.5" />
              {d.file}
            </span>
            <button
              suppressHydrationWarning
              type="button"
              onClick={replay}
              aria-label={d.run}
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>

          {/* Stylized invoice rows */}
          <div className="space-y-2" aria-hidden="true">
            {[
              { w: "w-3/4", active: phase >= 1, c: "#8B67CE" },
              { w: "w-1/2", active: phase >= 2, c: "#FC636B" },
              { w: "w-2/3", active: phase >= 3, c: "#FBBC05" },
            ].map((row, idx) => (
              <div key={idx} className="space-y-1">
                <span className="block h-1.5 w-1/3 rounded-full bg-white/15" />
                <motion.span
                  animate={{
                    backgroundColor: row.active ? row.c : "rgba(255,255,255,0.14)",
                    opacity: row.active ? 1 : 0.45,
                  }}
                  className={cn("block h-2.5 rounded-full", row.w)}
                />
              </div>
            ))}
          </div>

          {/* Sweeping Laser Scan Beam */}
          {!reduce && (
            <motion.div
              aria-hidden="true"
              animate={{ top: ["10%", "88%", "10%"] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#CBB6F8] to-transparent shadow-[0_0_16px_4px_rgba(139,103,206,0.85)]"
            />
          )}
        </div>

        {/* Right: Popping Extracted Structured Cards */}
        <div className="space-y-2" aria-live="polite">
          {d.fields.map((field, i) => {
            const lit = phase > i;
            const accent = i === 0 ? "#8B67CE" : i === 1 ? "#FC636B" : "#FBBC05";
            return (
              <motion.div
                key={field.k}
                animate={{
                  opacity: lit ? 1 : 0.35,
                  x: lit ? 0 : 8,
                  borderColor: lit ? `${accent}66` : "rgba(255,255,255,0.08)",
                }}
                transition={{ duration: 0.28 }}
                className="flex items-center justify-between rounded-xl border bg-white/[0.05] px-3 py-2"
              >
                <span className="font-mono text-[10.5px] uppercase text-white/55">{field.k}</span>
                <span className="text-xs font-bold tabular-nums text-white">
                  {lit ? field.v.replace("{amount}", formatAmount(245000)) : "•••"}
                </span>
              </motion.div>
            );
          })}

          <motion.div
            animate={{ opacity: phase >= 4 ? 1 : 0.25, scale: phase >= 4 ? 1 : 0.96 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#8B67CE]/25 px-3 py-1 font-mono text-[10.5px] font-bold text-[#E2D6FC]"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[#FBBC05]" />
            {d.status}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function AiNodeGraph({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const w = t.whatWeFix.ai.workflows;
  const reduce = useReducedMotion();
  const [playNode, setPlayNode] = useState(0);
  const activeNode = reduce ? 3 : playNode;

  useEffect(() => {
    if (reduce || !inView) return;
    const id = setInterval(() => {
      setPlayNode((n) => (n + 1) % 4);
    }, 1050);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const nodeColors = ["#FBBC05", "#8B67CE", "#6A67CE", "#FC636B"];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-white/80">
          <ShoppingCart className="h-3.5 w-3.5 text-[#FBBC05]" />
          {w.trigger}
        </span>
        <button
          suppressHydrationWarning
          type="button"
          onClick={() => setPlayNode(0)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] font-bold text-white/80 hover:bg-white/20"
        >
          <Play className="h-2.5 w-2.5" />
          {w.run}
        </button>
      </div>

      {/* Connected 4-Node Visual Pipeline with Animated Beam */}
      <div className="relative py-2">
        {/* Background track + animated travelling progress wire (desktop/sm) */}
        <div className="pointer-events-none absolute left-6 right-6 top-8 hidden h-[2px] bg-white/10 sm:block" aria-hidden="true">
          <motion.div
            animate={{ width: `${(activeNode / 3) * 100}%` }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="bg-gogo-spectrum h-full rounded-full shadow-[0_0_12px_rgba(139,103,206,0.9)]"
          />
        </div>

        <ol className="relative z-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {w.steps.map((label, i) => {
            const done = i <= activeNode;
            const current = i === activeNode;
            const c = nodeColors[i];
            return (
              <motion.li
                key={label}
                animate={{
                  y: current && !reduce ? -3 : 0,
                  borderColor: current ? c : done ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.07)",
                }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center rounded-xl border bg-[#1B172C] p-3 text-center"
              >
                <span
                  className="relative flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold transition-colors"
                  style={{
                    backgroundColor: done ? c : "rgba(255,255,255,0.08)",
                    color: done ? (c === "#FBBC05" || c === "#FC636B" ? "#1B1B1B" : "#FFFFFF") : "rgba(255,255,255,0.45)",
                  }}
                >
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                  {current && !reduce && (
                    <motion.span
                      layoutId="workflow-pulse-ring"
                      animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity }}
                      className="absolute inset-0 rounded-full border-2"
                      style={{ borderColor: c }}
                    />
                  )}
                </span>
                <span className="mt-2 text-[11.5px] font-semibold leading-tight text-white/90">{label}</span>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function AiPlayground({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const a = t.whatWeFix.ai;
  const [tab, setTab] = useState<"support" | "documents" | "workflows">("support");

  return (
    <div className="space-y-3.5">
      <BentoTabs
        layoutKey="bento-ai-tab"
        label={a.tabsAria}
        value={tab}
        onChange={setTab}
        items={[
          { key: "support", label: a.tabs.support, icon: MessageCircle },
          { key: "documents", label: a.tabs.documents, icon: FileText },
          { key: "workflows", label: a.tabs.workflows, icon: Workflow },
        ]}
      />

      <div className="min-h-[218px]">
        <AnimatePresence mode="wait" initial={false}>
          {tab === "support" && (
            <motion.div key="ai-s" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <AiNeuralChat inView={inView} />
            </motion.div>
          )}
          {tab === "documents" && (
            <motion.div key="ai-d" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <AiLaserScanner inView={inView} />
            </motion.div>
          )}
          {tab === "workflows" && (
            <motion.div key="ai-w" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <AiNodeGraph inView={inView} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 02. SOFTWARE & WEB: LIVE TELEMETRY + ANIMATED STORE + LIGHTHOUSE GAUGE       */
/* ============================================================================ */

const BARS = [44, 62, 52, 78, 68, 94, 82];
const ORDERS = [11, 14, 12, 19, 16, 24, 21];

function SoftwarePlayground({ inView }: { inView: boolean }) {
  const { t, formatAmount } = useLocaleCurrency();
  const s = t.whatWeFix.software;
  const reduce = useReducedMotion();

  const [tab, setTab] = useState<"dashboard" | "store" | "website">("dashboard");
  const [selectedDay, setSelectedDay] = useState(5);
  const [manualDay, setManualDay] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  // Gently step through days on the live dashboard when visible
  useEffect(() => {
    if (!inView || reduce || manualDay || tab !== "dashboard") return;
    const id = setInterval(() => {
      setSelectedDay((d) => (d + 1) % BARS.length);
    }, 2200);
    return () => clearInterval(id);
  }, [inView, reduce, manualDay, tab]);

  const addCart = () => {
    setCartCount((c) => c + 1);
    setBurstKey((k) => k + 1);
  };

  return (
    <div className="space-y-3.5">
      <BentoTabs
        layoutKey="bento-sw-tab"
        label={s.tabsAria}
        value={tab}
        onChange={setTab}
        items={[
          { key: "dashboard", label: s.tabs.dashboard, icon: LayoutDashboard },
          { key: "store", label: s.tabs.store, icon: ShoppingCart },
          { key: "website", label: s.tabs.website, icon: Globe },
        ]}
      />

      <div className="min-h-[218px]">
        <AnimatePresence mode="wait" initial={false}>
          {tab === "dashboard" && (
            <motion.div
              key="sw-dash"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white"
            >
              <div className="flex items-end justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-white/55">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6A67CE]" />
                    {s.dashboard.sales}
                  </span>
                  <motion.p
                    key={selectedDay}
                    initial={reduce ? false : { opacity: 0.5, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-display text-2xl font-extrabold tabular-nums text-white"
                  >
                    {formatAmount(Math.round(180000 * (BARS[selectedDay] / 50)))}
                  </motion.p>
                </div>
                <div className="rounded-xl bg-[#6A67CE]/20 px-3 py-1.5 text-right ring-1 ring-[#6A67CE]/35">
                  <p className="font-mono text-[10px] uppercase text-[#B8B6F8]">{s.dashboard.orders}</p>
                  <motion.p
                    key={`ord-${selectedDay}`}
                    initial={reduce ? false : { scale: 0.85 }}
                    animate={{ scale: 1 }}
                    className="font-display text-lg font-extrabold tabular-nums text-white"
                  >
                    {ORDERS[selectedDay]}
                  </motion.p>
                </div>
              </div>

              {/* Animated SVG Sparkline + Interactive Bars */}
              <div className="relative mt-4 flex h-28 items-end gap-2">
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
                            ? "bg-gradient-to-t from-[#6A67CE] via-[#8B67CE] to-[#CBB6F8] shadow-[0_0_20px_rgba(139,103,206,0.55)]"
                            : "bg-white/12 group-hover/bar:bg-[#6A67CE]/45"
                        )}
                      />
                      <span className={cn("font-mono text-[10.5px]", active ? "font-bold text-[#FBBC05]" : "text-white/45")}>
                        {s.dashboard.days[i]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {tab === "store" && (
            <motion.div
              key="sw-store"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white"
            >
              <div className="grid items-center gap-3.5 sm:grid-cols-[0.85fr_1.15fr]">
                {/* Floating Animated Product Visual */}
                <div className="relative flex min-h-[172px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#6A67CE]/35 via-[#8B67CE]/25 to-[#FBBC05]/25">
                  <motion.div
                    animate={reduce ? undefined : { y: [0, -7, 0], rotate: [-2, 2, -2] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative flex h-24 w-20 flex-col items-center justify-center rounded-2xl border border-white/25 bg-white/12 shadow-2xl backdrop-blur-md"
                  >
                    <ShoppingCart className="h-8 w-8 text-white" />
                    <span className="mt-1 rounded-full bg-[#FBBC05] px-2 py-0.5 font-mono text-[9px] font-extrabold text-[#1B1B1B]">
                      30L
                    </span>
                  </motion.div>
                  {/* Sweeping sheen */}
                  {!reduce && (
                    <motion.div
                      animate={{ x: ["-120%", "180%"] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                      className="pointer-events-none absolute inset-y-0 w-12 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Live Cart Controls with Confetti Burst */}
                <div className="flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#6A67CE]/25 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#B8B6F8]">
                        {s.store.inStock}
                      </span>
                      <p className="mt-1.5 text-sm font-bold text-white">{s.store.product}</p>
                      <p className="font-display text-xl font-extrabold tabular-nums text-[#FBBC05]">
                        {formatAmount(18900)}
                      </p>
                    </div>
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0.7 }}
                      animate={{ scale: 1 }}
                      className="flex h-8 min-w-8 items-center justify-center rounded-full bg-white/10 px-2 font-mono text-xs font-bold text-white ring-1 ring-white/15"
                    >
                      {cartCount}
                    </motion.span>
                  </div>

                  <div className="relative">
                    {burstKey > 0 && !reduce && (
                      <span className="pointer-events-none absolute left-1/2 top-0" aria-hidden="true">
                        {["#8B67CE", "#FC636B", "#FBBC05", "#6A67CE"].map((hex, i) => (
                          <motion.span
                            key={`${burstKey}-${i}`}
                            initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                            animate={{ x: (i - 1.5) * 26, y: -32 - (i % 2) * 12, opacity: 0, scale: 1.1 }}
                            transition={{ duration: 0.55, ease: "easeOut" }}
                            className="absolute h-2 w-2 rounded-full"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    )}

                    <button
                      suppressHydrationWarning
                      type="button"
                      onClick={addCart}
                      className={cn(
                        "inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6A67CE] to-[#8B67CE] px-4 text-xs font-bold text-white shadow-[0_8px_22px_rgba(106,103,206,0.4)] transition-transform active:scale-95",
                        focusRing
                      )}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      {cartCount > 0 ? `${s.store.added} (${cartCount})` : s.store.addToCart}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {tab === "website" && (
            <motion.div
              key="sw-web"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2.5" aria-hidden="true">
                <TriDots size="xs" animated={false} />
                <span className="rounded-full bg-white/[0.06] px-3 py-0.5 font-mono text-[10px] text-white/55">
                  https://nova.lk
                </span>
                <span className="font-mono text-[10px] font-bold text-[#FBBC05]">0.3s LCP</span>
              </div>

              <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#CBB6F8]">
                    {s.website.name}
                  </span>
                  <p className="font-display text-base font-extrabold leading-snug text-white">
                    {s.website.headline}
                  </p>
                  <motion.span
                    animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="inline-flex min-h-8 items-center rounded-full bg-white px-3.5 text-xs font-extrabold text-[#1B1B1B]"
                  >
                    {s.website.cta}
                  </motion.span>
                </div>

                {/* Animated Circular 99 Lighthouse Score Ring */}
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                  <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="7" />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="none"
                      stroke="#8B67CE"
                      strokeWidth="7"
                      strokeLinecap="round"
                      initial={{ pathLength: reduce ? 0.99 : 0 }}
                      animate={{ pathLength: 0.99 }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-xl font-extrabold text-white">99</span>
                    <span className="font-mono text-[8.5px] uppercase text-[#CBB6F8]">SPEED</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================ */
/* 03. GROWTH & SOCIAL: AUTO-SWEEPING SEQUENCER + LIVE FORMAT ANIMATIONS        */
/* ============================================================================ */

function MarketingPlayground({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const m = t.whatWeFix.marketing;
  const reduce = useReducedMotion();

  const [stepIdx, setStepIdx] = useState(0);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (!inView || reduce || locked) return;
    const id = setInterval(() => {
      setStepIdx((i) => (i + 1) % SAMPLE_WEEK.length);
    }, 3000);
    return () => clearInterval(id);
  }, [inView, reduce, locked]);

  const picked = SAMPLE_WEEK[stepIdx];
  const PickedIcon = POST_STYLE[picked.type].icon;

  return (
    <div className="space-y-3.5">
      {/* 7-Day Sweeping Playhead Matrix */}
      <div className="rounded-2xl border border-line bg-surface-sunken/70 p-3 dark:bg-white/[0.03]">
        <div className="grid grid-cols-7 gap-1.5">
          {m.days.map((d, i) => {
            const postIdx = SAMPLE_WEEK.findIndex((p) => p.day === i);
            const post = postIdx >= 0 ? SAMPLE_WEEK[postIdx] : null;
            const style = post ? POST_STYLE[post.type] : null;
            const active = postIdx === stepIdx;
            return (
              <div key={d} className="space-y-1 text-center">
                <p className={cn("font-mono text-[10.5px] font-bold", active ? "text-ink" : "text-ink-muted")}>{d}</p>
                {style && post ? (
                  <button
                    suppressHydrationWarning
                    type="button"
                    aria-pressed={active}
                    aria-label={`${d}: ${m.postTypes[post.type]}`}
                    onClick={() => {
                      setLocked(true);
                      setStepIdx(postIdx);
                    }}
                    className={cn(
                      "relative flex h-10 w-full cursor-pointer items-center justify-center rounded-xl transition-transform",
                      focusRing,
                      style.cls,
                      active ? "scale-105 ring-2 ring-ink ring-offset-2 ring-offset-surface-raised" : "opacity-65 hover:opacity-100"
                    )}
                  >
                    <style.icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="block h-10 rounded-xl bg-surface-raised/60 ring-1 ring-line" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Animated Format Visualizer (Reel / Carousel / Post / Story) */}
      <div className="relative min-h-[144px] overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={picked.type}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="flex items-center justify-between gap-4"
          >
            {/* Left: Animated Creative Thumbnail tailored to format */}
            <div className="relative flex h-24 w-24 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FC636B] via-[#8B67CE] to-[#FBBC05] p-2 shadow-lg">
              {picked.type === "story" && (
                <div className="absolute inset-x-2 top-2 flex gap-1" aria-hidden="true">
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
                <div className="flex h-10 items-end gap-1" aria-hidden="true">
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
                <PickedIcon className="h-8 w-8 text-white drop-shadow-md" aria-hidden="true" />
              )}

              {/* Floating Heart Reactions */}
              {!reduce && (
                <motion.span
                  animate={{ y: [8, -28], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute right-2 bottom-2"
                  aria-hidden="true"
                >
                  <Heart className="h-3.5 w-3.5 fill-white text-white" />
                </motion.span>
              )}
            </div>

            {/* Right: Live Engagement & Scrub Bar */}
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#FC636B]">
                  {m.days[picked.day]} · {m.postTypes[picked.type]}
                </span>
                <span className="rounded-full bg-[#FBBC05]/18 px-2 py-0.5 font-mono text-[10px] font-bold text-[#FBBC05]">
                  +3.4× reach
                </span>
              </div>
              <p className="text-sm font-bold leading-snug text-white">{m.postTitles[picked.type]}</p>
              {/* Animated timeline progress bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10" aria-hidden="true">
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
    </div>
  );
}

/* ============================================================================ */
/* 04. BRAND IDENTITY: LIVE MORPHING BILLBOARD + ORBITING POST + PACKAGING      */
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

function BrandPlayground({ inView }: { inView: boolean }) {
  const { t } = useLocaleCurrency();
  const b = t.whatWeFix.brand;
  const reduce = useReducedMotion();

  const [style, setStyle] = useState(0);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (!inView || reduce || locked) return;
    const id = setInterval(() => {
      setStyle((s) => (s + 1) % BRAND_THEMES.length);
    }, 3400);
    return () => clearInterval(id);
  }, [inView, reduce, locked]);

  const p = BRAND_THEMES[style];

  return (
    <div className="space-y-3.5">
      {/* Theme Switcher Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {b.styles.map((name, i) => (
            <button
              suppressHydrationWarning
              key={name}
              type="button"
              aria-pressed={style === i}
              onClick={() => {
                setLocked(true);
                setStyle(i);
              }}
              className={cn(
                "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full px-3.5 text-xs font-bold transition-all",
                focusRing,
                style === i
                  ? "bg-[#1B1B1B] text-white shadow-sm dark:bg-white dark:text-[#1B1B1B]"
                  : "border border-line bg-surface-raised text-ink-muted hover:text-ink"
              )}
            >
              <span
                className="h-3.5 w-3.5 rounded-full ring-1 ring-black/15"
                style={{ background: `linear-gradient(135deg, ${BRAND_THEMES[i].a} 50%, ${BRAND_THEMES[i].b} 50%)` }}
                aria-hidden="true"
              />
              {name}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-ink-muted">
          <Sparkles className="h-3.5 w-3.5 text-[#FBBC05]" /> LIVE KIT
        </span>
      </div>

      {/* Animated Multi-Surface Brand Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120F1E] p-4 text-white">
        <div className="grid grid-cols-3 gap-3" aria-hidden="true">
          {/* 1. Kinetic Billboard with Sheen */}
          <div className="space-y-1.5 text-center">
            <motion.div
              animate={{ backgroundColor: p.a, color: p.ink }}
              transition={{ duration: 0.4 }}
              className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl p-2 shadow-lg"
            >
              <motion.span
                key={`b1-${style}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("text-sm font-extrabold", p.font)}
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
            <span className="block font-mono text-[10px] text-white/60">{b.items[0]}</span>
          </div>

          {/* 2. Orbiting Social Motion Card */}
          <div className="space-y-1.5 text-center">
            <motion.div
              animate={{ backgroundColor: p.b }}
              transition={{ duration: 0.4 }}
              className="relative mx-auto flex h-24 w-full items-center justify-center overflow-hidden rounded-xl p-2 shadow-lg"
            >
              {!reduce && (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute h-16 w-16 rounded-full border border-dashed border-black/25"
                />
              )}
              <motion.span
                animate={{ borderRadius: p.radius, backgroundColor: p.a, color: p.ink }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={cn("relative z-10 flex h-12 w-12 items-center justify-center text-xs font-extrabold shadow-md", p.font)}
              >
                {b.name.slice(0, 2)}
              </motion.span>
            </motion.div>
            <span className="block font-mono text-[10px] text-white/60">{b.items[1]}</span>
          </div>

          {/* 3. Floating 3D-feel Packaging Mockup */}
          <div className="space-y-1.5 text-center">
            <div className="flex h-24 items-center justify-center rounded-xl bg-white/[0.05] p-2">
              <motion.div
                animate={
                  reduce
                    ? { backgroundColor: p.a, color: p.ink }
                    : { backgroundColor: p.a, color: p.ink, y: [0, -5, 0], rotate: [-2, 2, -2] }
                }
                transition={{
                  backgroundColor: { duration: 0.4 },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                }}
                className="flex h-20 w-14 flex-col items-center justify-between rounded-t-2xl rounded-b-lg p-2 shadow-xl ring-1 ring-white/15"
              >
                <span className="h-1.5 w-6 rounded-full bg-white/35" />
                <span className={cn("text-[10px] font-extrabold", p.font)}>{b.name}</span>
                <span className="h-2 w-full rounded-sm" style={{ backgroundColor: p.b }} />
              </motion.div>
            </div>
            <span className="block font-mono text-[10px] text-white/60">{b.items[2]}</span>
          </div>
        </div>

        {/* Morphing Swatch Bar */}
        <div className="mt-3.5 flex h-2.5 gap-1.5 overflow-hidden rounded-full bg-white/10 p-0.5" aria-hidden="true">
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
  Playground: React.ComponentType<{ inView: boolean }>;
}[] = [
  { key: "ai", span: "lg:col-span-7", num: "01", icon: Bot, Playground: AiPlayground },
  { key: "software", span: "lg:col-span-5", num: "02", icon: CodeXml, Playground: SoftwarePlayground },
  { key: "marketing", span: "lg:col-span-5", num: "03", icon: Megaphone, Playground: MarketingPlayground },
  { key: "branding", span: "lg:col-span-7", num: "04", icon: Palette, Playground: BrandPlayground },
];

function BentoCard({
  serviceKey,
  num,
  icon: Icon,
  Playground,
}: {
  serviceKey: ServiceKey;
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  Playground: React.ComponentType<{ inView: boolean }>;
}) {
  const { t } = useLocaleCurrency();
  const card = t.whatWeFix.cards[serviceKey];
  const tone = tones[serviceTone[serviceKey]];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });

  return (
    <div ref={ref} className="h-full">
      <SpotlightCard id={`service-${serviceKey}`} accent={tone.glow} className="flex h-full flex-col p-5 sm:p-6">
        {/* Ultra-Clean Header + Short Description */}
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

        {/* Live Animated Visual Showcase */}
        <div className="mt-4 flex-1">
          <Playground inView={inView} />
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
          {BENTO_LAYOUT.map(({ key, span, num, icon, Playground }, idx) => (
            <Reveal key={key} delay={idx * 0.06} className={span}>
              <BentoCard serviceKey={key} num={num} icon={icon} Playground={Playground} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
