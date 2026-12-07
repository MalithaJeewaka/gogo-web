"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Clock, TrendingUp, Wallet } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";

export function RoiCalculatorSection() {
  const { openDemoModal } = useDemoModal();
  const { t, currency, formatAmount } = useLocaleCurrency();

  // Stored internally in LKR base and scaled seamlessly for USD display
  const [monthlyRevenueLkr, setMonthlyRevenueLkr] = useState(4500000);
  const [employees, setEmployees] = useState(14);
  const [weeklyAdminHoursPerEmployee, setWeeklyAdminHoursPerEmployee] = useState(6);
  const [hourlyLabourCostLkr, setHourlyLabourCostLkr] = useState(850);
  const [avoidableLossPct, setAvoidableLossPct] = useState(1.8);
  const [implementationCostLkr, setImplementationCostLkr] = useState(350000);
  const [monthlySubscriptionCostLkr, setMonthlySubscriptionCostLkr] = useState(38000);

  const scaleFactor = currency === "USD" ? 300 : 1;
  const adminAutomationEfficiency = 0.65;

  const metrics = useMemo(() => {
    const safeRevenue = Math.max(0, monthlyRevenueLkr);
    const safeEmployees = Math.max(1, employees);
    const safeWeeklyHours = Math.max(0, weeklyAdminHoursPerEmployee);
    const safeHourlyCost = Math.max(0, hourlyLabourCostLkr);
    const safeLossPct = Math.max(0, avoidableLossPct);
    const safeImplCost = Math.max(0, implementationCostLkr);
    const safeSubCost = Math.max(0, monthlySubscriptionCostLkr);

    const totalMonthlyAdminHours = safeEmployees * safeWeeklyHours * 4.33;
    const estimatedTimeRecoveredHours =
      totalMonthlyAdminHours * adminAutomationEfficiency;
    const monthlyLabourSavings = estimatedTimeRecoveredHours * safeHourlyCost;
    const monthlyLossReduction = safeRevenue * (safeLossPct / 100);

    const grossMonthlyBenefit = monthlyLabourSavings + monthlyLossReduction;
    const netMonthlySavings = grossMonthlyBenefit - safeSubCost;
    const netAnnualSavings = netMonthlySavings * 12;

    const paybackMonths =
      netMonthlySavings > 0 ? safeImplCost / netMonthlySavings : null;

    return {
      estimatedTimeRecoveredHours,
      netMonthlySavings,
      netAnnualSavings,
      paybackMonths,
    };
  }, [
    monthlyRevenueLkr,
    employees,
    weeklyAdminHoursPerEmployee,
    hourlyLabourCostLkr,
    avoidableLossPct,
    implementationCostLkr,
    monthlySubscriptionCostLkr,
  ]);

  const inputClass =
    "mt-1.5 w-full rounded-xl bg-[#171722] px-3.5 py-2.5 font-mono text-sm text-white shadow-xs focus:outline-none focus:ring-2 focus:ring-[#8C67CE]";

  const unitLabel = currency === "LKR" ? "Rs." : "$";

  return (
    <section id="roi-calculator" className="relative bg-[#060609] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={t.roi.eyebrow}
            title={t.roi.title}
            description={t.roi.subtitle}
          />
          <Badge variant="amber" className="w-fit">
            {currency} Mode · {t.roi.disclaimer}
          </Badge>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Borderless #F7F7FA Inputs */}
          <div className="lg:col-span-7 rounded-[32px] bg-[#0F0F16] p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="roi-rev" className="block text-xs font-medium text-zinc-400">
                  Monthly Revenue ({unitLabel})
                </label>
                <input
                  id="roi-rev"
                  type="number"
                  min={0}
                  value={Math.round(monthlyRevenueLkr / scaleFactor)}
                  onChange={(e) =>
                    setMonthlyRevenueLkr((Number(e.target.value) || 0) * scaleFactor)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="roi-emp" className="block text-xs font-medium text-zinc-400">
                  Employees
                </label>
                <input
                  id="roi-emp"
                  type="number"
                  min={1}
                  value={employees}
                  onChange={(e) => setEmployees(Math.max(1, Number(e.target.value) || 1))}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="roi-hrs" className="block text-xs font-medium text-zinc-400">
                  Admin Hours / Staff / Week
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
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="roi-cost" className="block text-xs font-medium text-zinc-400">
                  Hourly Labour Cost ({unitLabel})
                </label>
                <input
                  id="roi-cost"
                  type="number"
                  min={0}
                  value={Math.round(hourlyLabourCostLkr / scaleFactor)}
                  onChange={(e) =>
                    setHourlyLabourCostLkr((Number(e.target.value) || 0) * scaleFactor)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="roi-loss" className="block text-xs font-medium text-zinc-400">
                  Avoidable Losses (%)
                </label>
                <input
                  id="roi-loss"
                  type="number"
                  min={0}
                  max={25}
                  step={0.1}
                  value={avoidableLossPct}
                  onChange={(e) => setAvoidableLossPct(Number(e.target.value) || 0)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="roi-impl" className="block text-xs font-medium text-zinc-400">
                  Setup Cost ({unitLabel})
                </label>
                <input
                  id="roi-impl"
                  type="number"
                  min={0}
                  value={Math.round(implementationCostLkr / scaleFactor)}
                  onChange={(e) =>
                    setImplementationCostLkr((Number(e.target.value) || 0) * scaleFactor)
                  }
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="roi-sub" className="block text-xs font-medium text-zinc-400">
                  Monthly Software Cost ({unitLabel})
                </label>
                <input
                  id="roi-sub"
                  type="number"
                  min={0}
                  value={Math.round(monthlySubscriptionCostLkr / scaleFactor)}
                  onChange={(e) =>
                    setMonthlySubscriptionCostLkr(
                      (Number(e.target.value) || 0) * scaleFactor
                    )
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Borderless #F7F7FA Outputs */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[32px] bg-[#0F0F16] p-6 sm:p-8">
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#171722] p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>{t.roi.monthlySavings}</span>
                  <Wallet className="h-4 w-4 text-[#15AD41]" />
                </div>
                <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-white">
                  {formatAmount(metrics.netMonthlySavings)}
                </p>
              </div>

              <div className="rounded-2xl bg-[#171722] p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>{t.roi.annualSavings}</span>
                  <TrendingUp className="h-4 w-4 text-[#B79CF0]" />
                </div>
                <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#B79CF0]">
                  {formatAmount(metrics.netAnnualSavings)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#171722] p-4 shadow-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>{t.roi.timeRecovered}</span>
                    <Clock className="h-3.5 w-3.5 text-[#B79CF0]" />
                  </div>
                  <p className="mt-2 font-mono text-xl font-bold text-white">
                    {Math.round(metrics.estimatedTimeRecoveredHours)} hrs/mo
                  </p>
                </div>

                <div className="rounded-2xl bg-[#171722] p-4 shadow-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>{t.roi.payback}</span>
                    <Calculator className="h-3.5 w-3.5 text-[#15AD41]" />
                  </div>
                  <p className="mt-2 font-mono text-xl font-bold text-white">
                    {metrics.paybackMonths !== null
                      ? `${metrics.paybackMonths.toFixed(1)} mo`
                      : "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-[11px] text-zinc-500">{t.roi.disclaimer}</p>
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => openDemoModal("Business ROI Assessment")}
              >
                Validate in a Free Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
