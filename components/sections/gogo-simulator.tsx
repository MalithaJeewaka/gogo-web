"use client";

import React, { useCallback, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AlertTriangle,
  Asterisk,
  CheckCircle2,
  Globe,
  GripVertical,
  Link2,
  MoveHorizontal,
  Palette,
  ShieldCheck,
  Sparkles,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Ai3dCore } from "@/components/ui/ai-3d-core";
import LaserFlow from "@/components/ui/LaserFlow";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useSimulator, type ServiceKey } from "@/components/layout/simulator-context";
import { useTheme } from "@/components/layout/theme-context";
import { cn } from "@/lib/utils";

const serviceStyles: Record<
  ServiceKey,
  {
    bg: string;
    text: string;
    accentText: string;
    laserColor: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  web: {
    bg: "bg-[#FBCA00]",
    text: "text-[#18181B]",
    accentText: "text-[#FBCA00]",
    laserColor: "#F59E0B",
    icon: Link2,
  },
  ai: {
    bg: "bg-[#8C67CE]",
    text: "text-white",
    accentText: "text-[#B79CF0]",
    laserColor: "#7C3AED",
    icon: Sparkles,
  },
  software: {
    bg: "bg-[#15AD41]",
    text: "text-white",
    accentText: "text-[#15AD41]",
    laserColor: "#15AD41",
    icon: Terminal,
  },
  branding: {
    bg: "bg-[#FC5A78]",
    text: "text-white",
    accentText: "text-[#FC5A78]",
    laserColor: "#F43F5E",
    icon: Asterisk,
  },
};

function WithoutGogoStage({ service }: { service: ServiceKey }) {
  const { t } = useLocaleCurrency();
  const copy = t.simulator.services[service];

  return (
    <div className="h-full min-h-[430px] rounded-[32px] bg-[#EFEFF5] dark:bg-[#0A0A10] px-8 py-8 sm:px-14 sm:py-10 select-none flex flex-col justify-between">
      {/* Top Status Bar (Mirrors WithGogoStage) */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FC5A78] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
          <AlertTriangle className="h-3 w-3" />
          {t.simulator.withoutLabel}
        </span>
        <span className="font-mono text-[11px] font-semibold text-zinc-400">
          LEGACY WORKFLOW
        </span>
      </div>

      {/* Central Visual + Aligned Metrics */}
      <div className="my-6 grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-2xl font-bold tracking-tight text-zinc-300 sm:text-3xl leading-tight">
            {copy.withoutTitle}
          </h3>
          <ul className="space-y-2.5">
            {copy.withoutPoints.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5 text-sm text-zinc-400">
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#FC5A78]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          {service === "web" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-dashed border-zinc-300 bg-white/65 p-4">
                <span className="font-mono text-xs text-zinc-500 line-through">
                  old-site.com/home.html · 4.8s
                </span>
                <span className="rounded-full bg-[#FC5A78]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FC5A78]">
                  SLOW
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono text-xs text-zinc-500">
                <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/55 p-4">
                  Mobile layout clipped
                </div>
                <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/55 p-4">
                  Manual email inquiries
                </div>
              </div>
            </div>
          )}

          {service === "ai" && (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/65 p-8 text-center">
              <AlertTriangle className="mx-auto h-10 w-10 text-[#FC5A78]" />
              <p className="mt-3 font-mono text-sm font-semibold text-zinc-300">
                27 Unread DMs · 18 Unentered Bills
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Manual entry &amp; missed after-hours leads
              </p>
            </div>
          )}

          {service === "software" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/65 p-4 text-zinc-400">
                  Stock_Final_v4.xlsx
                </div>
                <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/65 p-4 text-zinc-400">
                  Paper Receipt #402
                </div>
              </div>
              <div className="rounded-2xl bg-[#FC5A78]/15 px-4 py-3.5 text-center font-mono text-xs font-semibold text-[#FDA4AF]">
                14 Stock Discrepancies · Unreconciled Cash
              </div>
            </div>
          )}

          {service === "branding" && (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/65 p-8 text-center space-y-3">
              <p className="font-mono text-sm font-semibold text-zinc-400">
                Mismatched Flyers · Low Recall
              </p>
              <div className="flex justify-center gap-2.5 opacity-60">
                {["#9CA3AF", "#D1D5DB", "#E5E7EB", "#CBD5E1"].map((c) => (
                  <span
                    key={c}
                    className="h-6 w-6 rounded-full"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Metric Strip (Mirrors WithGogoStage) */}
      <div className="flex items-center justify-between pt-2">
        <div className="inline-flex items-baseline gap-3 rounded-2xl bg-white/75 px-5 py-2.5">
          <span className="text-xs font-medium text-zinc-500">
            {copy.withoutMetricLabel}
          </span>
          <span className="font-mono text-xl font-bold text-[#FC5A78]">
            {copy.withoutMetricValue}
          </span>
        </div>
        <span className="font-mono text-[11px] text-zinc-400">FRAGMENTED</span>
      </div>
    </div>
  );
}

function WithGogoStage({ service }: { service: ServiceKey }) {
  const { t, formatAmount } = useLocaleCurrency();
  const copy = t.simulator.services[service];
  const style = serviceStyles[service];
  const ServiceIcon = style.icon;

  return (
    <div className="h-full min-h-[430px] rounded-[32px] bg-[#0F0F16] px-8 py-8 sm:px-14 sm:py-10 select-none flex flex-col justify-between">
      {/* Top Status Bar */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold text-[#B79CF0]">
          GOGO UNIFIED SYSTEM
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15AD41] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
          <CheckCircle2 className="h-3 w-3" />
          {t.simulator.withLabel}
        </span>
      </div>

      {/* Central Visual + Aligned Metrics */}
      <div className="my-6 grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-start gap-2.5">
            <span
              className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${style.bg} ${style.text}`}
            >
              <ServiceIcon className="h-4 w-4" />
            </span>
            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl leading-tight">
              {copy.withTitle}
            </h3>
          </div>
          <ul className="space-y-2.5">
            {copy.withPoints.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5 text-sm text-zinc-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15AD41]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          {service === "web" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-[#171722] p-4 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-[#FBCA00]" />
                  <span className="font-mono text-xs font-semibold text-white">
                    store.ceylonbrand.lk · 0.4s
                  </span>
                </div>
                <span className="rounded-full bg-[#15AD41]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#15AD41]">
                  99 SCORE
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#171722] p-4 shadow-xs">
                  <span className="text-[11px] text-zinc-500">Live Cart Orders</span>
                  <p className="mt-1 font-mono text-xl font-bold text-white">
                    {formatAmount(284500)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#171722] p-4 shadow-xs">
                  <span className="text-[11px] text-zinc-500">WhatsApp Leads</span>
                  <p className="mt-1 font-mono text-xl font-bold text-[#15AD41]">
                    +42 Synced
                  </p>
                </div>
              </div>
            </div>
          )}

          {service === "ai" && (
            <div className="space-y-3">
              <Ai3dCore accentHex={0x8c67ce} className="h-[165px] sm:h-[180px]" />
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#171722] p-3.5 shadow-xs text-xs">
                <span className="font-medium text-white">
                  Voice: &ldquo;Colombo stock check&rdquo; → 14 SKUs verified
                </span>
                <span className="rounded-full bg-[#8C67CE]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#B79CF0]">
                  &lt; 2s
                </span>
              </div>
            </div>
          )}

          {service === "software" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#171722] p-4 shadow-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>Live Revenue</span>
                    <TrendingUp className="h-3.5 w-3.5 text-[#15AD41]" />
                  </div>
                  <p className="mt-1.5 font-mono text-xl font-bold text-white">
                    {formatAmount(842500)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#171722] p-4 shadow-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>Net Profit</span>
                    <ShieldCheck className="h-3.5 w-3.5 text-[#B79CF0]" />
                  </div>
                  <p className="mt-1.5 font-mono text-xl font-bold text-[#15AD41]">
                    {formatAmount(186400)}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#171722] px-4 py-3.5 shadow-xs text-xs">
                <span className="font-medium text-white">
                  POS → Warehouse → General Ledger
                </span>
                <span className="font-mono font-semibold text-[#15AD41]">
                  99.4% SYNCED
                </span>
              </div>
            </div>
          )}

          {service === "branding" && (
            <div className="rounded-2xl bg-[#18181B] p-6 sm:p-7 text-white shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#FBCA00]">
                  Brand System v1.0
                </span>
                <Palette className="h-4 w-4 text-[#FC5A78]" />
              </div>
              <p className="mt-3 text-lg font-bold tracking-tight">
                Cohesive Luxury Visual Identity
              </p>
              <div className="mt-4 flex gap-2.5">
                {["#8C67CE", "#FBCA00", "#15AD41", "#FC5A78", "#FFFFFF"].map(
                  (hex) => (
                    <span
                      key={hex}
                      className="h-6 w-6 rounded-full"
                      style={{ backgroundColor: hex }}
                    />
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Metric Strip */}
      <div className="flex items-center justify-between pt-2">
        <div className="inline-flex items-baseline gap-3 rounded-2xl bg-[#171722] px-5 py-2.5 shadow-xs">
          <span className="text-xs font-medium text-zinc-500">
            {copy.withMetricLabel}
          </span>
          <span className={cn("font-mono text-xl font-bold", style.accentText)}>
            {copy.withMetricValue}
          </span>
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#15AD41]">
          UNIFIED
        </span>
      </div>
    </div>
  );
}

export function GogoSimulatorSection() {
  const { t } = useLocaleCurrency();
  const { activeService, setActiveService } = useSimulator();
  const { theme } = useTheme();
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const surfaceCardRef = useRef<HTMLDivElement>(null);

  // GPU-accelerated spring motion value (50% default center split)
  const rawSplit = useMotionValue(50);
  const smoothSplit = useSpring(rawSplit, {
    stiffness: 280,
    damping: 32,
    mass: 0.4,
  });

  const rightClipPct = useTransform(smoothSplit, (v) => 100 - v);
  const clipPath = useMotionTemplate`inset(0 ${rightClipPct}% 0 0)`;
  const dividerLeft = useMotionTemplate`${smoothSplit}%`;

  const isInsideStage = useCallback(
    (clientX: number, clientY: number): boolean => {
      const el = stageRef.current;
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      );
    },
    []
  );

  const updateSplitFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();

      // If pointer sweeps/drags beyond the container edges, return separator to center (50%)
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        rawSplit.set(50);
        return;
      }

      // Map active sweep inside the outer safe margin directly to 0%..100%
      // so both sides can be revealed 100% cleanly before leaving the card edges
      const edgeGutter = Math.min(48, rect.width * 0.08);
      const activeWidth = Math.max(rect.width - edgeGutter * 2, 1);
      const raw = ((clientX - (rect.left + edgeGutter)) / activeWidth) * 100;
      const clamped = Math.min(100, Math.max(0, raw));
      rawSplit.set(clamped);
      setHasInteracted(true);
    },
    [rawSplit]
  );

  // Effortless cursor sweep inside stage + bounded drag support
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" || isDragging) {
      updateSplitFromPointer(e.clientX, e.clientY);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    if (e.pointerType !== "mouse") {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    updateSplitFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (!isInsideStage(e.clientX, e.clientY)) {
        rawSplit.set(50);
      }
    }
  };

  const handlePointerLeave = () => {
    setIsDragging(false);
    rawSplit.set(50);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const current = rawSplit.get();
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      rawSplit.set(Math.max(0, current - 8));
      setHasInteracted(true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rawSplit.set(Math.min(100, current + 8));
      setHasInteracted(true);
    }
  };

  return (
    <section
      id="simulator"
      className="relative overflow-hidden bg-[#060609] pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      {/* Section-wide LaserFlow: gradual top & bottom fade into #060609 */}
      <div className="laser-seamless-mask pointer-events-none absolute inset-0 z-0">
        <LaserFlow
          surfaceRef={surfaceCardRef}
          beamPosition={0.7}
          color={serviceStyles[activeService].laserColor}
          intensity={theme === "light" ? 1.1 : 2}
          beamWidth={1.5}
          flare={theme === "light" ? 1.1 : 1.5}
          spread={1.6}
          spill={theme === "light" ? 0.85 : 1.15}
          fog={theme === "light" ? 0.16 : 0.3}
          dust={theme === "light" ? 1.1 : 1.6}
          streaks={1.5}
          pulse={1.5}
          speed={1.5}
          revealImage="/references/Cover.webp"
          revealRadius={220}
          revealOpacity={0.3}
          theme={theme}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-40 bg-gradient-to-b from-[#FAFAFC] via-[#FAFAFC]/60 dark:from-[#060609] dark:via-[#060609]/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 bg-gradient-to-t from-[#FAFAFC] via-[#FAFAFC]/60 dark:from-[#060609] dark:via-[#060609]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.simulator.eyebrow}
          title={t.simulator.title}
          description={t.simulator.subtitle}
          align="center"
        />

        {/* 4 Color-Coded Service Selector Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {(["web", "ai", "software", "branding"] as ServiceKey[]).map((key) => {
            const sStyle = serviceStyles[key];
            const Icon = sStyle.icon;
            const active = activeService === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveService(key)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all cursor-pointer",
                  active
                    ? `${sStyle.bg} ${sStyle.text} shadow-[0_12px_30px_rgba(24,24,27,0.14)] scale-105`
                    : "bg-[#0F0F16] text-zinc-300 hover:bg-[#1C1C28]"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{t.simulator.services[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Width LaserFlow Arena Connecting Directly Onto Split-Screen Surface */}
      <div className="relative mt-10 pb-12 sm:pb-16">
        {/* Cursor-Sweep & Draggable Split-Screen Comparison Stage */}
        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-12 lg:px-16">
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerLeave}
            onPointerLeave={handlePointerLeave}
            className="relative rounded-[32px] cursor-ew-resize touch-pan-y"
          >
            {/* Inner Clipped Cards Container (LaserFlow landing surface) */}
            <div
              ref={surfaceCardRef}
              className="relative overflow-hidden rounded-[32px] shadow-[0_24px_70px_rgba(24,24,27,0.09)]"
            >
              {/* Right Side (Base): With GOGO */}
              <WithGogoStage service={activeService} />

              {/* Left Side (Clipped Overlay): Without GOGO */}
              <motion.div
                className="pointer-events-none absolute inset-0 z-10 will-change-[clip-path]"
                style={{ clipPath }}
              >
                <WithoutGogoStage service={activeService} />
              </motion.div>
            </div>

            {/* Draggable / Cursor-Sweep Vertical Separator (unclipped handle at 0% & 100%) */}
            <motion.div
              role="slider"
              tabIndex={0}
              aria-label="Sweep cursor or drag divider to compare Without GOGO vs With GOGO"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={50}
              onKeyDown={handleKeyDown}
              style={{ left: dividerLeft }}
              className="absolute inset-y-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center touch-none focus:outline-none"
            >
              <div className="h-full w-[3px] rounded-full bg-gradient-to-b from-[#8C67CE] via-[#18181B] to-[#FBCA00] shadow-[0_0_16px_rgba(24,24,27,0.35)]" />

              <motion.div
                animate={
                  !hasInteracted
                    ? { scale: [1, 1.08, 1] }
                    : { scale: isDragging ? 1.12 : 1 }
                }
                transition={
                  !hasInteracted
                    ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.15 }
                }
                className="absolute top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-[#18181B] text-white shadow-[0_12px_32px_rgba(24,24,27,0.35)] ring-4 ring-white"
              >
                <GripVertical className="h-5 w-5" />
              </motion.div>

              {!hasInteracted && (
                <div className="pointer-events-none absolute top-[calc(50%+38px)] whitespace-nowrap rounded-full bg-[#18181B] px-3.5 py-1 text-[10px] font-semibold text-white shadow-md flex items-center gap-1.5">
                  <MoveHorizontal className="h-3 w-3 text-[#FBCA00]" />
                  Sweep or Drag
                </div>
              )}
            </motion.div>
          </div>

          {/* Quick Snap Controls */}
          <div className="mt-5 flex items-center justify-between px-2 text-xs text-zinc-500">
            <button
              type="button"
              onClick={() => {
                rawSplit.set(100);
                setHasInteracted(true);
              }}
              className="font-semibold text-[#FC5A78] hover:underline cursor-pointer"
            >
              ← {t.simulator.withoutLabel}
            </button>
            <button
              type="button"
              onClick={() => {
                rawSplit.set(50);
                setHasInteracted(true);
              }}
              className="font-mono text-[11px] text-zinc-500 hover:text-white cursor-pointer"
            >
              50 / 50 Split
            </button>
            <button
              type="button"
              onClick={() => {
                rawSplit.set(0);
                setHasInteracted(true);
              }}
              className="font-semibold text-[#15AD41] hover:underline cursor-pointer"
            >
              {t.simulator.withLabel} →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
