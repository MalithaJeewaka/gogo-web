"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Hammer,
  Rocket,
  Search,
  UserRound,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { tones, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

const STEP_STYLE: { icon: React.ComponentType<{ className?: string }>; color: string; tone: Tone }[] = [
  { icon: Search, color: "#C2455C", tone: "pink" },
  { icon: Hammer, color: "#7A54BE", tone: "purple" },
  { icon: Rocket, color: "#0E7A3A", tone: "green" },
];

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";
const card = "rounded-2xl border border-line bg-surface-raised p-5";

/* --- Example artifacts, one per step ---------------------------------------- */

function FoundArtifact() {
  const { t } = useLocaleCurrency();
  const f = t.howWeWork.found;
  return (
    <div className={card}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px] font-bold text-ink">{f.title}</p>
        <span className="rounded-full bg-surface-sunken px-2.5 py-1 text-[12px] font-semibold text-ink-muted">
          {t.howWeWork.example}
        </span>
      </div>
      <ul className="mt-4 space-y-3">
        {f.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand-pink-text" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-green px-3.5 py-1.5 text-[14px] font-semibold text-[#18181B]">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        {f.fixFirst}
      </p>
    </div>
  );
}

function WeeksArtifact() {
  const { t } = useLocaleCurrency();
  const w = t.howWeWork.weeks;
  const [week, setWeek] = useState(0);
  return (
    <div className={card}>
      <div className="flex items-center justify-between gap-3">
        <div role="group" className="flex flex-wrap gap-1.5">
          {w.labels.map((label, i) => (
            <button
              suppressHydrationWarning
              key={label}
              type="button"
              aria-pressed={week === i}
              onClick={() => setWeek(i)}
              className={cn(
                "min-h-11 cursor-pointer rounded-full px-3.5 text-[14px] font-semibold transition-colors",
                focusRing,
                week === i ? "bg-brand-purple-strong text-white" : "bg-surface-sunken text-ink"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="hidden rounded-full bg-surface-sunken px-2.5 py-1 text-[12px] font-semibold text-ink-muted sm:inline">
          {t.howWeWork.example}
        </span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={week}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="mt-4"
        >
          {/* A tiny "screen" for that week */}
          <div className="rounded-xl bg-surface-sunken p-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-brand-pink" />
              <span className="h-2 w-2 rounded-full bg-brand-yellow" />
              <span className="h-2 w-2 rounded-full bg-brand-green" />
            </div>
            <p className="mt-2 text-[15px] font-semibold text-ink">{w.items[week]}</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className={cn("h-6 rounded-md", i <= week ? "bg-brand-purple/30" : "bg-line")} />
              ))}
            </div>
          </div>
          <p className="mt-3 flex items-center justify-between gap-3 text-[14px] text-ink-muted">
            <span>{w.feedback}</span>
            {week > 0 && (
              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-green-text">
                <Check className="h-4 w-4" aria-hidden="true" />
                {w.done}
              </span>
            )}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ChecklistArtifact() {
  const { t } = useLocaleCurrency();
  const c = t.howWeWork.checklist;
  const [done, setDone] = useState([true, false, false]);
  return (
    <div className={card}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px] font-bold text-ink">{c.title}</p>
        <span className="rounded-full bg-surface-sunken px-2.5 py-1 text-[12px] font-semibold text-ink-muted">
          {t.howWeWork.example}
        </span>
      </div>
      <ul className="mt-3 space-y-1">
        {c.items.map((item, i) => (
          <li key={item}>
            <button
              suppressHydrationWarning
              type="button"
              role="checkbox"
              aria-checked={done[i]}
              onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
              className={cn(
                "flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-2 text-left text-[15px] text-ink hover:bg-surface-sunken",
                focusRing
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                  done[i] ? "border-brand-green bg-brand-green text-[#18181B]" : "border-zinc-400"
                )}
                aria-hidden="true"
              >
                {done[i] && <Check className="h-4 w-4" />}
              </span>
              <span className={cn(done[i] && "text-ink-muted line-through decoration-1")}>{item}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[13px] text-ink-muted">{c.hint}</p>
    </div>
  );
}

const ARTIFACTS = [FoundArtifact, WeeksArtifact, ChecklistArtifact];

/* --- Step details (shared by the desktop panel and the phone accordion) -------- */

function StepDetails({ index }: { index: number }) {
  const { t } = useLocaleCurrency();
  const h = t.howWeWork;
  const step = h.steps[index];
  const Artifact = ARTIFACTS[index];
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <div className="space-y-5">
        <div>
          <p className="text-sm font-semibold text-ink-muted">{h.whatHappens}</p>
          <p className="mt-1 text-xl font-semibold leading-snug text-ink sm:text-2xl">{step.summary}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink-muted">{h.youGet}</p>
          <ul className="mt-2 space-y-2">
            {step.gets.map((g) => (
              <li key={g} className="flex items-start gap-2.5 text-base text-ink">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green-text" aria-hidden="true" />
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-start gap-3 rounded-2xl bg-surface-raised p-4 ring-1 ring-line">
          <UserRound className="mt-0.5 h-5 w-5 shrink-0 text-brand-purple-text" aria-hidden="true" />
          <p className="text-[15px] text-ink">
            <span className="font-semibold">{h.yourPart}: </span>
            {step.yourPart}
          </p>
        </div>
      </div>
      <div>
        <Artifact />
      </div>
    </div>
  );
}

/* --- Section ------------------------------------------------------------------ */

export function ProcessSection() {
  const { t } = useLocaleCurrency();
  const h = t.howWeWork;
  const [active, setActive] = useState(0); // desktop tabs
  const [mobileOpen, setMobileOpen] = useState<number | null>(0); // phone accordion
  const count = h.steps.length;

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + count) % count;
    setActive(next);
    document.getElementById(`hw-tab-${next}`)?.focus();
  };

  return (
    <section id={sectionIds.howWeWork} aria-labelledby="hw-title" className="relative py-20 sm:py-28">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader headingId="hw-title" title={h.title} description={h.subtitle} align="center" />

        {/* Desktop: step rail with a progress line, then the chosen step */}
        <div className="mt-12 hidden lg:block">
          <div className="relative">
            <div className="absolute left-[16.66%] right-[16.66%] top-7 h-1 rounded-full bg-line" aria-hidden="true" />
            <motion.div
              className="absolute left-[16.66%] top-7 h-1 rounded-full bg-gradient-to-r from-[#FC5A78] via-[#8C67CE] to-[#15AD41]"
              initial={false}
              animate={{ width: `${(active / (count - 1)) * 66.66}%` }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              aria-hidden="true"
            />
            <div role="tablist" aria-label={h.stepsAria} className="relative grid grid-cols-3">
              {h.steps.map((step, i) => {
                const { icon: Icon, color } = STEP_STYLE[i];
                const selected = active === i;
                const done = i < active;
                return (
                  <button
                    suppressHydrationWarning
                    key={step.title}
                    id={`hw-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="hw-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={onTabKeyDown}
                    className={cn("group flex cursor-pointer flex-col items-center gap-3 rounded-3xl px-4 pb-4 text-center", focusRing)}
                  >
                    <span
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-surface transition-colors duration-200",
                        selected ? "text-white shadow-[0_12px_28px_rgba(24,24,27,0.18)]" : done ? "bg-brand-green text-[#18181B]" : "bg-surface-raised text-ink-muted ring-1 ring-line group-hover:text-ink"
                      )}
                      style={selected ? { backgroundColor: color } : undefined}
                    >
                      {done ? <Check className="h-6 w-6" aria-hidden="true" /> : <Icon className="h-6 w-6" aria-hidden="true" />}
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-ink-muted">
                        {h.step} {i + 1} · {step.when}
                      </span>
                      <span className={cn("mt-0.5 block text-lg font-bold", selected ? "text-ink" : "text-ink-muted group-hover:text-ink")}>
                        {step.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="hw-panel"
            role="tabpanel"
            aria-labelledby={`hw-tab-${active}`}
            className={cn(
              "mt-6 rounded-[32px] p-8 ring-1 transition-colors duration-300 lg:p-10",
              tones[STEP_STYLE[active].tone].card,
              tones[STEP_STYLE[active].tone].ring
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.22, ease: "easeOut" } }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
              >
                <StepDetails index={active} />
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
              {active > 0 ? (
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => setActive((a) => Math.max(0, a - 1))}
                  className={cn(
                    "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[15px] font-semibold text-ink hover:bg-surface-raised",
                    focusRing
                  )}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {h.step} {active}: {h.steps[active - 1].title}
                </button>
              ) : (
                <span aria-hidden="true" />
              )}
              {active < count - 1 ? (
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => setActive((a) => Math.min(count - 1, a + 1))}
                  className={cn(
                    "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#18181B] px-5 text-[15px] font-semibold text-white dark:bg-white dark:text-[#060609]",
                    focusRing
                  )}
                >
                  {h.step} {active + 2}: {h.steps[active + 1].title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <FreeCheckButton size="md" />
              )}
            </div>
          </div>
        </div>

        {/* Phones and tablets: a vertical timeline; tap a step to open it */}
        <ol className="relative mt-10 space-y-3 lg:hidden">
          <span className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-line" aria-hidden="true" />
          {h.steps.map((step, i) => {
            const { icon: Icon, color } = STEP_STYLE[i];
            const open = mobileOpen === i;
            return (
              <li key={step.title} className="relative">
                <button
                  suppressHydrationWarning
                  type="button"
                  id={`hw-m-${i}`}
                  aria-expanded={open}
                  aria-controls={`hw-m-panel-${i}`}
                  onClick={() => setMobileOpen(open ? null : i)}
                  className={cn("flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-2xl text-left", focusRing)}
                >
                  <span
                    className={cn(
                      "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-4 border-surface",
                      open ? "text-white" : "bg-surface-raised text-ink-muted ring-1 ring-line"
                    )}
                    style={open ? { backgroundColor: color } : undefined}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[13px] font-semibold text-ink-muted">
                      {h.step} {i + 1} · {step.when}
                    </span>
                    <span className="block text-lg font-bold text-ink">{step.title}</span>
                  </span>
                  <ChevronDown
                    className={cn("h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200", open && "rotate-180")}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`hw-m-panel-${i}`}
                  role="region"
                  aria-labelledby={`hw-m-${i}`}
                  hidden={!open}
                  className={cn(
                    "relative z-10 mt-3 rounded-[24px] p-4 ring-1 sm:ml-[4.5rem] sm:p-5",
                    tones[STEP_STYLE[i].tone].card,
                    tones[STEP_STYLE[i].tone].ring
                  )}
                >
                  {open && <StepDetails index={i} />}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-col items-center gap-3 text-center lg:hidden">
          <p className="text-lg font-semibold text-ink">{h.ctaLine}</p>
          <FreeCheckButton className="min-h-12 w-full sm:w-auto" />
        </div>
        <p className="mt-6 hidden text-center text-[15px] text-ink-muted lg:block">{h.ctaLine}</p>
      </div>
    </section>
  );
}
