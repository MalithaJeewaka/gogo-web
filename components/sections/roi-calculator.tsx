"use client";

import React, { useEffect, useMemo, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { Mascot } from "@/components/ui/mascot";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";

/** Share of paperwork time a connected system typically removes (model assumption). */
const AUTOMATION_SHARE = 0.65;
const WEEKS_PER_MONTH = 4.33;
const WORK_WEEK_HOURS = 40;
const USD_RATE = 300; // same illustrative rate as lib/currency.ts

/** A number that counts towards its new value when inputs change (instant under reduced motion). */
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
    const c = animate(mv, value, { duration: 0.5, ease: "easeOut" });
    return () => c.stop();
  }, [value, reduce, mv]);
  return <>{format(shown)}</>;
}

function HoursRing({ hours, label }: { hours: number; label: string }) {
  const fill = Math.min(1, hours / WORK_WEEK_HOURS);
  return (
    <div className="relative mx-auto h-44 w-44">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="12" className="stroke-surface-sunken" />
        <motion.circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          strokeWidth="12"
          strokeLinecap="round"
          stroke="#15AD41"
          initial={false}
          animate={{ pathLength: Math.max(0.02, fill) }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-4xl font-bold tabular-nums text-ink">
          <CountUp value={hours} format={(v) => String(Math.round(v))} />
        </span>
        <span className="mt-1 max-w-[7.5rem] text-[13px] font-medium leading-tight text-ink-muted">{label}</span>
      </div>
    </div>
  );
}

function NumberField({
  id,
  label,
  value,
  onChange,
  step = 1,
  min = 0,
  max,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
  max?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-medium text-ink">
        {label}
      </label>
      <input
        suppressHydrationWarning
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(Math.max(min, Number(e.target.value) || 0))}
        className="block min-h-12 w-full rounded-xl border border-zinc-300 bg-white px-4 text-base tabular-nums text-zinc-900 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/40 dark:border-white/15 dark:bg-[#0F0F16] dark:text-white"
      />
    </div>
  );
}

export function RoiCalculatorSection() {
  const { t, currency, formatAmount } = useLocaleCurrency();
  const s = t.savings;

  // Stored in LKR; shown in the visitor's currency
  const [staff, setStaff] = useState(6);
  const [hours, setHours] = useState(8);
  const [hourlyCostLkr, setHourlyCostLkr] = useState(650);
  const [monthlySalesLkr, setMonthlySalesLkr] = useState(3500000);
  const [lossPct, setLossPct] = useState(1.5);
  // Example values, not a quote (see the costs heading)
  const [setupLkr, setSetupLkr] = useState(300000);
  const [monthlyCostLkr, setMonthlyCostLkr] = useState(25000);

  const scale = currency === "USD" ? USD_RATE : 1;
  const unit = currency === "LKR" ? "Rs." : "$";
  const inUnit = (lkr: number) => Math.round(lkr / scale);
  const fromUnit = (v: number) => v * scale;
  const withUnit = (label: string) => label.replace("{unit}", unit);

  const m = useMemo(() => {
    const hoursBackWeek = Math.max(1, staff) * Math.max(0, hours) * AUTOMATION_SHARE;
    const labourSaved = hoursBackWeek * WEEKS_PER_MONTH * Math.max(0, hourlyCostLkr);
    const lossesSaved = Math.max(0, monthlySalesLkr) * (Math.max(0, lossPct) / 100);
    const net = labourSaved + lossesSaved - Math.max(0, monthlyCostLkr);
    const payback = net > 0 ? Math.max(0, setupLkr) / net : null;
    return { hoursBackWeek, net, payback };
  }, [staff, hours, hourlyCostLkr, monthlySalesLkr, lossPct, setupLkr, monthlyCostLkr]);

  const money = (v: number) => formatAmount(Math.max(0, v));

  return (
    <section id={sectionIds.savings} aria-labelledby="savings-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader headingId="savings-title" title={s.title} description={s.subtitle} />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Inputs */}
          <div className="relative rounded-[32px] bg-tint-purple p-5 ring-1 ring-[#7A54BE]/15 sm:p-8 lg:col-span-7 dark:ring-[#CDBDF2]/10">
            <fieldset>
              <legend className="text-lg font-bold text-ink">{s.businessHeading}</legend>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <NumberField id="sv-staff" label={s.inputs.staff} value={staff} min={1} onChange={setStaff} />
                <NumberField id="sv-hours" label={s.inputs.hours} value={hours} step={0.5} onChange={setHours} />
                <NumberField
                  id="sv-cost"
                  label={withUnit(s.inputs.hourlyCost)}
                  value={inUnit(hourlyCostLkr)}
                  onChange={(v) => setHourlyCostLkr(fromUnit(v))}
                />
                <NumberField
                  id="sv-sales"
                  label={withUnit(s.inputs.monthlySales)}
                  value={inUnit(monthlySalesLkr)}
                  onChange={(v) => setMonthlySalesLkr(fromUnit(v))}
                />
                <div className="sm:col-span-2">
                  <NumberField id="sv-loss" label={s.inputs.losses} value={lossPct} step={0.1} max={25} onChange={setLossPct} />
                </div>
              </div>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="text-lg font-bold text-ink">{s.costsHeading}</legend>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <NumberField
                  id="sv-setup"
                  label={withUnit(s.inputs.setupCost)}
                  value={inUnit(setupLkr)}
                  onChange={(v) => setSetupLkr(fromUnit(v))}
                />
                <NumberField
                  id="sv-monthly"
                  label={withUnit(s.inputs.monthlyCost)}
                  value={inUnit(monthlyCostLkr)}
                  onChange={(v) => setMonthlyCostLkr(fromUnit(v))}
                />
              </div>
            </fieldset>

            {/* Phones/tablets: the result stays in view while the numbers change (sits above the action bar) */}
            <div
              aria-hidden="true"
              className="sticky bottom-[calc(5rem+env(safe-area-inset-bottom))] z-10 -mx-2 mt-6 flex items-center justify-between gap-3 rounded-2xl bg-[#18181B] px-4 py-3 text-white shadow-[0_12px_30px_rgba(24,24,27,0.25)] lg:hidden"
            >
              <span className="text-[13px] font-medium text-zinc-300">{s.stickyLabel}</span>
              <span className="text-right text-[15px] font-bold tabular-nums">
                {Math.round(m.hoursBackWeek)} {s.hoursShort} · {money(m.net)} {s.perMonthShort}
              </span>
            </div>
          </div>

          {/* Result */}
          <div className="relative flex flex-col rounded-[32px] bg-surface-raised p-6 ring-1 ring-line sm:p-8 lg:col-span-5" aria-live="polite">
            {/* The mascot, standing still beside the result */}
            <div className="-mt-2 mb-2 flex justify-end">
              <Mascot
                size="sm"
                alt={t.mascot.alt}
                tapLabel={t.mascot.tapAria}
                tips={[t.mascot.savingsTip]}
                showTipInitially
                bubbleSide="left"
              />
            </div>
            <h3 className="sr-only">{s.stickyLabel}</h3>
            <HoursRing hours={m.hoursBackWeek} label={s.hoursBack} />
            <p className="mt-2 text-center text-[13px] text-ink-muted">{s.ringScale}</p>

            <dl className="mt-6 space-y-4">
              <div className="rounded-2xl bg-tint-green p-5 ring-1 ring-[#0E7A3A]/15 dark:ring-[#6EE794]/10">
                <dt className="text-[15px] font-medium text-ink-muted">{s.moneySaved}</dt>
                <dd className="mt-1 text-3xl font-bold tabular-nums text-ink">
                  <CountUp value={Math.max(0, m.net)} format={(v) => formatAmount(v)} />
                </dd>
              </div>
              <div className="rounded-2xl bg-tint-yellow p-5 ring-1 ring-[#8A6F00]/20 dark:ring-[#FBCA00]/10">
                <dt className="text-[15px] font-medium text-ink-muted">{s.paysForItself}</dt>
                <dd className="mt-1 text-2xl font-bold text-ink">
                  {m.payback !== null ? s.monthsValue.replace("{n}", m.payback.toFixed(1)) : s.notYet}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-[13px] leading-relaxed text-ink-muted">{s.disclaimer}</p>
            <FreeCheckButton className="mt-5 min-h-12 w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
