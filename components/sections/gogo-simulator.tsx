"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  CodeXml,
  FileSpreadsheet,
  GripVertical,
  Megaphone,
  Palette,
  Sparkles,
  Zap,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal, TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type Side = "before" | "after";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

/* ------------------------------------------------------------------------- */
/* Unified All-In-One Before / After Panels (AI + Web + Social + Brand)      */
/* ------------------------------------------------------------------------- */

function UnifiedCopy({ side }: { side: Side }) {
  const { t } = useLocaleCurrency();
  const s = t.beforeAfter.stage;
  const before = side === "before";

  const beforeItems = [
    { icon: Bot, text: t.beforeAfter.services.ai.beforePoints[0] },
    { icon: FileSpreadsheet, text: t.beforeAfter.services.software.beforePoints[1] },
    { icon: Megaphone, text: t.beforeAfter.services.marketing.beforePoints[0] },
    { icon: Palette, text: t.beforeAfter.services.branding.beforePoints[1] },
  ];

  const afterItems = [
    { icon: Bot, text: t.beforeAfter.services.ai.afterPoints[0] },
    { icon: CodeXml, text: t.beforeAfter.services.software.afterPoints[1] },
    { icon: Megaphone, text: t.beforeAfter.services.marketing.afterPoints[0] },
    { icon: Palette, text: t.beforeAfter.services.branding.afterPoints[0] },
  ];

  const items = before ? beforeItems : afterItems;

  return (
    <div className="space-y-6">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider",
          before
            ? "bg-[#FC636B]/18 text-[#B8323C] dark:bg-[#FC636B]/20 dark:text-[#FF949B]"
            : "bg-[#8B67CE]/12 text-brand-purple-text dark:bg-white/10 dark:text-white"
        )}
      >
        {before ? (
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Sparkles className="h-3.5 w-3.5 text-[#8B67CE]" aria-hidden="true" />
        )}
        {before ? t.beforeAfter.withoutGogo : t.beforeAfter.withGogo}
      </span>

      <h3
        className={cn(
          "font-display text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-3xl lg:text-[34px]",
          before ? "text-[#1B1B1B] dark:text-white" : "text-ink dark:text-white"
        )}
      >
        {before ? s.captionBefore : s.caption}
      </h3>

      <ul className="grid gap-3 pt-2 sm:grid-cols-2">
        {items.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className={cn(
              "inline-flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[14px] font-medium leading-snug",
              before
                ? "border border-black/10 bg-white/75 text-[#3F3B4D] dark:border-white/10 dark:bg-white/[0.05] dark:text-white/75"
                : "border border-line dark:border-white/10 bg-surface dark:bg-white/[0.07] text-ink/85 dark:text-white/92 backdrop-blur-sm"
            )}
          >
            {before ? (
              <Icon className="h-3.5 w-3.5 shrink-0 text-[#FC636B]" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#8B67CE]" aria-hidden="true" />
            )}
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UnifiedVisual({ side }: { side: Side }) {
  const { t, formatAmount } = useLocaleCurrency();
  const s = t.beforeAfter.stage;

  if (side === "before") {
    const chaosCards = [
      { icon: FileSpreadsheet, label: s.items[0], tag: "Manual", rot: -2 },
      { icon: FileSpreadsheet, label: s.items[1], tag: "v4_final", rot: 1.5 },
      { icon: Bot, label: s.items[2], tag: "Waiting", rot: -1 },
      { icon: Megaphone, label: s.items[3], tag: "Quiet", rot: 1.8 },
    ];

    return (
      <div className="grid grid-cols-2 gap-3" aria-hidden="true">
        {chaosCards.map(({ icon: Icon, label, tag, rot }) => (
          <div
            key={label}
            style={{ transform: `rotate(${rot}deg)` }}
            className="flex flex-col justify-between gap-2.5 rounded-2xl border border-dashed border-black/18 bg-white/85 p-3.5 shadow-xs dark:border-white/15 dark:bg-white/[0.05]"
          >
            <div className="flex items-center justify-between gap-2">
              <Icon className="h-4 w-4 text-[#FC636B]" />
              <span className="rounded-full bg-[#FC636B]/16 px-2 py-0.5 font-mono text-[10px] font-bold text-[#B8323C] dark:text-[#FF949B]">
                {tag}
              </span>
            </div>
            <span className="text-[13px] font-semibold leading-snug text-[#2A2733] dark:text-white/80">
              {label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="space-y-3.5 rounded-2xl border border-line dark:border-white/12 bg-surface dark:bg-white/[0.05] p-5 backdrop-blur-md"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TriDots size="xs" animated={false} />
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-purple-text dark:text-[#CBB6F8]">
            GOGO COMMAND · {s.phoneTitle}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#8B67CE]/12 dark:bg-[#8B67CE]/25 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-brand-purple-text dark:text-[#E2D6FC]">
          <Zap className="h-3 w-3 text-brand-yellow-text dark:text-[#FBBC05]" /> ALL SYNCED
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="col-span-2 rounded-xl border border-line dark:border-white/10 bg-white dark:bg-white/[0.06] p-3.5">
          <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-muted dark:text-white/55">{s.todaysSales}</p>
          <p className="font-display mt-0.5 text-2xl font-extrabold tabular-nums text-ink dark:text-white">
            {formatAmount(184500)}
          </p>
        </div>
        <div className="rounded-xl border border-line dark:border-white/10 bg-[#8B67CE]/10 dark:bg-[#8B67CE]/18 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-brand-purple-text dark:text-[#CBB6F8]">{s.enquiries}</p>
          <p className="font-display mt-0.5 text-xl font-extrabold tabular-nums text-ink dark:text-white">{s.enquiriesValue}</p>
        </div>
        <div className="rounded-xl border border-line dark:border-white/10 bg-[#6A67CE]/10 dark:bg-[#6A67CE]/20 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-brand-indigo-text dark:text-[#B8B6F8]">{s.automated}</p>
          <p className="font-display mt-0.5 text-xl font-extrabold tabular-nums text-brand-yellow-text dark:text-[#FBBC05]">{s.automatedValue}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 pt-0.5">
        {[
          { icon: Bot, label: "AI", c: "#8B67CE" },
          { icon: CodeXml, label: "Web", c: "#6A67CE" },
          { icon: Megaphone, label: "Social", c: "#FC636B" },
          { icon: Palette, label: "Brand", c: "#FBBC05" },
        ].map(({ icon: Icon, label, c }) => (
          <span
            key={label}
            className="flex items-center justify-center gap-1 rounded-lg border border-line dark:border-white/10 bg-white dark:bg-white/[0.04] py-1.5 font-mono text-[10.5px] font-bold text-ink/85 dark:text-white/90"
          >
            <Icon className="h-3 w-3" style={{ color: c }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Desktop Interactive Laser-Beam Split Stage                                */
/* ------------------------------------------------------------------------- */

const SNAPS = [0, 50, 100];

function CompareBeamStage() {
  const { t } = useLocaleCurrency();
  const stageRef = useRef<HTMLDivElement>(null);
  const interactedRef = useRef(false);
  const targetSplit = useMotionValue(50);
  const split = useSpring(targetSplit, { stiffness: 300, damping: 32, mass: 0.45 });
  const [value, setValue] = useState(50);
  const [dragging, setDragging] = useState(false);
  const reduce = useReducedMotion();
  const inView = useInView(stageRef, { once: true, amount: 0.45 });

  useMotionValueEvent(split, "change", (v) => setValue(Math.round(v)));

  // Gentle invitation sweep when first scrolled into view
  useEffect(() => {
    if (!inView || reduce || interactedRef.current) return;
    const controls = animate(targetSplit, [50, 34, 50], {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, reduce, targetSplit]);

  const clip = useTransform(split, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useMotionTemplate`${split}%`;

  const setTo = useCallback(
    (v: number) => {
      const next = Math.max(0, Math.min(100, v));
      targetSplit.set(next);
      if (reduce) split.jump(next);
    },
    [targetSplit, split, reduce]
  );

  const fromPointer = (clientX: number) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    const next = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    targetSplit.set(next);
    if (reduce) split.jump(next);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    interactedRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    fromPointer(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch" && !reduce) {
      interactedRef.current = true;
      fromPointer(e.clientX);
      return;
    }
    if (dragging) fromPointer(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    if (e.pointerType === "touch") {
      const v = targetSplit.get();
      if (v < 14 || v > 86) {
        setTo(SNAPS.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)));
      }
    }
  };

  const onPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch" && !dragging) {
      setTo(50);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const v = split.get();
    const keys: Record<string, number> = {
      ArrowLeft: v - 10,
      ArrowDown: v - 10,
      ArrowRight: v + 10,
      ArrowUp: v + 10,
      Home: 0,
      End: 100,
    };
    if (e.key in keys) {
      e.preventDefault();
      setTo(keys[e.key]);
    }
  };

  const snapButtons = [
    { label: t.beforeAfter.withoutGogo, v: 100 },
    { label: t.beforeAfter.showBoth, v: 50 },
    { label: t.beforeAfter.withGogo, v: 0 },
  ];

  return (
    <div>
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
        className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[32px] border border-line shadow-[0_28px_80px_rgba(20,17,31,0.16)]"
      >
        {/* Base Layer: WITH GOGO (clean studio surface in light mode, obsidian in dark) */}
        <div className="relative z-0 grid min-h-[520px] grid-cols-2 overflow-hidden bg-white dark:bg-[#13101F] text-ink dark:text-white xl:min-h-[560px]">
          <div
            className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#8B67CE] opacity-25 blur-[90px]"
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center p-11 lg:p-14">
            <div className="w-full">
              <UnifiedVisual side="after" />
            </div>
          </div>
          <div className="relative z-10 flex items-center p-11 lg:p-14">
            <UnifiedCopy side="after" />
          </div>
        </div>

        {/* Clipped Top Layer: WITHOUT GOGO (Muted noisy slate surface) */}
        <motion.div
          style={{ clipPath: clip }}
          className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 bg-[#ECE9F5] dark:bg-[#191625]"
        >
          <div className="flex items-center p-11 lg:p-14">
            <UnifiedCopy side="before" />
          </div>
          <div className="flex items-center p-11 lg:p-14">
            <div className="w-full">
              <UnifiedVisual side="before" />
            </div>
          </div>
        </motion.div>

        {/* Glowing GOGO Spectrum Beam & Tactile Handle */}
        <motion.div
          role="slider"
          tabIndex={0}
          aria-label={t.beforeAfter.sliderAria}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${t.beforeAfter.before} ${value}%`}
          onKeyDown={onKeyDown}
          style={{ left }}
          className="absolute inset-y-0 z-20 flex w-12 -translate-x-1/2 items-center justify-center focus-visible:outline-none"
        >
          <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-[#8B67CE] via-[#FC636B] to-[#FBBC05] shadow-[0_0_18px_rgba(139,103,206,0.85)]" />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#1B1B1B] text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] ring-3 ring-[#8B67CE] transition-transform duration-150 hover:scale-110">
            <GripVertical className="h-5 w-5" aria-hidden="true" />
          </span>
        </motion.div>
      </div>

      {/* Quick Snap Controls */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="inline-flex rounded-full border border-line bg-surface-raised p-1">
          {snapButtons.map((b) => {
            const active = Math.abs(value - b.v) < 12;
            return (
              <button
                suppressHydrationWarning
                key={b.label}
                type="button"
                onClick={() => setTo(b.v)}
                aria-pressed={active}
                className={cn(
                  "min-h-9 cursor-pointer rounded-full px-4 text-xs font-bold transition-all",
                  focusRing,
                  active
                    ? "bg-[#1B1B1B] text-white dark:bg-white dark:text-[#1B1B1B]"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {b.label}
              </button>
            );
          })}
        </div>
        <p className="font-mono text-xs text-ink-muted">{t.beforeAfter.hintDesktop}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Section                                                                    */
/* ------------------------------------------------------------------------- */

export function GogoSimulatorSection() {
  const { t } = useLocaleCurrency();
  const [mobileSide, setMobileSide] = useState<Side>("after");

  return (
    <section
      id={sectionIds.beforeAfter}
      aria-labelledby="ba-title"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <SectionAtmosphere variant="shift" />
      <span id="simulator" className="absolute top-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="THE GOGO SHIFT"
            headingId="ba-title"
            title={t.beforeAfter.title}
            description={t.beforeAfter.subtitle}
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <div id="ba-panel">
            {/* Desktop Split-Beam Interactive Canvas */}
            <div className="hidden lg:block">
              <CompareBeamStage />
            </div>

            {/* Mobile / Tablet Tactile Flip Card */}
            <div className="space-y-4 lg:hidden">
              <div
                role="group"
                aria-label={t.beforeAfter.switchAria}
                className="mx-auto grid max-w-sm grid-cols-2 rounded-full border border-line bg-surface-raised p-1"
              >
                {(["before", "after"] as const).map((s) => (
                  <button
                    suppressHydrationWarning
                    key={s}
                    type="button"
                    aria-pressed={mobileSide === s}
                    onClick={() => setMobileSide(s)}
                    className={cn(
                      "min-h-11 cursor-pointer rounded-full text-sm font-bold transition-all",
                      focusRing,
                      mobileSide === s
                        ? s === "before"
                          ? "bg-[#FC636B] text-[#1B1B1B]"
                          : "bg-[#8B67CE] text-white"
                        : "text-ink-muted"
                    )}
                  >
                    {s === "before" ? t.beforeAfter.withoutGogo : t.beforeAfter.withGogo}
                  </button>
                ))}
              </div>

              <motion.div
                key={mobileSide}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                className={cn(
                  "space-y-6 rounded-[28px] border p-6",
                  mobileSide === "after"
                    ? "border-line dark:border-white/12 bg-white dark:bg-[#13101F] text-ink dark:text-white shadow-[0_24px_60px_rgba(139,103,206,0.14)] dark:shadow-[0_24px_60px_rgba(19,16,31,0.3)]"
                    : "border-line bg-[#ECE9F5] dark:bg-[#191625]"
                )}
              >
                <UnifiedCopy side={mobileSide} />
                <UnifiedVisual side={mobileSide} />
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
