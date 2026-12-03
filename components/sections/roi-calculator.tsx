"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Clock, Info, TrendingUp, Wallet } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { formatLKR } from "@/lib/utils";

export function RoiCalculatorSection() {
  const { openDemoModal } = useDemoModal();

  // 7 transparent user inputs
  const [monthlyRevenue, setMonthlyRevenue] = useState(4500000);
  const [employees, setEmployees] = useState(14);
  const [weeklyAdminHoursPerEmployee, setWeeklyAdminHoursPerEmployee] = useState(6);
  const [hourlyLabourCost, setHourlyLabourCost] = useState(850);
  const [avoidableLossPct, setAvoidableLossPct] = useState(1.8);
  const [implementationCost, setImplementationCost] = useState(350000);
  const [monthlySubscriptionCost, setMonthlySubscriptionCost] = useState(38000);

  // Transparent calculation model (assumes conservative 65% recovery of repetitive admin hours via automation)
  const adminAutomationEfficiency = 0.65;

  const metrics = useMemo(() => {
    const safeRevenue = Math.max(0, monthlyRevenue);
    const safeEmployees = Math.max(1, employees);
    const safeWeeklyHours = Math.max(0, weeklyAdminHoursPerEmployee);
    const safeHourlyCost = Math.max(0, hourlyLabourCost);
    const safeLossPct = Math.max(0, avoidableLossPct);
    const safeImplCost = Math.max(0, implementationCost);
    const safeSubCost = Math.max(0, monthlySubscriptionCost);

    // 4.33 weeks/month
    const totalMonthlyAdminHours = safeEmployees * safeWeeklyHours * 4.33;
    const estimatedTimeRecoveredHours =
      totalMonthlyAdminHours * adminAutomationEfficiency;
    const monthlyLabourSavings = estimatedTimeRecoveredHours * safeHourlyCost;

    // Avoidable losses (leakage, stock discrepancies, unbilled items, pricing errors)
    const monthlyLossReduction = safeRevenue * (safeLossPct / 100);

    const grossMonthlyBenefit = monthlyLabourSavings + monthlyLossReduction;
    const netMonthlySavings = grossMonthlyBenefit - safeSubCost;
    const netAnnualSavings = netMonthlySavings * 12;

    const paybackMonths =
      netMonthlySavings > 0 ? safeImplCost / netMonthlySavings : null;

    return {
      totalMonthlyAdminHours,
      estimatedTimeRecoveredHours,
      monthlyLabourSavings,
      monthlyLossReduction,
      grossMonthlyBenefit,
      netMonthlySavings,
      netAnnualSavings,
      paybackMonths,
    };
  }, [
    monthlyRevenue,
    employees,
    weeklyAdminHoursPerEmployee,
    hourlyLabourCost,
    avoidableLossPct,
    implementationCost,
    monthlySubscriptionCost,
  ]);

  return (
    <section
      id="roi-calculator"
      className="relative border-t border-white/8 bg-[#06060a] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Business Value Estimator"
            title="Estimate your operational and financial return."
            description="Adjust the parameters below to model potential time recovery, loss reduction, and payback timeline using transparent formulas."
          />
          <Badge variant="amber" className="w-fit shrink-0">
            Estimates Only · Not Guaranteed Outcomes
          </Badge>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Inputs Panel */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0a0a12] p-6 sm:p-8">
            <div className="flex items-center gap-2 border-b border-white/8 pb-4">
              <Calculator className="h-4 w-4 text-violet-300" />
              <h3 className="text-sm font-semibold text-white">
                Operational Input Parameters
              </h3>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="roi-rev"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Monthly Business Revenue (Rs.)
                </label>
                <input
                  id="roi-rev"
                  type="number"
                  min={0}
                  step={100000}
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="roi-emp"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Number of Employees
                </label>
                <input
                  id="roi-emp"
                  type="number"
                  min={1}
                  value={employees}
                  onChange={(e) => setEmployees(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="roi-hrs"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Repetitive Admin Hours / Employee / Week
                </label>
                <input
                  id="roi-hrs"
                  type="number"
                  min={0}
                  step={0.5}
                  value={weeklyAdminHoursPerEmployee}
                  onChange={(e) =>
                    setWeeklyAdminHoursPerEmployee(Number(e.target.value) || 0)
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="roi-cost"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Average Hourly Labour Cost (Rs.)
                </label>
                <input
                  id="roi-cost"
                  type="number"
                  min={0}
                  step={50}
                  value={hourlyLabourCost}
                  onChange={(e) => setHourlyLabourCost(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="roi-loss"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Estimated Avoidable Operational Losses (%)
                </label>
                <input
                  id="roi-loss"
                  type="number"
                  min={0}
                  max={25}
                  step={0.1}
                  value={avoidableLossPct}
                  onChange={(e) => setAvoidableLossPct(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="roi-impl"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Estimated Software Implementation Cost (Rs.)
                </label>
                <input
                  id="roi-impl"
                  type="number"
                  min={0}
                  step={25000}
                  value={implementationCost}
                  onChange={(e) => setImplementationCost(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="roi-sub"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Estimated Monthly Software Subscription Cost (Rs.)
                </label>
                <input
                  id="roi-sub"
                  type="number"
                  min={0}
                  step={2000}
                  value={monthlySubscriptionCost}
                  onChange={(e) =>
                    setMonthlySubscriptionCost(Number(e.target.value) || 0)
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Transparent Calculation Breakdown */}
            <div className="mt-6 rounded-2xl border border-white/8 bg-black/45 p-4 text-[11px] text-zinc-400 space-y-1.5">
              <p className="flex items-center gap-1.5 font-semibold text-zinc-200">
                <Info className="h-3.5 w-3.5 text-violet-400" />
                Transparent Mathematical Formula
              </p>
              <p className="font-mono">
                1. Time Recovered = Employees × Weekly Admin Hrs × 4.33 wks × 65% automation efficiency ={" "}
                <span className="text-white">
                  {Math.round(metrics.estimatedTimeRecoveredHours)} hrs/mo
                </span>
              </p>
              <p className="font-mono">
                2. Labour Value = Time Recovered × Hourly Cost ={" "}
                <span className="text-white">
                  {formatLKR(metrics.monthlyLabourSavings)}/mo
                </span>
              </p>
              <p className="font-mono">
                3. Loss Reduction = Monthly Revenue × {avoidableLossPct}% ={" "}
                <span className="text-white">
                  {formatLKR(metrics.monthlyLossReduction)}/mo
                </span>
              </p>
              <p className="font-mono">
                4. Net Monthly Savings = (Labour Value + Loss Reduction) − Monthly Subscription
              </p>
            </div>
          </div>

          {/* Outputs Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-violet-500/35 bg-gradient-to-b from-violet-950/25 via-[#0b0b12] to-[#08080c] p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-violet-300">
                  Projected Value Summary
                </span>
                <span className="font-mono text-[10px] text-amber-300">
                  ESTIMATE
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>Potential Monthly Operational Savings (Net)</span>
                  <Wallet className="h-4 w-4 text-emerald-400" />
                </div>
                <p
                  className={`mt-2 font-mono text-3xl font-bold tabular-nums ${
                    metrics.netMonthlySavings >= 0
                      ? "text-white"
                      : "text-rose-300"
                  }`}
                >
                  {formatLKR(metrics.netMonthlySavings)}
                </p>
                <p className="mt-1 text-[11px] text-zinc-400">
                  Gross operational benefit {formatLKR(metrics.grossMonthlyBenefit)} less subscription
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>Potential Annual Savings (Net)</span>
                  <TrendingUp className="h-4 w-4 text-violet-400" />
                </div>
                <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-violet-200">
                  {formatLKR(metrics.netAnnualSavings)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Time Recovered</span>
                    <Clock className="h-3.5 w-3.5 text-indigo-400" />
                  </div>
                  <p className="mt-2 font-mono text-xl font-bold tabular-nums text-white">
                    {Math.round(metrics.estimatedTimeRecoveredHours)} hrs
                  </p>
                  <p className="text-[10px] text-zinc-500">per month</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Payback Period</span>
                    <Calculator className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                  <p className="mt-2 font-mono text-xl font-bold tabular-nums text-white">
                    {metrics.paybackMonths !== null
                      ? `${metrics.paybackMonths.toFixed(1)} mo`
                      : "N/A"}
                  </p>
                  <p className="text-[10px] text-zinc-500">
                    on {formatLKR(implementationCost)} setup
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
              <p className="text-[11px] leading-relaxed text-zinc-400">
                Disclaimer: All figures calculated above are illustrative planning estimates based strictly on your inputs and a 65% administrative automation assumption. Actual operational savings vary by industry, team adoption, and implementation scope.
              </p>
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => openDemoModal("Business ROI & Software Assessment")}
              >
                Validate These Numbers in a Live Assessment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
