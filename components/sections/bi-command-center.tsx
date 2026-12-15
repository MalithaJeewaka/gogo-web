"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  ShieldAlert,
  TrendingUp,
  Wallet,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { convertFromLkr } from "@/lib/currency";
import {
  biDemoDatasets,
  type BiActionItem,
  type DemoModeKey,
} from "@/lib/bi-demo-data";
import { cn } from "@/lib/utils";

const modes: Array<{ key: DemoModeKey; label: string }> = [
  { key: "retail", label: "Retail" },
  { key: "distribution", label: "Distribution" },
  { key: "hospitality", label: "Hospitality" },
  { key: "construction", label: "Construction" },
];

function parseCurrencyNumber(formatted: string): number {
  const digits = formatted.replace(/[^\d]/g, "");
  return Number(digits) || 0;
}

export function BiCommandCenter() {
  const { t, currency, formatAmount } = useLocaleCurrency();
  const [activeMode, setActiveMode] = useState<DemoModeKey>("retail");
  const [selectedAction, setSelectedAction] = useState<BiActionItem | null>(
    biDemoDatasets.retail.actionCentre[0]
  );
  const [resolvedIds, setResolvedIds] = useState<Record<string, boolean>>({});

  const dataset = biDemoDatasets[activeMode];

  const handleModeChange = (mode: DemoModeKey) => {
    setActiveMode(mode);
    setSelectedAction(biDemoDatasets[mode].actionCentre[0] ?? null);
  };

  const handleResolveAction = (id: string) => {
    const compositeKey = `${activeMode}:${id}`;
    setResolvedIds((prev) => ({ ...prev, [compositeKey]: true }));
  };

  const revVal = convertFromLkr(parseCurrencyNumber(dataset.kpis.revenue), currency);
  const profVal = convertFromLkr(parseCurrencyNumber(dataset.kpis.grossProfit), currency);
  const cashVal = convertFromLkr(parseCurrencyNumber(dataset.kpis.cashCollected), currency);
  const outVal = convertFromLkr(parseCurrencyNumber(dataset.kpis.outstanding), currency);
  const moneyPrefix = currency === "LKR" ? "Rs. " : "$";

  return (
    <section id="bi-command" className="relative bg-[#060609] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={t.bi.eyebrow}
            title={t.bi.title}
            description={t.bi.subtitle}
          />
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <Badge variant="amber">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FBCA00]" />
              {t.bi.demoTag} · {currency}
            </Badge>
            <div className="inline-flex flex-wrap gap-1 rounded-full bg-[#0F0F16] p-1">
              {modes.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => handleModeChange(m.key)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    activeMode === m.key
                      ? "bg-[#18181B] text-white shadow-xs"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Borderless Command Center */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-[32px] bg-[#0F0F16] p-5 sm:p-8"
        >
          {/* 4 KPI Cards (Borderless white islands inside #F7F7FA) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-[#171722] p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{t.bi.revenue}</span>
                <TrendingUp className="h-4 w-4 text-[#15AD41]" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
                <AnimatedCounter value={revVal} prefix={moneyPrefix} />
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#15AD41]">
                {dataset.kpis.revenueDelta}
              </p>
            </div>

            <div className="rounded-2xl bg-[#171722] p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{t.bi.profit}</span>
                <Activity className="h-4 w-4 text-[#B79CF0]" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
                <AnimatedCounter value={profVal} prefix={moneyPrefix} />
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#B79CF0]">
                {dataset.kpis.marginPct}
              </p>
            </div>

            <div className="rounded-2xl bg-[#171722] p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{t.bi.collected}</span>
                <Wallet className="h-4 w-4 text-[#B79CF0]" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
                <AnimatedCounter value={cashVal} prefix={moneyPrefix} />
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                {dataset.kpis.cashRatio}
              </p>
            </div>

            <div className="rounded-2xl bg-[#171722] p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{t.bi.outstanding}</span>
                <Clock className="h-4 w-4 text-[#FC5A78]" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
                <AnimatedCounter value={outVal} prefix={moneyPrefix} />
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#FC5A78]">
                {dataset.kpis.overdueCount}
              </p>
            </div>
          </div>

          {/* Chart + Interactive Action Centre */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl bg-[#171722] p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">
                  Sales &amp; Gross Profit ({currency})
                </h3>
                <div className="flex items-center gap-3 text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#8C67CE]" />
                    Revenue
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#15AD41]" />
                    Profit
                  </span>
                </div>
              </div>

              <div className="mt-4 h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={dataset.chartData.map((d) => ({
                      ...d,
                      revenueDisplay: Math.round(convertFromLkr(d.revenue, currency)),
                      profitDisplay: Math.round(convertFromLkr(d.profit, currency)),
                    }))}
                    margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="revGradStudio" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8C67CE" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#8C67CE" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="profGradStudio" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#15AD41" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#15AD41" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(24,24,27,0.06)" strokeDasharray="3 3" />
                    <XAxis
                      dataKey="hour"
                      stroke="#71717A"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#71717A"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) =>
                        val >= 1000 ? `${Math.round(val / 1000)}k` : String(val)
                      }
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        border: "none",
                        boxShadow: "0 12px 32px rgba(24,24,27,0.12)",
                        borderRadius: "14px",
                        fontSize: "12px",
                        color: "#18181B",
                      }}
                      formatter={(value) =>
                        currency === "LKR"
                          ? `Rs. ${Number(value ?? 0).toLocaleString("en-LK")}`
                          : `$${Number(value ?? 0).toLocaleString("en-US")}`
                      }
                    />
                    <Area
                      type="monotone"
                      dataKey="revenueDisplay"
                      name="Revenue"
                      stroke="#8C67CE"
                      strokeWidth={2.4}
                      fill="url(#revGradStudio)"
                    />
                    <Area
                      type="monotone"
                      dataKey="profitDisplay"
                      name="Gross Profit"
                      stroke="#15AD41"
                      strokeWidth={2.4}
                      fill="url(#profGradStudio)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#0F0F16] px-4 py-2.5 text-xs">
                <span className="text-zinc-400">Inventory Health</span>
                <span className="font-mono font-semibold text-[#15AD41]">
                  {dataset.inventoryHealth.healthyPct}% Optimal ·{" "}
                  {dataset.inventoryHealth.lowStockCount} Low Stock
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#171722] p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-[#B79CF0]" />
                    <h3 className="text-sm font-semibold text-white">
                      {t.bi.actionTitle}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[#B79CF0]">
                    TAP TO ACT
                  </span>
                </div>

                <div className="mt-3.5 space-y-2">
                  {dataset.actionCentre.map((item) => {
                    const isSelected = selectedAction?.id === item.id;
                    const isResolved = resolvedIds[`${activeMode}:${item.id}`];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedAction(item)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all cursor-pointer",
                          isSelected
                            ? "bg-[#8C67CE]/12 text-white"
                            : "bg-[#0F0F16] hover:bg-[#1C1C28]"
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {isResolved ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15AD41]" />
                          ) : item.severity === "critical" ? (
                            <AlertOctagon className="h-4 w-4 shrink-0 text-[#FC5A78]" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 shrink-0 text-[#FBCA00]" />
                          )}
                          <span
                            className={cn(
                              "truncate text-xs font-medium",
                              isResolved ? "text-zinc-400 line-through" : "text-white"
                            )}
                          >
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {selectedAction && (
                  <motion.div
                    key={`${activeMode}-${selectedAction.id}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 rounded-xl bg-[#0F0F16] p-3.5 text-xs"
                  >
                    <p className="text-zinc-300">{selectedAction.recommendedAction}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold text-[#15AD41]">
                        {formatAmount(
                          parseCurrencyNumber(selectedAction.impactValue) || 195000
                        )}{" "}
                        impact
                      </span>
                      <button
                        type="button"
                        onClick={() => handleResolveAction(selectedAction.id)}
                        disabled={resolvedIds[`${activeMode}:${selectedAction.id}`]}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#18181B] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-opacity hover:opacity-90 disabled:bg-[#15AD41]/20 disabled:text-[#15AD41] cursor-pointer"
                      >
                        {resolvedIds[`${activeMode}:${selectedAction.id}`] ? (
                          <>
                            Queued
                            <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                          </>
                        ) : (
                          "Execute"
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
