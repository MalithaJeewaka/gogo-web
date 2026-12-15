"use client";

import React, { useEffect, useId, useMemo, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { SlidersHorizontal, Sparkles } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Mascot } from "@/components/ui/mascot";
import { Reveal, SpotlightCard } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const AUTOMATION_SHARE = 0.65;
const WEEKS_PER_MONTH = 4.33;
const WORK_WEEK_HOURS = 40;
const USD_RATE = 300;

const PRESETS = [
  { key: "small", labelEn: "Small Team (3)", labelSi: "කුඩා කණ්ඩායම (3)", staff: 3, hours: 6, salesLkr: 1500000 },
  { key: "growing", labelEn: "Growing (8)", labelSi: "වර්ධනය වන (8)", staff: 8, hours: 9, salesLkr: 4500000 },
  { key: "scale", labelEn: "Multi-Branch (20)", labelSi: "ශාඛා ජාලය (20)", staff: 20, hours: 11, salesLkr: 12000000 },
] as const;

function CountUp({ value, format }: { value: number; format: (v: number) => string }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(value);
  const [shown, setShown] = useState(value);
  useMotionValueEvent(mv, "change", (v) => setShown(v));
  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    const c = animate(mv, value, { duration: 0.42, ease: "easeOut" });
    return () => c.stop();
  }, [value, reduce, mv]);
  return <>{format(shown)}</>;
}

function SpectrumHoursRing({ hours, label }: { hours: number; label: string }) {
  const gradId = useId();
  const fill = Math.min(1, hours / (WORK_WEEK_HOURS * 2));
  return (
    <div className="relative mx-auto h-48 w-48">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B67CE" />
            <stop offset="45%" stopColor="#6A67CE" />
            <stop offset="75%" stopColor="#FC636B" />
            <stop offset="100%" stopColor="#FBBC05" />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r="54" fill="none" strokeWidth="11" className="stroke-[#8B67CE]/15 dark:stroke-white/[0.08]" />
        <motion.circle
          cx="64"
          cy="64"
          r="54"
          fill="none"
          strokeWidth="11"
          strokeLinecap="round"
          stroke={`url(#${gradId})`}
          initial={false}
          animate={{ pathLength: Math.max(0.04, fill) }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-4xl font-extrabold tabular-nums text-ink dark:text-white">
          +<CountUp value={hours} format={(v) => String(Math.round(v))} />h
        </span>
        <span className="mt-1 max-w-[7.5rem] font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted dark:text-white/60">
          {label}
        </span>
      </div>
    </div>
  );
}

function TactileSlider({
  id,
  label,
  displayValue,
  value,
  min,
  max,
  step = 1,
  accentHex,
  onChange,
}: {
  id: string;
  label: string;
  displayValue: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  accentHex: string;
  onChange: (v: number) => void;
}) {
  const pct = Math.max(0, Math.min(100, ((value - min) / Math.max(1, max - min)) * 100));
  return (
    <div className="rounded-2xl border border-line bg-surface-sunken/55 p-4 transition-colors hover:border-[#8B67CE]/35 dark:bg-white/[0.03]">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[14.5px] font-semibold text-ink">
          {label}
        </label>
        <output
          htmlFor={id}
          className="font-display rounded-full bg-surface-raised px-3 py-0.5 text-base font-extrabold tabular-nums text-ink ring-1 ring-line"
        >
          {displayValue}
        </output>
      </div>
      <input
        suppressHydrationWarning
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          background: `linear-gradient(90deg, ${accentHex} 0%, #8B67CE ${pct}%, rgba(139,103,206,0.16) ${pct}%, rgba(139,103,206,0.16) 100%)`,
          borderRadius: "9999px",
          height: "8px",
        }}
        className="gogo-range block w-full focus:outline-none"
      />
    </div>
  );
}

export function RoiCalculatorSection() {
  const { t, locale, currency, formatAmount } = useLocaleCurrency();
  const s = t.savings;

  const [preset, setPreset] = useState<string>("growing");
  const [staff, setStaff] = useState(8);
  const [hours, setHours] = useState(9);
  const [monthlySalesLkr, setMonthlySalesLkr] = useState(4500000);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [hourlyCostLkr, setHourlyCostLkr] = useState(650);
  const [lossPct, setLossPct] = useState(1.5);
  const [setupLkr, setSetupLkr] = useState(300000);
  const [monthlyCostLkr, setMonthlyCostLkr] = useState(25000);

  const scale = currency === "USD" ? USD_RATE : 1;
  const unit = currency === "LKR" ? "Rs." : "$";

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setPreset(p.key);
    setStaff(p.staff);
    setHours(p.hours);
    setMonthlySalesLkr(p.salesLkr);
  };

  const m = useMemo(() => {
    const hoursBackWeek = Math.max(1, staff) * Math.max(0, hours) * AUTOMATION_SHARE;
    const labourSaved = hoursBackWeek * WEEKS_PER_MONTH * Math.max(0, hourlyCostLkr);
    const lossesSaved = Math.max(0, monthlySalesLkr) * (Math.max(0, lossPct) / 100);
    const net = labourSaved + lossesSaved - Math.max(0, monthlyCostLkr);
    const payback = net > 0 ? Math.max(0, setupLkr) / net : null;
    return { hoursBackWeek, net, payback };
  }, [staff, hours, hourlyCostLkr, monthlySalesLkr, lossPct, setupLkr, monthlyCostLkr]);

  return (
    <section id={sectionIds.savings} aria-labelledby="savings-title" className="relative overflow-hidden py-20 sm:py-28">
      <SectionAtmosphere variant="orbital" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="VALUE SIMULATOR"
              headingId="savings-title"
              title={s.title}
              description={s.subtitle}
            />

            {/* 1-Click Team Size Presets */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-line bg-surface-raised p-1">
              {PRESETS.map((p) => {
                const active = preset === p.key;
                return (
                  <button
                    suppressHydrationWarning
                    key={p.key}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className={cn(
                      "relative z-0 min-h-9 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple",
                      active ? "text-white dark:text-[#1B1B1B]" : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="roi-preset-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#1B1B1B] dark:bg-white"
                      />
                    )}
                    {locale === "si" ? p.labelSi : p.labelEn}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: 3 Tactile Spectrum Sliders */}
          <Reveal className="lg:col-span-7">
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="space-y-4">
                <TactileSlider
                  id="sv-staff"
                  label={s.inputs.staff}
                  displayValue={`${staff}`}
                  value={staff}
                  min={1}
                  max={40}
                  accentHex="#8B67CE"
                  onChange={(v) => {
                    setPreset("custom");
                    setStaff(v);
                  }}
                />

                <TactileSlider
                  id="sv-hours"
                  label={s.inputs.hours}
                  displayValue={`${hours} h`}
                  value={hours}
                  min={1}
                  max={25}
                  step={0.5}
                  accentHex="#6A67CE"
                  onChange={(v) => {
                    setPreset("custom");
                    setHours(v);
                  }}
                />

                <TactileSlider
                  id="sv-sales"
                  label={s.inputs.monthlySales.replace("({unit})", "").trim()}
                  displayValue={formatAmount(monthlySalesLkr)}
                  value={monthlySalesLkr}
                  min={300000}
                  max={25000000}
                  step={100000}
                  accentHex="#FC636B"
                  onChange={(v) => {
                    setPreset("custom");
                    setMonthlySalesLkr(v);
                  }}
                />
              </div>

              {/* Optional collapsible rate tuning (zero visual clutter by default) */}
              <div className="mt-5 border-t border-line pt-4">
                <button
                  suppressHydrationWarning
                  type="button"
                  aria-expanded={showAdvanced}
                  onClick={() => setShowAdvanced((v) => !v)}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full px-3 text-xs font-bold text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#8B67CE]" />
                  {locale === "si" ? s.costsHeading : "Fine-tune assumptions (rates & costs)"}
                </button>

                {showAdvanced && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 grid gap-3 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor="sv-cost" className="mb-1 block text-xs font-semibold text-ink-muted">
                        {s.inputs.hourlyCost.replace("{unit}", unit)}
                      </label>
                      <input
                        suppressHydrationWarning
                        id="sv-cost"
                        type="number"
                        min={0}
                        value={Math.round(hourlyCostLkr / scale)}
                        onChange={(e) => setHourlyCostLkr(Math.max(0, Number(e.target.value) || 0) * scale)}
                        className="min-h-10 w-full rounded-xl border border-line bg-surface-raised px-3 text-sm tabular-nums text-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor="sv-loss" className="mb-1 block text-xs font-semibold text-ink-muted">
                        {s.inputs.losses}
                      </label>
                      <input
                        suppressHydrationWarning
                        id="sv-loss"
                        type="number"
                        min={0}
                        max={25}
                        step={0.1}
                        value={lossPct}
                        onChange={(e) => setLossPct(Math.max(0, Number(e.target.value) || 0))}
                        className="min-h-10 w-full rounded-xl border border-line bg-surface-raised px-3 text-sm tabular-nums text-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor="sv-setup" className="mb-1 block text-xs font-semibold text-ink-muted">
                        {s.inputs.setupCost.replace("{unit}", unit)}
                      </label>
                      <input
                        suppressHydrationWarning
                        id="sv-setup"
                        type="number"
                        min={0}
                        value={Math.round(setupLkr / scale)}
                        onChange={(e) => setSetupLkr(Math.max(0, Number(e.target.value) || 0) * scale)}
                        className="min-h-10 w-full rounded-xl border border-line bg-surface-raised px-3 text-sm tabular-nums text-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor="sv-monthly" className="mb-1 block text-xs font-semibold text-ink-muted">
                        {s.inputs.monthlyCost.replace("{unit}", unit)}
                      </label>
                      <input
                        suppressHydrationWarning
                        id="sv-monthly"
                        type="number"
                        min={0}
                        value={Math.round(monthlyCostLkr / scale)}
                        onChange={(e) => setMonthlyCostLkr(Math.max(0, Number(e.target.value) || 0) * scale)}
                        className="min-h-10 w-full rounded-xl border border-line bg-surface-raised px-3 text-sm tabular-nums text-ink"
                      />
                    </div>
                  </motion.div>
                )}

                <p className="mt-3 text-xs text-ink-muted">{s.disclaimer}</p>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right: Obsidian Live Value Readout */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <SpotlightCard dark className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B67CE]/12 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-purple-text dark:bg-white/10">
                  <Sparkles className="h-3.5 w-3.5 text-[#C98F00] dark:text-[#FBBC05]" />
                  {s.stickyLabel}
                </span>
                <Mascot
                  size="sm"
                  alt={t.mascot.alt}
                  tapLabel={t.mascot.tapAria}
                  tips={[t.mascot.savingsTip]}
                  bubbleSide="left"
                />
              </div>

              <div className="my-4" aria-live="polite">
                <SpectrumHoursRing hours={m.hoursBackWeek} label={s.hoursBack} />

                <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-2xl border border-[#8B67CE]/15 bg-white/80 p-4 dark:border-white/10 dark:bg-white/[0.06]">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-white/60">{s.moneySaved}</dt>
                    <dd className="font-display mt-1 text-3xl font-extrabold tabular-nums text-ink dark:text-white">
                      <CountUp value={Math.max(0, m.net)} format={(v) => formatAmount(v)} />
                    </dd>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-[#FBBC05]/40 bg-[#FFF9EB] px-4 py-3.5 dark:border-[#FBBC05]/30 dark:bg-[#FBBC05]/12">
                    <dt className="text-xs font-semibold text-ink dark:text-white/80">{s.paysForItself}</dt>
                    <dd className="font-display text-lg font-extrabold text-brand-yellow-text">
                      {m.payback !== null ? s.monthsValue.replace("{n}", m.payback.toFixed(1)) : s.notYet}
                    </dd>
                  </div>
                </dl>
              </div>

              <FreeCheckButton className="min-h-12 w-full" />
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
