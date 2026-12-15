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
  ArrowRight,
  Bot,
  CheckCircle2,
  CodeXml,
  FileSpreadsheet,
  Globe,
  GripVertical,
  Megaphone,
  Palette,
  Sparkles,
  Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { POST_STYLE, SAMPLE_WEEK } from "@/components/ui/post-type";
import { Reveal, TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useSimulator } from "@/components/layout/simulator-context";
import { sectionIds } from "@/lib/navigation";
import type { ServiceKey } from "@/lib/i18n";
import { serviceOrder, serviceTone, tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<ServiceKey, React.ComponentType<{ className?: string }>> = {
  ai: Bot,
  software: CodeXml,
  marketing: Megaphone,
  branding: Palette,
};

type Side = "before" | "after";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

/* ------------------------------------------------------------------------- */
/* Visual Stage Panels (Low-word, high-impact visual contrast)               */
/* ------------------------------------------------------------------------- */

function StageCopy({ service, side }: { service: ServiceKey; side: Side }) {
  const { t } = useLocaleCurrency();
  const c = t.beforeAfter.services[service];
  const before = side === "before";
  const accentHex = tones[serviceTone[service]].hex;

  return (
    <div className="space-y-4">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider",
          before
            ? "bg-[#FC636B]/18 text-[#B8323C] dark:bg-[#FC636B]/20 dark:text-[#FF949B]"
            : "bg-white/10 text-white"
        )}
      >
        {before ? (
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Sparkles className="h-3.5 w-3.5" style={{ color: accentHex }} aria-hidden="true" />
        )}
        {before ? t.beforeAfter.withoutGogo : t.beforeAfter.withGogo}
      </span>

      <h3
        className={cn(
          "font-display text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] sm:text-[28px]",
          before ? "text-[#1B1B1B] dark:text-white" : "text-white"
        )}
      >
        {before ? c.beforeTitle : c.afterTitle}
      </h3>

      <ul className="flex flex-wrap gap-2 pt-1">
        {(before ? c.beforePoints : c.afterPoints).map((pt) => (
          <li
            key={pt}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[13.5px] font-medium",
              before
                ? "border border-black/10 bg-white/75 text-[#3F3B4D] dark:border-white/10 dark:bg-white/[0.05] dark:text-white/75"
                : "border border-white/10 bg-white/[0.07] text-white/92 backdrop-blur-sm"
            )}
          >
            {before ? (
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FC636B]" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: accentHex }} aria-hidden="true" />
            )}
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StageVisual({ service, side }: { service: ServiceKey; side: Side }) {
  const { t, formatAmount } = useLocaleCurrency();
  const v = t.beforeAfter.visuals;

  if (service === "ai") {
    return side === "before" ? (
      <div className="space-y-2.5" aria-hidden="true">
        {v.ai.tasks.map((task, idx) => (
          <div
            key={task.label}
            style={{ transform: `rotate(${idx === 0 ? -1.5 : idx === 1 ? 1.2 : -0.8}deg)` }}
            className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-black/15 bg-white/85 p-3.5 shadow-xs dark:border-white/15 dark:bg-white/[0.04]"
          >
            <span className="text-[14px] font-medium text-[#2A2733] dark:text-white/80">{task.label}</span>
            <span className="shrink-0 rounded-full bg-[#FC636B]/16 px-2.5 py-0.5 font-mono text-xs font-bold text-[#B8323C] dark:text-[#FF949B]">
              {task.time}
            </span>
          </div>
        ))}
      </div>
    ) : (
      <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-md" aria-hidden="true">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#CBB6F8]">
            AUTOPILOT PIPELINE
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#8B67CE]/25 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#E2D6FC]">
            <Zap className="h-3 w-3" /> 0.4s
          </span>
        </div>
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {v.ai.flow.map((step, i) => (
            <li key={step} className="relative flex items-center">
              <span
                className={cn(
                  "flex min-h-14 w-full items-center justify-center rounded-xl px-2.5 text-center text-[12.5px] font-semibold leading-tight",
                  i === 1
                    ? "bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] text-white shadow-[0_8px_24px_rgba(139,103,206,0.45)]"
                    : "border border-white/10 bg-white/[0.06] text-white/90"
                )}
              >
                {step}
              </span>
              {i < v.ai.flow.length - 1 && (
                <ArrowRight className="absolute -right-2 z-10 hidden h-3.5 w-3.5 text-[#CBB6F8] sm:block" />
              )}
            </li>
          ))}
        </ol>
        <p className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-white/75">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#FBBC05]" />
          {v.ai.flowNote}
        </p>
      </div>
    );
  }

  if (service === "software") {
    return side === "before" ? (
      <div className="relative h-44" aria-hidden="true">
        {[
          { label: v.software.files[0], icon: FileSpreadsheet, cls: "left-0 top-2 -rotate-6" },
          { label: v.software.files[1], icon: FileSpreadsheet, cls: "right-2 top-1 rotate-5" },
          { label: v.software.files[2], icon: Globe, cls: "left-6 bottom-2 rotate-2" },
        ].map((f) => (
          <span
            key={f.label}
            className={cn(
              "absolute inline-flex items-center gap-2 rounded-2xl border border-dashed border-black/20 bg-white/90 px-4 py-3 font-mono text-[13px] font-semibold text-[#4A4658] shadow-sm dark:border-white/15 dark:bg-white/[0.06] dark:text-white/75",
              f.cls
            )}
          >
            <f.icon className="h-4 w-4 text-[#FC636B]" />
            {f.label}
          </span>
        ))}
      </div>
    ) : (
      <div className="grid grid-cols-2 gap-3" aria-hidden="true">
        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">{v.software.sales}</p>
          <p className="font-display mt-1 text-xl font-extrabold tabular-nums text-white">{formatAmount(1284500)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">{v.software.owed}</p>
          <p className="font-display mt-1 text-xl font-extrabold tabular-nums text-[#FBBC05]">{formatAmount(62000)}</p>
        </div>
        <div className="col-span-2 flex items-center justify-between rounded-2xl border border-[#6A67CE]/40 bg-[#6A67CE]/20 px-4 py-3 text-[13.5px] font-semibold text-white">
          <span className="inline-flex items-center gap-2">
            <Globe className="h-4 w-4 text-[#B8B6F8]" />
            {v.software.enquiry}
          </span>
          <span className="font-mono text-xs text-[#B8B6F8]">LIVE</span>
        </div>
      </div>
    );
  }

  if (service === "marketing") {
    const m = t.whatWeFix.marketing;
    return side === "before" ? (
      <div className="space-y-3 rounded-2xl border border-dashed border-black/15 bg-white/80 p-4 dark:border-white/15 dark:bg-white/[0.04]" aria-hidden="true">
        <div className="grid grid-cols-7 gap-1.5">
          {m.days.map((d) => (
            <div key={d} className="space-y-1.5 text-center">
              <p className="font-mono text-[11px] text-[#575366] dark:text-white/50">{d}</p>
              <span className="block h-11 rounded-lg border border-dashed border-black/15 dark:border-white/15" />
            </div>
          ))}
        </div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FC636B]/16 px-3 py-1 font-mono text-xs font-bold text-[#B8323C] dark:text-[#FF949B]">
          <AlertTriangle className="h-3.5 w-3.5" />
          {v.marketing.lastPost}
        </p>
      </div>
    ) : (
      <div className="space-y-3 rounded-2xl border border-white/12 bg-white/[0.06] p-4" aria-hidden="true">
        <div className="grid grid-cols-7 gap-1.5">
          {m.days.map((d, i) => {
            const post = SAMPLE_WEEK.find((p) => p.day === i);
            const style = post ? POST_STYLE[post.type] : null;
            return (
              <div key={d} className="space-y-1.5 text-center">
                <p className="font-mono text-[11px] text-white/60">{d}</p>
                <span
                  className={cn(
                    "flex h-11 items-center justify-center rounded-lg",
                    style ? style.cls : "bg-white/[0.06]"
                  )}
                >
                  {style && <style.icon className="h-4 w-4" />}
                </span>
              </div>
            );
          })}
        </div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FC636B]/22 px-3 py-1 text-xs font-semibold text-[#FFB4B8]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#FC636B]" />
          {v.marketing.planned}
        </p>
      </div>
    );
  }

  // branding
  const initials = t.whatWeFix.brand.name.slice(0, 2).toUpperCase();
  return side === "before" ? (
    <div className="space-y-3 rounded-2xl border border-dashed border-black/15 bg-white/80 p-5 dark:border-white/15 dark:bg-white/[0.04]" aria-hidden="true">
      <div className="flex items-center gap-3">
        {["#9CA3AF", "#64748B", "#A1A1AA"].map((c, i) => (
          <span
            key={c}
            className={cn(
              "flex h-12 w-12 items-center justify-center text-xs font-bold text-white",
              i === 0 ? "rounded-full" : i === 1 ? "-rotate-6 rounded-sm" : "rotate-12 rounded-xl"
            )}
            style={{ backgroundColor: c }}
          >
            {initials}
          </span>
        ))}
      </div>
      <p className="text-[13.5px] font-medium text-[#575366] dark:text-white/65">{v.branding.threeLogos}</p>
    </div>
  ) : (
    <div className="space-y-3.5 rounded-2xl border border-white/12 bg-white/[0.06] p-5" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-display flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B67CE] text-sm font-extrabold text-white shadow-[0_8px_22px_rgba(139,103,206,0.45)]">
            {initials}
          </span>
          <div>
            <span className="block text-[15px] font-bold text-white">{v.branding.brandKit}</span>
            <span className="font-mono text-[11px] text-white/55">GOGO Brand System</span>
          </div>
        </div>
        <TriDots size="md" />
      </div>
      <div className="flex gap-2">
        {["#8B67CE", "#6A67CE", "#FC636B", "#FBBC05", "#FFFFFF"].map((c) => (
          <span key={c} className="h-7 w-7 rounded-full ring-1 ring-white/20" style={{ backgroundColor: c }} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Desktop Interactive Laser-Beam Split Stage                                */
/* ------------------------------------------------------------------------- */

const SNAPS = [0, 50, 100];

function CompareBeamStage({ service }: { service: ServiceKey }) {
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

  const accentHex = tones[serviceTone[service]].hex;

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
        {/* Base Layer: WITH GOGO (Obsidian luxury studio surface) */}
        <div className="relative z-0 grid min-h-[380px] grid-cols-2 overflow-hidden bg-[#13101F] text-white">
          <div
            className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full opacity-25 blur-[90px] transition-colors duration-500"
            style={{ backgroundColor: accentHex }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center p-9 lg:p-11">
            <div className="w-full">
              <StageVisual service={service} side="after" />
            </div>
          </div>
          <div className="relative z-10 flex items-center p-9 lg:p-11">
            <StageCopy service={service} side="after" />
          </div>
        </div>

        {/* Clipped Top Layer: WITHOUT GOGO (Muted noisy slate surface) */}
        <motion.div
          style={{ clipPath: clip }}
          className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 bg-[#ECE9F5] dark:bg-[#191625]"
        >
          <div className="flex items-center p-9 lg:p-11">
            <StageCopy service={service} side="before" />
          </div>
          <div className="flex items-center p-9 lg:p-11">
            <div className="w-full">
              <StageVisual service={service} side="before" />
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
  const { activeService, setActiveService } = useSimulator();
  const [mobileSide, setMobileSide] = useState<Side>("after");

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = serviceOrder[(i + dir + serviceOrder.length) % serviceOrder.length];
    setActiveService(next);
    document.getElementById(`ba-tab-${next}`)?.focus();
  };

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
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="THE GOGO SHIFT"
              headingId="ba-title"
              title={t.beforeAfter.title}
              description={t.beforeAfter.subtitle}
            />

            {/* Morphing 4-Craft Pill Rail */}
            <div
              role="tablist"
              aria-label={t.beforeAfter.tabsAria}
              className="grid grid-cols-2 gap-1.5 rounded-2xl border border-line bg-surface-raised p-1.5 sm:flex sm:flex-wrap sm:rounded-full"
            >
              {serviceOrder.map((key, i) => {
                const active = activeService === key;
                const Icon = SERVICE_ICONS[key];
                const dotColor = tones[serviceTone[key]].hex;
                return (
                  <button
                    suppressHydrationWarning
                    key={key}
                    id={`ba-tab-${key}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="ba-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveService(key)}
                    onKeyDown={(e) => onTabKeyDown(e, i)}
                    className={cn(
                      "relative z-0 inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-[13.5px] font-bold transition-colors sm:rounded-full",
                      focusRing,
                      active ? "text-white dark:text-[#1B1B1B]" : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="ba-active-craft"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-[#1B1B1B] shadow-md sm:rounded-full dark:bg-white"
                      />
                    )}
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: dotColor }} aria-hidden="true" />
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.beforeAfter.services[key].tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <div id="ba-panel" role="tabpanel" aria-labelledby={`ba-tab-${activeService}`}>
            {/* Desktop Split-Beam Interactive Canvas */}
            <div className="hidden lg:block">
              <CompareBeamStage service={activeService} />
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
                key={`${activeService}-${mobileSide}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                className={cn(
                  "space-y-6 rounded-[28px] border p-6",
                  mobileSide === "after"
                    ? "border-white/12 bg-[#13101F] text-white shadow-[0_24px_60px_rgba(19,16,31,0.3)]"
                    : "border-line bg-[#ECE9F5] dark:bg-[#191625]"
                )}
              >
                <StageCopy service={activeService} side={mobileSide} />
                <StageVisual service={activeService} side={mobileSide} />
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
