"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Hammer,
  Rocket,
  Search,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal, SpotlightCard } from "@/components/ui/brand-primitives";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const STEP_META = [
  { icon: Search, color: "#6A67CE", glow: "rgba(106, 103, 206, 0.22)", num: "01" },
  { icon: Hammer, color: "#FC636B", glow: "rgba(252, 99, 107, 0.22)", num: "02" },
  { icon: Rocket, color: "#FBBC05", glow: "rgba(251, 188, 5, 0.24)", num: "03" },
] as const;

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

/* --- Interactive Step Artifacts ---------------------------------------------- */

function FoundArtifact() {
  const { t } = useLocaleCurrency();
  const f = t.howWeWork.found;
  return (
    <div className="space-y-2.5 rounded-2xl border border-line bg-surface-sunken/70 p-4 dark:bg-white/[0.03]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">{f.title}</span>
        <span className="rounded-full bg-[#6A67CE]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-brand-indigo-text">
          {t.howWeWork.example}
        </span>
      </div>
      <ul className="space-y-1.5">
        {f.items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-[13px] text-ink-muted">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FC636B]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="inline-flex items-center gap-1.5 rounded-full bg-[#6A67CE] px-3 py-1 text-xs font-bold text-white">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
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
    <div className="space-y-3 rounded-2xl border border-line bg-surface-sunken/70 p-4 dark:bg-white/[0.03]">
      <div role="group" className="flex gap-1 rounded-full bg-surface-raised p-1 ring-1 ring-line">
        {w.labels.map((label, i) => (
          <button
            suppressHydrationWarning
            key={label}
            type="button"
            aria-pressed={week === i}
            onClick={() => setWeek(i)}
            className={cn(
              "min-h-8 flex-1 cursor-pointer rounded-full px-2.5 text-xs font-bold transition-all",
              focusRing,
              week === i ? "bg-[#FC636B] text-[#1B1B1B]" : "text-ink-muted hover:text-ink"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={week}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="rounded-xl bg-surface-raised p-3 ring-1 ring-line"
        >
          <p className="text-[13.5px] font-bold text-ink">{w.items[week]}</p>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  "h-2 rounded-full transition-colors",
                  i <= week ? "bg-gradient-to-r from-[#8B67CE] to-[#FC636B]" : "bg-line"
                )}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ChecklistArtifact() {
  const { t } = useLocaleCurrency();
  const c = t.howWeWork.checklist;
  const [done, setDone] = useState([true, true, false]);
  return (
    <div className="space-y-2 rounded-2xl border border-line bg-surface-sunken/70 p-4 dark:bg-white/[0.03]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">{c.title}</span>
        <span className="font-mono text-[11px] font-bold text-brand-yellow-text">
          {done.filter(Boolean).length}/{c.items.length}
        </span>
      </div>
      <ul className="space-y-1">
        {c.items.map((item, i) => (
          <li key={item}>
            <button
              suppressHydrationWarning
              type="button"
              role="checkbox"
              aria-checked={done[i]}
              onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
              className={cn(
                "flex min-h-9 w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 text-left text-[13.5px] font-medium text-ink transition-colors hover:bg-surface-raised",
                focusRing
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                  done[i] ? "border-[#FBBC05] bg-[#FBBC05] text-[#1B1B1B]" : "border-zinc-400"
                )}
                aria-hidden="true"
              >
                {done[i] && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className={cn(done[i] && "text-ink-muted line-through")}>{item}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ARTIFACTS = [FoundArtifact, WeeksArtifact, ChecklistArtifact];

export function ProcessSection() {
  const { t } = useLocaleCurrency();
  const h = t.howWeWork;
  const [active, setActive] = useState(1);

  return (
    <section id={sectionIds.howWeWork} aria-labelledby="hw-title" className="relative py-20 sm:py-28">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="LAUNCH RUNWAY"
              headingId="hw-title"
              title={h.title}
              description={h.subtitle}
            />
            <FreeCheckButton size="md" className="self-start sm:self-end" />
          </div>
        </Reveal>

        {/* Glowing Spectrum Progress Connector (Desktop) */}
        <div className="relative mt-12 hidden lg:block" aria-hidden="true">
          <div className="h-[2px] w-full rounded-full bg-line" />
          <motion.div
            initial={false}
            animate={{ width: `${((active + 1) / 3) * 100}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="bg-gogo-spectrum -mt-[2px] h-[3px] rounded-full shadow-[0_0_16px_rgba(139,103,206,0.55)]"
          />
        </div>

        {/* 3-Column Interactive Studio Runway Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {h.steps.map((step, i) => {
            const meta = STEP_META[i];
            const Icon = meta.icon;
            const Artifact = ARTIFACTS[i];
            const isSelected = active === i;

            return (
              <Reveal key={step.title} delay={i * 0.07}>
                <div
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="h-full"
                >
                  <SpotlightCard
                    accent={meta.glow}
                    className={cn(
                      "flex h-full flex-col justify-between p-6 transition-all duration-300 sm:p-7",
                      isSelected && "ring-2 ring-[#8B67CE]/40"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm"
                          style={{
                            backgroundColor: meta.color,
                            color: i === 0 ? "#FFFFFF" : "#1B1B1B",
                          }}
                          aria-hidden="true"
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full border border-line bg-surface-sunken px-3 py-1 font-mono text-xs font-bold text-ink-muted">
                          {meta.num} · {step.when}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-2xl font-extrabold tracking-[-0.03em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{step.summary}</p>

                      {/* Crisp Deliverable Chips */}
                      <ul className="mt-4 space-y-1.5">
                        {step.gets.map((g) => (
                          <li key={g} className="flex items-start gap-2 text-[13.5px] font-semibold text-ink">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: meta.color }}
                              aria-hidden="true"
                            />
                            <span>{g}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Live Interactive Artifact right inside each step */}
                    <div className="mt-6 border-t border-line pt-5">
                      <Artifact />
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
