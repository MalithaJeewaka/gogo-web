"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Check,
  CodeXml,
  Earth,
  Layers,
  Megaphone,
  MessagesSquare,
  Palette,
  Receipt,
  SlidersHorizontal,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Mascot } from "@/components/ui/mascot";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { serviceOrder, serviceTone, tones, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";
const panel = "rounded-2xl bg-surface-raised p-4 ring-1 ring-black/[0.04] dark:ring-white/[0.06]";

const REASONS: { icon: React.ComponentType<{ className?: string }>; tone: Tone }[] = [
  { icon: Layers, tone: "purple" },
  { icon: MessagesSquare, tone: "green" },
  { icon: SlidersHorizontal, tone: "pink" },
  { icon: Receipt, tone: "yellow" },
  { icon: Earth, tone: "purple" },
];

/* --- One picture per reason ---------------------------------------------------- */

const SERVICE_ICONS = [Bot, CodeXml, Megaphone, Palette];
const CORNERS = [
  "left-0 top-0",
  "right-0 top-0",
  "left-0 bottom-0",
  "right-0 bottom-0",
];
const FROM = [
  { x: -24, y: -16 },
  { x: 24, y: -16 },
  { x: -24, y: 16 },
  { x: 24, y: 16 },
];

function OneTeamVisual() {
  const { t } = useLocaleCurrency();
  return (
    <div className="relative mx-auto h-56 w-full max-w-sm" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {[
          [18, 12],
          [82, 12],
          [18, 88],
          [82, 88],
        ].map(([x, y]) => (
          <line key={`${x}-${y}`} x1={x} y1={y} x2="50" y2="50" stroke="#8C67CE" strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {serviceOrder.map((key, i) => {
        const Icon = SERVICE_ICONS[i];
        return (
          <motion.span
            key={key}
            initial={{ opacity: 0, ...FROM[i] }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
            className={cn(
              "absolute inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold shadow-sm",
              tones[serviceTone[key]].tile,
              CORNERS[i]
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {t.hero.chips[i]}
          </motion.span>
        );
      })}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.35, ease: "easeOut" }}
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-purple-strong text-xl font-bold text-white shadow-[0_12px_30px_rgba(122,84,190,0.4)] ring-4 ring-surface-raised">
          GO
        </span>
        <span className="rounded-full bg-surface-raised px-2.5 py-0.5 text-[13px] font-semibold text-ink shadow-sm">
          {t.whyUs.oneTeam.center}
        </span>
      </motion.div>
    </div>
  );
}

function DirectVisual() {
  const { t } = useLocaleCurrency();
  const d = t.whyUs.direct;
  const reduce = useReducedMotion();
  // 0: question, 1: typing, 2: answer (straight to the answer under reduced motion)
  const [played, setPlayed] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const a = setTimeout(() => setPlayed(1), 500);
    const b = setTimeout(() => setPlayed(2), 1400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [reduce]);
  const stage = reduce ? 2 : played;
  return (
    <div className={cn(panel, "mx-auto w-full max-w-sm space-y-3")} aria-hidden="true">
      <div className="flex flex-col items-end gap-1">
        <span className="text-[12px] font-semibold text-ink-muted">{d.you}</span>
        <p className="max-w-[85%] rounded-2xl rounded-tr-md bg-tint-green px-3.5 py-2 text-[15px] text-ink">{d.q}</p>
      </div>
      <div className="flex items-end gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-purple-strong text-[12px] font-bold text-white">
          GO
        </span>
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-ink-muted">{d.builder}</span>
          <AnimatePresence mode="wait" initial={false}>
            {stage < 2 ? (
              <motion.span
                key="typing"
                initial={{ opacity: 0 }}
                animate={{ opacity: stage === 1 ? 1 : 0 }}
                exit={{ opacity: 0 }}
                className="flex h-9 w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-surface-sunken"
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-ink-muted"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </motion.span>
            ) : (
              <motion.p
                key="answer"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl rounded-bl-md bg-brand-purple-strong px-3.5 py-2 text-[15px] text-white"
              >
                {d.a}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
      {stage === 2 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: reduce ? 0 : 0.2 }}
          className="ml-10 flex items-center gap-2 rounded-xl bg-tint-green px-3 py-2 text-[13px] font-semibold text-brand-green-text"
        >
          <Check className="h-4 w-4" />
          <span className="h-2 flex-1 rounded-full bg-[#15AD41]/30" />
          <span className="h-6 w-14 rounded-md bg-[#0E7A3A]" />
        </motion.div>
      )}
    </div>
  );
}

const MODULE_TONES: Tone[] = ["green", "purple", "green", "pink", "yellow"];

function FlexibleVisual() {
  const { t } = useLocaleCurrency();
  const f = t.whyUs.flexible;
  const [on, setOn] = useState([true, true, false, false, false]);
  const count = on.filter(Boolean).length;
  return (
    <div className={cn(panel, "mx-auto w-full max-w-sm space-y-4")}>
      <div className="flex flex-wrap gap-2">
        {f.modules.map((m, i) => (
          <button
            suppressHydrationWarning
            key={m}
            type="button"
            aria-pressed={on[i]}
            onClick={() => setOn((prev) => prev.map((v, j) => (j === i ? !v : v)))}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[14px] font-semibold transition-colors",
              focusRing,
              on[i] ? tones[MODULE_TONES[i]].tile : "bg-surface-sunken text-ink-muted ring-1 ring-line hover:text-ink"
            )}
          >
            {on[i] && <Check className="h-4 w-4" aria-hidden="true" />}
            {m}
          </button>
        ))}
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] font-bold text-ink">{f.yourPlan}</span>
          <span className="text-[14px] font-semibold text-ink-muted" aria-live="polite">
            {f.parts.replace("{n}", String(count))}
          </span>
        </div>
        <div className="mt-2 flex h-3 gap-1 overflow-hidden rounded-full bg-surface-sunken" aria-hidden="true">
          {on.map((v, i) =>
            v ? (
              <motion.span
                key={i}
                layout
                className="h-full flex-1 rounded-full"
                style={{ backgroundColor: tones[MODULE_TONES[i]].hex }}
              />
            ) : null
          )}
          {Array.from({ length: 5 - count }).map((_, i) => (
            <span key={`empty-${i}`} className="h-full flex-1" />
          ))}
        </div>
        <p className="mt-2 text-[13px] text-ink-muted">{f.hint}</p>
      </div>
    </div>
  );
}

function ClearVisual() {
  const { t } = useLocaleCurrency();
  const c = t.whyUs.clear;
  const reduce = useReducedMotion();
  return (
    <div className={cn(panel, "mx-auto w-full max-w-sm")} aria-hidden="true">
      <div className="relative">
        <span className="absolute left-[16%] right-[16%] top-5 h-1 rounded-full bg-surface-sunken" />
        <motion.span
          className="absolute left-[16%] top-5 h-1 rounded-full bg-brand-green"
          initial={{ width: reduce ? "68%" : "0%" }}
          animate={{ width: "68%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        <ol className="relative grid grid-cols-3 gap-2">
          {c.milestones.map((m, i) => (
            <li key={m} className="flex flex-col items-center gap-2 text-center">
              <motion.span
                initial={{ scale: reduce ? 1 : 0.6, backgroundColor: reduce ? "#15AD41" : "#E4E4E7" }}
                animate={{ scale: 1, backgroundColor: "#15AD41" }}
                transition={{ duration: 0.3, delay: reduce ? 0 : 0.2 + i * 0.45 }}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[#18181B] ring-4 ring-surface-raised"
              >
                <Check className="h-5 w-5" />
              </motion.span>
              <span className="text-[13px] font-semibold leading-tight text-ink">{m}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-4 rounded-xl bg-tint-yellow px-3 py-2 text-[13px] font-medium text-ink">{c.note}</p>
    </div>
  );
}

const ZONES = ["Asia/Colombo", "Australia/Sydney", "Europe/London", "America/New_York"];

const subscribeMinute = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};
const currentMinute = () => Math.floor(Date.now() / 60_000);

function WorldwideVisual() {
  const { t } = useLocaleCurrency();
  const w = t.whyUs.worldwide;
  // Live local times on the client only (the server can't know the visitor's "now")
  const minute = useSyncExternalStore(subscribeMinute, currentMinute, () => 0);
  const time = (zone: string) =>
    minute
      ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(new Date(minute * 60_000))
      : "--:--";
  return (
    <div className="mx-auto w-full max-w-sm space-y-3">
      <ul className="grid grid-cols-2 gap-2">
        {w.places.map((place, i) => (
          <li
            key={place}
            className={cn(
              "rounded-2xl p-3.5 ring-1",
              i === 0 ? "bg-brand-purple-strong text-white ring-transparent" : "bg-surface-raised text-ink ring-black/[0.05] dark:ring-white/10"
            )}
          >
            <span className={cn("block text-[13px] font-medium", i === 0 ? "text-white/85" : "text-ink-muted")}>{place}</span>
            <span className="mt-0.5 block text-2xl font-bold tabular-nums" suppressHydrationWarning>
              {time(ZONES[i])}
            </span>
            <span className="sr-only">{w.timeLabel}</span>
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2 text-[14px] font-medium text-ink">
        <Earth className="h-4 w-4 text-brand-purple-text" aria-hidden="true" />
        {w.note}
      </p>
    </div>
  );
}

const VISUALS = [OneTeamVisual, DirectVisual, FlexibleVisual, ClearVisual, WorldwideVisual];

/* --- Section ------------------------------------------------------------------ */

/** "Why businesses work with us": pick a reason, see what it means for you. */
export function WhoWeAreSection() {
  const { t } = useLocaleCurrency();
  const copy = t.whyUs;
  const [active, setActive] = useState(0);
  const count = copy.reasons.length;
  const reason = copy.reasons[active];
  const tone = tones[REASONS[active].tone];
  const Visual = VISUALS[active];

  const go = (i: number) => setActive((i + count) % count);

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const next = e.key === "Home" ? 0 : count - 1;
      setActive(next);
      document.getElementById(`why-tab-${next}`)?.focus();
      return;
    }
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (active + keys[e.key] + count) % count;
    setActive(next);
    document.getElementById(`why-tab-${next}`)?.focus();
  };

  const onSwipeEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -60) go(active + 1);
    else if (info.offset.x > 60) go(active - 1);
  };

  return (
    <section id={sectionIds.whyUs} aria-labelledby="why-title" className="relative bg-transparent py-20 sm:py-28">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader headingId="why-title" title={copy.title} description={copy.subtitle} />

        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-6">
          {/* Reasons: a scrolling row on phones, a list on desktop */}
          <div
            role="tablist"
            aria-label={copy.reasonsAria}
            aria-orientation="vertical"
            className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {copy.reasons.map((r, i) => {
              const { icon: Icon, tone: tk } = REASONS[i];
              const on = active === i;
              return (
                <button
                  suppressHydrationWarning
                  key={r.tab}
                  id={`why-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="why-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onKeyDown}
                  className={cn(
                    "group flex min-h-14 shrink-0 snap-start cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-200 lg:w-full lg:px-4",
                    focusRing,
                    on ? cn(tones[tk].card, "ring-2", tones[tk].ring) : "bg-surface-sunken hover:bg-surface-raised hover:ring-1 hover:ring-line"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                      on ? tones[tk].tile : "bg-surface-raised text-ink-muted ring-1 ring-line group-hover:text-ink"
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className={cn("text-[15px] font-semibold leading-tight", on ? "text-ink" : "text-ink-muted group-hover:text-ink")}>
                    {r.tab}
                  </span>
                </button>
              );
            })}
          </div>

          {/* The chosen reason */}
          <div
            id="why-panel"
            role="tabpanel"
            aria-labelledby={`why-tab-${active}`}
            className={cn("relative overflow-hidden rounded-[32px] p-5 ring-1 transition-colors duration-300 sm:p-8 lg:col-span-8", tone.card, tone.ring)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.24, ease: "easeOut" } }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={onSwipeEnd}
                className="grid touch-pan-y gap-6 md:grid-cols-2 md:items-center"
              >
                <div className="space-y-4">
                  <p className={cn("text-sm font-semibold", tone.text)}>
                    {active + 1} / {count}
                  </p>
                  <h3 className="text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[28px]">{reason.title}</h3>
                  <p className="text-base leading-relaxed text-ink-muted">{reason.text}</p>
                  <div className={panel}>
                    <p className={cn("text-sm font-semibold", tone.text)}>{copy.forYouLabel}</p>
                    <p className="mt-1 text-[15px] font-medium text-ink">{reason.forYou}</p>
                  </div>
                </div>
                <div>
                  <Visual />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* The mascot reacts to the chosen reason */}
            <div className="mt-6 flex items-center gap-3 border-t border-black/[0.08] pt-5 dark:border-white/10">
              <Mascot size="sm" alt={t.mascot.alt} tapLabel={t.mascot.tapAria} className="shrink-0" />
              <div className="min-w-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={active}
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: "easeOut" } }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    aria-live="polite"
                    className="w-fit rounded-2xl rounded-bl-md bg-surface-raised px-3.5 py-2 text-[15px] font-semibold text-ink shadow-[0_8px_24px_rgba(24,24,27,0.08)]"
                  >
                    {reason.tip}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-2 text-[14px] text-ink-muted">
                  <span className="font-semibold text-ink">{copy.mascotTitle}</span> · {copy.mascotLine}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
