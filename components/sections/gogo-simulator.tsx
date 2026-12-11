"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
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
  MessageCircle,
  Palette,
  Pause,
  Play,
  Receipt,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { POST_STYLE, SAMPLE_WEEK } from "@/components/ui/post-type";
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
/* Chaos to order: invoices, a spreadsheet, unread chats and a quiet social    */
/* page slide together into one phone screen. Plays on a loop while in view;  */
/* pause it, or jump to before / after. Transform and opacity only.           */
/* ------------------------------------------------------------------------- */

const CHAOS = [
  { key: "invoices", icon: Receipt, x: -150, y: -80, r: -14, tone: "bg-[#FFF7D6] text-[#5C4A00] dark:bg-[#2A2410] dark:text-[#F5DD8A]" },
  { key: "sheet", icon: FileSpreadsheet, x: 146, y: -94, r: 9, tone: "bg-[#E6F6EA] text-[#0E5A24] dark:bg-[#0F2416] dark:text-[#8FE3A8]" },
  { key: "chat", icon: MessageCircle, x: -140, y: 86, r: 8, tone: "bg-[#F3ECFF] text-[#4B2E8F] dark:bg-[#1E1530] dark:text-[#CDBDF2]" },
  { key: "social", icon: Megaphone, x: 150, y: 76, r: -9, tone: "bg-[#FFE8ED] text-[#8A1F33] dark:bg-[#2A1218] dark:text-[#FFB3C2]" },
] as const;

function ChaosItem({
  item,
  label,
  progress,
  spread,
}: {
  item: (typeof CHAOS)[number];
  label: string;
  progress: MotionValue<number>;
  /** 1 on wide stages; smaller on phones so nothing is clipped. */
  spread: MotionValue<number>;
}) {
  const settle = () => Math.min(1, progress.get() / 0.7);
  const x = useTransform(() => item.x * spread.get() * (1 - settle()));
  const y = useTransform(() => item.y * (1 - settle()));
  const rotate = useTransform(progress, [0, 0.7], [item.r, 0]);
  const scale = useTransform(progress, [0, 0.7], [1, 0.45]);
  const opacity = useTransform(progress, [0, 0.5, 0.72], [1, 1, 0]);
  const Icon = item.icon;
  return (
    <motion.div
      style={{ x, y, rotate, scale, opacity }}
      className={cn(
        "absolute left-1/2 top-1/2 -ml-[75px] -mt-[28px] flex h-[56px] w-[150px] items-center gap-2 rounded-xl px-3 text-[13px] font-semibold leading-tight shadow-[0_10px_24px_rgba(24,24,27,0.12)] sm:-ml-[86px] sm:w-[172px]",
        item.tone
      )}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="line-clamp-2">{label}</span>
    </motion.div>
  );
}

function ChaosStage() {
  const { t, formatAmount } = useLocaleCurrency();
  const ba = t.beforeAfter;
  const s = ba.stage;
  const reduce = useReducedMotion();

  const progress = useMotionValue(0);
  const phoneOpacity = useTransform(progress, [0.55, 0.85], [0, 1]);
  const phoneScale = useTransform(progress, [0.55, 0.9], [0.86, 1]);
  const beforeCaption = useTransform(progress, [0.25, 0.5], [1, 0]);
  const afterCaption = useTransform(progress, [0.7, 0.9], [0, 1]);

  // Which end we're nearest, for the Before / After buttons
  const [side, setSide] = useState<Side>("before");
  useMotionValueEvent(progress, "change", (v) => {
    const next: Side = v > 0.6 ? "after" : "before";
    setSide((prev) => (prev === next ? prev : next));
  });

  // Keep the loose items inside the stage on narrow screens
  const boxRef = useRef<HTMLDivElement>(null);
  const spread = useMotionValue(1);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    // Items are 150px wide on phones, 172px from sm: keep a gap between the left
    // and right items and keep both inside the stage
    const ro = new ResizeObserver(([entry]) => {
      const half = entry.contentRect.width / 2;
      const itemHalf = window.matchMedia("(min-width: 640px)").matches ? 86 : 75;
      spread.set(Math.max(0.5, Math.min(1, (half - itemHalf - 8) / 150)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [spread]);

  // Loop: hold on the mess, gather into the phone, hold, scatter again. Only while
  // on screen and not paused. Reduced motion: the finished picture, no loop.
  const inView = useInView(boxRef, { amount: 0.35 });
  const [paused, setPaused] = useState(false);
  const playing = !reduce && !paused && inView;
  // The loop and the Before/After jump each keep their own handle, so stopping
  // the loop (on pause) never cancels the jump the visitor just asked for
  const loopAnim = useRef<AnimationPlaybackControls | null>(null);
  const jumpAnim = useRef<AnimationPlaybackControls | null>(null);

  useEffect(() => {
    if (reduce) {
      progress.set(1);
      return;
    }
    if (!playing) return;
    // A stopped animation can still call onComplete afterwards: ignore anything
    // that fires once this run of the loop has been cleaned up
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const toAfter = () => {
      loopAnim.current = animate(progress, 1, {
        duration: 0.6 + 1.6 * (1 - progress.get()),
        ease: "easeInOut",
        onComplete: () => {
          if (!cancelled) timer = setTimeout(toBefore, 2600);
        },
      });
    };
    const toBefore = () => {
      loopAnim.current = animate(progress, 0, {
        duration: 1.1,
        ease: "easeInOut",
        onComplete: () => {
          if (!cancelled) timer = setTimeout(toAfter, 1400);
        },
      });
    };
    timer = setTimeout(progress.get() > 0.99 ? toBefore : toAfter, progress.get() > 0.99 ? 1600 : 900);
    return () => {
      cancelled = true;
      loopAnim.current?.stop();
      loopAnim.current = null;
      if (timer) clearTimeout(timer);
    };
  }, [playing, reduce, progress]);

  const jumpTo = (target: Side) => {
    setPaused(true);
    loopAnim.current?.stop();
    jumpAnim.current?.stop();
    const value = target === "after" ? 1 : 0;
    if (reduce) progress.set(value);
    else jumpAnim.current = animate(progress, value, { duration: 0.7, ease: "easeInOut" });
  };

  return (
    <figure className="relative mx-auto w-full max-w-md">
      <div
        ref={boxRef}
        role="img"
        aria-label={s.stageAria}
        className="relative h-[300px] overflow-hidden rounded-[28px] border border-line bg-surface-raised sm:h-[320px]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(140,103,206,0.14),transparent_65%)]" />
        {CHAOS.map((item, i) => (
          <ChaosItem key={item.key} item={item} label={s.items[i]} progress={progress} spread={spread} />
        ))}
        {/* The settled phone screen */}
        <motion.div
          style={{ opacity: phoneOpacity, scale: phoneScale }}
          className="absolute left-1/2 top-1/2 w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-[30px] bg-[#18181B] p-2 shadow-[0_24px_60px_rgba(24,24,27,0.28)]"
        >
          <div className="rounded-[24px] bg-white p-4 text-[#18181B]">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold">{s.phoneTitle}</span>
              <span className="h-2 w-2 rounded-full bg-brand-green" aria-hidden="true" />
            </div>
            <dl className="mt-3 space-y-2.5">
              <div className="rounded-xl bg-[#F4F4F8] p-2.5">
                <dt className="text-[12px] text-[#52525B]">{s.todaysSales}</dt>
                <dd className="text-[17px] font-bold tabular-nums">{formatAmount(184500)}</dd>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F1EBFC] p-2.5">
                <dt className="text-[12px] text-[#4B2E8F]">{s.enquiries}</dt>
                <dd className="text-[15px] font-bold tabular-nums">{s.enquiriesValue}</dd>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#E4F5E8] p-2.5">
                <dt className="text-[12px] text-[#0E5A24]">{s.automated}</dt>
                <dd className="text-[13px] font-bold tabular-nums">{s.automatedValue}</dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>

      {/* Both captions share one grid cell, so the taller one sets the height */}
      <figcaption className="mt-3 grid text-center text-[15px] font-medium text-ink-muted">
        <motion.span style={{ opacity: beforeCaption }} className="[grid-area:1/1]">
          {s.captionBefore}
        </motion.span>
        <motion.span style={{ opacity: afterCaption }} className="text-ink [grid-area:1/1]">
          {s.caption}
        </motion.span>
      </figcaption>

      {/* Jump to either end (pauses the loop), or pause / play it */}
      <div className="mx-auto mt-4 flex w-full max-w-sm items-center gap-2">
        <div role="group" aria-label={ba.switchAria} className="grid flex-1 grid-cols-2 rounded-full bg-surface-sunken p-1">
          {(["before", "after"] as const).map((key) => (
            <button
              suppressHydrationWarning
              key={key}
              type="button"
              aria-pressed={side === key}
              onClick={() => jumpTo(key)}
              className={cn(
                "min-h-11 cursor-pointer rounded-full text-[15px] font-semibold transition-colors duration-200",
                focusRing,
                side === key
                  ? key === "before"
                    ? "bg-brand-pink text-[#18181B]"
                    : "bg-brand-green text-[#18181B]"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              {key === "before" ? ba.before : ba.after}
            </button>
          ))}
        </div>
        {!reduce && (
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => {
              // Stop on this frame, not after React re-renders
              if (!paused) loopAnim.current?.stop();
              setPaused((p) => !p);
            }}
            aria-pressed={paused}
            aria-label={paused ? s.play : s.pause}
            title={paused ? s.play : s.pause}
            className={cn(
              "flex h-[52px] w-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface-sunken text-ink transition-colors hover:bg-surface-raised hover:ring-1 hover:ring-line",
              focusRing
            )}
          >
            {paused ? <Play className="h-5 w-5" aria-hidden="true" /> : <Pause className="h-5 w-5" aria-hidden="true" />}
          </button>
        )}
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------------- */
/* Per-service text and visuals                                              */
/* ------------------------------------------------------------------------- */

function SideText({ service, side }: { service: ServiceKey; side: Side }) {
  const { t } = useLocaleCurrency();
  const c = t.beforeAfter.services[service];
  const before = side === "before";
  return (
    <div className="space-y-4">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold text-[#18181B]",
          before ? "bg-brand-pink" : "bg-brand-green"
        )}
      >
        {before ? (
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {before ? t.beforeAfter.withoutGogo : t.beforeAfter.withGogo}
      </span>
      <h3 className="text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[28px]">
        {before ? c.beforeTitle : c.afterTitle}
      </h3>
      <ul className="space-y-2.5">
        {(before ? c.beforePoints : c.afterPoints).map((pt) => (
          <li key={pt} className="flex items-start gap-2.5 text-base text-ink-muted">
            {before ? (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-pink-text" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green-text" aria-hidden="true" />
            )}
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SideVisual({ service, side }: { service: ServiceKey; side: Side }) {
  const { t, formatAmount } = useLocaleCurrency();
  const v = t.beforeAfter.visuals;
  const card = "rounded-2xl border border-line bg-surface-raised p-4";

  if (service === "ai") {
    return side === "before" ? (
      <ul className="space-y-2.5" aria-hidden="true">
        {v.ai.tasks.map((task) => (
          <li key={task.label} className={cn(card, "flex items-center justify-between gap-3")}>
            <span className="text-[15px] text-ink">{task.label}</span>
            <span className="shrink-0 rounded-full bg-tint-pink px-2.5 py-0.5 text-[13px] font-semibold text-brand-pink-text">
              {task.time}
            </span>
          </li>
        ))}
      </ul>
    ) : (
      <div className={cn(card, "space-y-4")} aria-hidden="true">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {v.ai.flow.map((step, i) => (
            <li key={step} className="relative flex items-center">
              <span
                className={cn(
                  "flex min-h-14 w-full items-center justify-center rounded-xl px-2 text-center text-[13px] font-semibold leading-tight",
                  i === 1 ? "bg-brand-purple-strong text-white" : "bg-tint-purple text-ink"
                )}
              >
                {step}
              </span>
              {i < v.ai.flow.length - 1 && (
                <ArrowRight className="absolute -right-2.5 hidden h-4 w-4 rounded-full bg-surface-raised text-brand-purple-text sm:block" />
              )}
            </li>
          ))}
        </ol>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-tint-green px-3 py-1 text-[13px] font-semibold text-brand-green-text">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {v.ai.flowNote}
        </span>
      </div>
    );
  }

  if (service === "software") {
    return side === "before" ? (
      <div className="relative h-44" aria-hidden="true">
        {[
          { label: v.software.files[0], icon: FileSpreadsheet, cls: "left-0 top-2 -rotate-6" },
          { label: v.software.files[1], icon: FileSpreadsheet, cls: "right-2 top-0 rotate-6" },
          { label: v.software.files[2], icon: Globe, cls: "left-8 bottom-1 rotate-3" },
        ].map((f) => (
          <span
            key={f.label}
            className={cn(
              card,
              "absolute inline-flex items-center gap-2 border-dashed text-[14px] font-medium text-ink-muted",
              f.cls
            )}
          >
            <f.icon className="h-4 w-4" />
            {f.label}
          </span>
        ))}
      </div>
    ) : (
      <div className="grid grid-cols-2 gap-3" aria-hidden="true">
        <div className={card}>
          <p className="text-[13px] text-ink-muted">{v.software.sales}</p>
          <p className="mt-1 text-xl font-bold tabular-nums text-ink">{formatAmount(1284500)}</p>
        </div>
        <div className={card}>
          <p className="text-[13px] text-ink-muted">{v.software.owed}</p>
          <p className="mt-1 text-xl font-bold tabular-nums text-ink">{formatAmount(62000)}</p>
        </div>
        <div className={cn(card, "col-span-2 flex items-center gap-2 border-transparent bg-tint-green text-[15px] font-semibold text-brand-green-text")}>
          <Globe className="h-4 w-4 shrink-0" />
          {v.software.enquiry}
        </div>
        <div className={cn(card, "col-span-2 border-transparent bg-tint-yellow text-[15px] font-semibold text-brand-yellow-text")}>
          {v.software.lowStock}
        </div>
      </div>
    );
  }

  if (service === "marketing") {
    const m = t.whatWeFix.marketing;
    return side === "before" ? (
      <div className={cn(card, "space-y-3 border-dashed")} aria-hidden="true">
        <div className="grid grid-cols-7 gap-1.5">
          {m.days.map((d) => (
            <div key={d} className="space-y-1.5 text-center">
              <p className="text-[12px] font-medium text-ink-muted">{d}</p>
              <span className="block h-12 rounded-lg border border-dashed border-line" />
            </div>
          ))}
        </div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-tint-pink px-3 py-1 text-[13px] font-semibold text-brand-pink-text">
          <AlertTriangle className="h-3.5 w-3.5" />
          {v.marketing.lastPost}
        </p>
      </div>
    ) : (
      <div className={cn(card, "space-y-3")} aria-hidden="true">
        <div className="grid grid-cols-7 gap-1.5">
          {m.days.map((d, i) => {
            const post = SAMPLE_WEEK.find((p) => p.day === i);
            const style = post ? POST_STYLE[post.type] : null;
            return (
              <div key={d} className="space-y-1.5 text-center">
                <p className="text-[12px] font-medium text-ink-muted">{d}</p>
                <span
                  className={cn("flex h-12 items-center justify-center rounded-lg", style ? style.cls : "bg-surface-sunken")}
                >
                  {style && <style.icon className="h-4 w-4" />}
                </span>
              </div>
            );
          })}
        </div>
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          {SAMPLE_WEEK.map(({ type }) => {
            const Icon = POST_STYLE[type].icon;
            return (
              <li key={type} className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted">
                <Icon className="h-3.5 w-3.5" />
                {m.postTypes[type]}
              </li>
            );
          })}
        </ul>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-tint-green px-3 py-1 text-[13px] font-semibold text-brand-green-text">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {v.marketing.planned}
        </p>
      </div>
    );
  }

  // branding
  const initials = t.whatWeFix.brand.name.slice(0, 2).toUpperCase();
  return side === "before" ? (
    <div className={cn(card, "space-y-3 border-dashed")} aria-hidden="true">
      <div className="flex gap-3">
        {["#9CA3AF", "#60A5FA", "#F97316"].map((c, i) => (
          <span
            key={c}
            className={cn("flex h-12 w-12 items-center justify-center text-[13px] font-bold text-white", i === 0 ? "rounded-full" : i === 1 ? "rounded-md" : "rotate-12 rounded-xl")}
            style={{ backgroundColor: c }}
          >
            {initials}
          </span>
        ))}
      </div>
      <p className="text-[14px] text-ink-muted">{v.branding.threeLogos}</p>
    </div>
  ) : (
    <div className={cn(card, "space-y-3")} aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-purple-strong text-[15px] font-bold text-white">
          {initials}
        </span>
        <span className="text-[15px] font-bold text-ink">{v.branding.brandKit}</span>
      </div>
      <div className="flex gap-2">
        {["#7A54BE", "#FBCA00", "#FC5A78", "#18181B"].map((c) => (
          <span key={c} className="h-7 w-7 rounded-full ring-1 ring-black/10" style={{ backgroundColor: c }} />
        ))}
      </div>
      <ul className="flex flex-wrap gap-2">
        {v.branding.kitItems.map((k) => (
          <li key={k} className="rounded-full bg-tint-yellow px-3 py-1 text-[13px] font-medium text-ink">
            {k}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Desktop: drag slider                                                       */
/* ------------------------------------------------------------------------- */

const SNAPS = [0, 50, 100];

function CompareSlider({ service }: { service: ServiceKey }) {
  const { t } = useLocaleCurrency();
  const stageRef = useRef<HTMLDivElement>(null);
  const split = useMotionValue(50); // % of width showing "before"
  const [value, setValue] = useState(50);
  const [dragging, setDragging] = useState(false);
  const reduce = useReducedMotion();
  useMotionValueEvent(split, "change", (v) => setValue(Math.round(v)));

  const clip = useTransform(split, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useMotionTemplate`${split}%`;

  const setTo = useCallback(
    (v: number, smooth = true) => {
      const next = Math.max(0, Math.min(100, v));
      if (smooth && !reduce) animate(split, next, { duration: 0.22, ease: "easeOut" });
      else split.set(next);
    },
    [split, reduce]
  );

  const fromPointer = (clientX: number) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    split.set(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    fromPointer(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) fromPointer(e.clientX);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    // Rest on a clean position: full before, both halves, or full after
    const v = split.get();
    setTo(SNAPS.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const v = split.get();
    const keys: Record<string, number> = {
      ArrowLeft: v - 10,
      ArrowDown: v - 10,
      ArrowRight: v + 10,
      ArrowUp: v + 10,
      PageDown: v - 50,
      PageUp: v + 50,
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
        className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[32px] border border-line shadow-[0_24px_70px_rgba(24,24,27,0.08)]"
      >
        {/* After (base layer, in the service colour): text on the right half, visual on the left */}
        <div className={cn("grid min-h-[420px] grid-cols-2", tones[serviceTone[service]].card)}>
          <div className="flex items-center p-10">
            <div className="w-full">
              <SideVisual service={service} side="after" />
            </div>
          </div>
          <div className="flex items-center p-10">
            <SideText service={service} side="after" />
          </div>
        </div>

        {/* Before (clipped overlay): text on the left half, visual on the right */}
        <motion.div
          style={{ clipPath: clip }}
          className="pointer-events-none absolute inset-0 grid grid-cols-2 bg-[#EFEFF5] dark:bg-[#0A0A10]"
        >
          <div className="flex items-center p-10">
            <SideText service={service} side="before" />
          </div>
          <div className="flex items-center p-10 opacity-95">
            <div className="w-full">
              <SideVisual service={service} side="before" />
            </div>
          </div>
        </motion.div>

        {/* Divider and handle */}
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
          className="absolute inset-y-0 z-20 flex w-12 -translate-x-1/2 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
        >
          <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-brand-purple via-ink to-brand-yellow" />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#18181B] text-white shadow-[0_12px_32px_rgba(24,24,27,0.35)] ring-4 ring-white dark:ring-[#14141E]">
            <GripVertical className="h-5 w-5" aria-hidden="true" />
          </span>
        </motion.div>
      </div>

      {/* Real buttons under the slider */}
      <div className="mt-4 flex items-center justify-between gap-3">
        {snapButtons.map((b, i) => (
          <button
            suppressHydrationWarning
            key={b.label}
            type="button"
            onClick={() => setTo(b.v)}
            aria-pressed={value === b.v}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-[15px] font-semibold transition-colors",
              focusRing,
              value === b.v ? "bg-[#18181B] text-white dark:bg-white dark:text-[#060609]" : "text-ink hover:bg-surface-sunken",
              i === 0 && "text-left",
              i === 2 && "text-right"
            )}
          >
            {i === 0 && "← "}
            {b.label}
            {i === 2 && " →"}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-[13px] text-ink-muted">{t.beforeAfter.hintDesktop}</p>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Section                                                                    */
/* ------------------------------------------------------------------------- */

function SideSwitch({
  value,
  onChange,
  idPrefix,
  controls,
}: {
  value: Side;
  onChange: (s: Side) => void;
  idPrefix: string;
  controls: string;
}) {
  const { t } = useLocaleCurrency();
  return (
    <div
      role="tablist"
      aria-label={t.beforeAfter.switchAria}
      className="mx-auto grid w-full max-w-sm grid-cols-2 rounded-full bg-surface-sunken p-1"
    >
      {(["before", "after"] as const).map((s) => (
        <button
          suppressHydrationWarning
          key={s}
          type="button"
          role="tab"
          id={`${idPrefix}-${s}`}
          aria-selected={value === s}
          aria-controls={controls}
          onClick={() => onChange(s)}
          className={cn(
            "min-h-12 cursor-pointer rounded-full text-[15px] font-semibold transition-colors duration-200",
            focusRing,
            value === s
              ? s === "before"
                ? "bg-brand-pink text-[#18181B]"
                : "bg-brand-green text-[#18181B]"
              : "text-ink-muted"
          )}
        >
          {s === "before" ? t.beforeAfter.before : t.beforeAfter.after}
        </button>
      ))}
    </div>
  );
}

export function GogoSimulatorSection() {
  const { t } = useLocaleCurrency();
  const { activeService, setActiveService } = useSimulator();
  const [side, setSide] = useState<Side>("before");

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = serviceOrder[(i + dir + serviceOrder.length) % serviceOrder.length];
    setActiveService(next);
    document.getElementById(`ba-tab-${next}`)?.focus();
  };

  const onSwipeEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -50) setSide("after");
    else if (info.offset.x > 50) setSide("before");
  };

  const activeTone = tones[serviceTone[activeService]];

  return (
    <section
      id={sectionIds.beforeAfter}
      aria-labelledby="ba-title"
      className="relative bg-transparent pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Old links used #simulator */}
      <span id="simulator" className="absolute top-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader headingId="ba-title" title={t.beforeAfter.title} description={t.beforeAfter.subtitle} />
          </div>
          <div className="lg:col-span-6">
            <div id="ba-stage">
              <ChaosStage />
            </div>
            <p className="mt-2 text-center text-[13px] text-ink-muted">{t.beforeAfter.exampleFigures}</p>
          </div>
        </div>

        {/* The four services */}
        <div
          role="tablist"
          aria-label={t.beforeAfter.tabsAria}
          className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:mx-auto lg:max-w-4xl"
        >
          {serviceOrder.map((key, i) => {
            const active = activeService === key;
            const Icon = SERVICE_ICONS[key];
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
                  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl px-3 text-[15px] font-semibold leading-tight transition-colors duration-200",
                  focusRing,
                  active
                    ? cn(tones[serviceTone[key]].tile, "shadow-[0_10px_24px_rgba(24,24,27,0.16)]")
                    : cn(tones[serviceTone[key]].card, "text-ink ring-1", tones[serviceTone[key]].ring, "hover:brightness-[0.97]")
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {t.beforeAfter.services[key].tab}
              </button>
            );
          })}
        </div>

        <div id="ba-panel" role="tabpanel" aria-labelledby={`ba-tab-${activeService}`} className="mt-8">
          {/* Desktop: drag slider */}
          <div className="hidden lg:block">
            <CompareSlider service={activeService} />
          </div>

          {/* Phones and tablets: one side at a time; swipe or use the switch */}
          <div className="lg:hidden">
            <div className="mb-5">
              <SideSwitch value={side} onChange={setSide} idPrefix="ba-side" controls="ba-panel-mobile" />
            </div>
            <div id="ba-panel-mobile" aria-labelledby={`ba-side-${side}`} className="overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeService}-${side}`}
                  initial={{ opacity: 0, x: side === "after" ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.22, ease: "easeOut" } }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={onSwipeEnd}
                  className={cn(
                    "touch-pan-y space-y-6 rounded-[28px] border border-line p-5 sm:p-8",
                    side === "before" ? "bg-[#EFEFF5] dark:bg-[#0A0A10]" : activeTone.card
                  )}
                >
                  <SideText service={activeService} side={side} />
                  <SideVisual service={activeService} side={side} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <p className="mt-3 text-center text-[13px] text-ink-muted">{t.beforeAfter.exampleFigures}</p>
        </div>
      </div>
    </section>
  );
}
