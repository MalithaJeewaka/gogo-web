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
  CheckCircle2,
  Clock,
  Layers,
  Package,
  ShieldAlert,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/components/layout/theme-provider";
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

export function BiCommandCenter() {
  const { theme } = useTheme();
  const [activeMode, setActiveMode] = useState<DemoModeKey>("retail");
  const [selectedAction, setSelectedAction] = useState<BiActionItem | null>(
    biDemoDatasets.retail.actionCentre[0]
  );
  const [resolvedIds, setResolvedIds] = useState<Record<string, boolean>>({});

  const dataset = biDemoDatasets[activeMode];
  const isLight = theme === "light";

  const handleModeChange = (mode: DemoModeKey) => {
    setActiveMode(mode);
    setSelectedAction(biDemoDatasets[mode].actionCentre[0] ?? null);
  };

  const handleResolveAction = (id: string) => {
    const compositeKey = `${activeMode}:${id}`;
    setResolvedIds((prev) => ({ ...prev, [compositeKey]: true }));
  };

  return (
    <section
      id="bi-command"
      className="relative border-t border-zinc-200/80 bg-[#FAFAFC] dark:border-white/8 dark:bg-[#06060a] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute right-0 top-24 h-[420px] w-[520px] rounded-full bg-violet-300/20 dark:bg-indigo-600/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Interactive Business Intelligence"
            title="What if you could see everything happening in your business?"
            description="Explore a live demonstration command centre across four industries. Switch operational modes or click action items to inspect real-time control."
          />
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <Badge variant="amber">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
              All figures shown are illustrative demonstration data
            </Badge>
            <div className="inline-flex flex-wrap gap-1 rounded-full border border-zinc-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
              {modes.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => handleModeChange(m.key)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    activeMode === m.key
                      ? "bg-[#0B0B10] text-white dark:bg-white dark:text-[#050507] shadow-sm"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Command Center Shell */}
        <motion.div
          key={activeMode}
          initial={{ opacity: 0.5, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-10 rounded-3xl border border-zinc-200/90 bg-white p-4 sm:p-6 lg:p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:border-white/12 dark:bg-[#09090f]/95 dark:shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
        >
          {/* Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 dark:border-white/8 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                  GOGO Command Center · {dataset.label} Mode
                </span>
              </div>
              <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">{dataset.subtitle}</p>
            </div>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[10px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400">
              DEMO DATASET · LKR
            </span>
          </div>

          {/* 4 Primary Financial KPIs */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                <span>Today&apos;s Revenue</span>
                <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-white">
                {dataset.kpis.revenue}
              </p>
              <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                {dataset.kpis.revenueDelta}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                <span>Gross Profit</span>
                <Activity className="h-4 w-4 text-[#8A64D6] dark:text-violet-400" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-white">
                {dataset.kpis.grossProfit}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#8A64D6] dark:text-violet-300">
                {dataset.kpis.marginPct}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                <span>Cash Collected</span>
                <Wallet className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-white">
                {dataset.kpis.cashCollected}
              </p>
              <p className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
                {dataset.kpis.cashRatio}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-300/80 bg-amber-50/70 p-4 dark:border-amber-500/20 dark:bg-amber-500/[0.04]">
              <div className="flex items-center justify-between text-xs text-amber-800 dark:text-amber-200/80">
                <span>Outstanding Payments</span>
                <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-white">
                {dataset.kpis.outstanding}
              </p>
              <p className="mt-1 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                {dataset.kpis.overdueCount}
              </p>
            </div>
          </div>

          {/* Middle Bento */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Sales & Margin Chart + Inventory Health */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-5 dark:border-white/10 dark:bg-white/[0.02]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      Intraday Sales &amp; Gross Profit Performance
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Synchronised revenue vs margin curve (Demo LKR)
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                      <span className="h-2 w-2 rounded-full bg-[#8A64D6]" />
                      Revenue
                    </span>
                    <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Gross Profit
                    </span>
                  </div>
                </div>

                <div className="mt-4 h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={dataset.chartData}
                      margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8a64d6" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#8a64d6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        stroke={isLight ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.06)"}
                        strokeDasharray="3 3"
                      />
                      <XAxis
                        dataKey="hour"
                        stroke={isLight ? "#64748b" : "#71717a"}
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke={isLight ? "#64748b" : "#71717a"}
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(val) => `${Math.round(val / 1000)}k`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: isLight ? "#ffffff" : "#0c0c14",
                          border: isLight
                            ? "1px solid rgba(15,23,42,0.12)"
                            : "1px solid rgba(255,255,255,0.12)",
                          borderRadius: "12px",
                          fontSize: "12px",
                          color: isLight ? "#0b0b10" : "#ffffff",
                        }}
                        formatter={(value) =>
                          `Rs. ${Number(value ?? 0).toLocaleString("en-LK")}`
                        }
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="#8a64d6"
                        strokeWidth={2.2}
                        fill="url(#revGrad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="profit"
                        name="Gross Profit"
                        stroke="#10b981"
                        strokeWidth={2.2}
                        fill="url(#profGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Inventory Health + Branch Performance */}
              <div className="grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-5 rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-4 dark:border-white/10 dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-white">
                      Inventory Health
                    </span>
                    <Package className="h-4 w-4 text-[#8A64D6] dark:text-violet-400" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-bold text-zinc-950 dark:text-white tabular-nums">
                      {dataset.inventoryHealth.healthyPct}%
                    </span>
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Optimal Cover</span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#8A64D6] transition-all duration-500"
                      style={{ width: `${dataset.inventoryHealth.healthyPct}%` }}
                    />
                  </div>
                  <div className="mt-4 space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
                    <div className="flex justify-between">
                      <span>Below Minimum</span>
                      <span className="font-mono font-medium text-rose-600 dark:text-rose-300">
                        {dataset.inventoryHealth.lowStockCount} SKUs
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Overstock Ratio</span>
                      <span className="font-mono font-medium text-amber-600 dark:text-amber-300">
                        {dataset.inventoryHealth.overstockPct}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Slow / Dead Stock</span>
                      <span className="font-mono font-medium text-zinc-900 dark:text-zinc-200">
                        {dataset.inventoryHealth.deadStockValue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-7 rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-4 dark:border-white/10 dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-950 dark:text-white">
                      Branch / Unit Performance
                    </span>
                    <Layers className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {dataset.branches.map((branch) => (
                      <div
                        key={branch.name}
                        className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-white px-3 py-2 text-xs dark:border-white/6 dark:bg-white/[0.02]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-zinc-900 dark:text-zinc-100">
                            {branch.name}
                          </p>
                          <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                            Margin {branch.margin} · Fill {branch.fulfillment}%
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono font-semibold text-zinc-950 dark:text-white tabular-nums">
                            {branch.revenue}
                          </p>
                          <span
                            className={cn(
                              "text-[10px] font-medium",
                              branch.status === "Optimal"
                                ? "text-emerald-600 dark:text-emerald-400"
                                : branch.status === "Watch"
                                  ? "text-amber-600 dark:text-amber-300"
                                  : "text-rose-600 dark:text-rose-300"
                            )}
                          >
                            {branch.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Action Centre + Recent Transactions */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-2xl border border-violet-300/80 bg-gradient-to-b from-violet-50/75 to-white p-5 dark:border-violet-500/25 dark:from-violet-500/[0.06] dark:to-white/[0.01]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-[#8A64D6] dark:text-violet-300" />
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      Interactive Action Centre
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[#8A64D6] dark:text-violet-300">
                    CLICK TO INSPECT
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
                          "flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer",
                          isSelected
                            ? "border-[#8A64D6] bg-violet-100/70 dark:border-violet-400/60 dark:bg-violet-500/15"
                            : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-white/8 dark:bg-white/[0.02] dark:hover:border-white/20"
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {isResolved ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : item.severity === "critical" ? (
                            <AlertOctagon className="h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400" />
                          )}
                          <span
                            className={cn(
                              "truncate text-xs font-medium",
                              isResolved
                                ? "text-zinc-400 line-through"
                                : "text-zinc-900 dark:text-white"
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

                <AnimatePresence mode="wait">
                  {selectedAction && (
                    <motion.div
                      key={`${activeMode}-${selectedAction.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 rounded-xl border border-zinc-200 bg-white p-3.5 text-xs dark:border-white/10 dark:bg-black/50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8A64D6] dark:text-violet-300">
                          Recommended System Action
                        </span>
                        <span className="font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-300">
                          {selectedAction.impactValue}
                        </span>
                      </div>
                      <p className="mt-1.5 leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {selectedAction.detail}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 dark:border-white/8 pt-2.5">
                        <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                          {selectedAction.recommendedAction}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleResolveAction(selectedAction.id)}
                          disabled={resolvedIds[`${activeMode}:${selectedAction.id}`]}
                          className="rounded-full bg-[#0B0B10] px-3 py-1 text-[11px] font-semibold text-white transition-opacity hover:opacity-90 disabled:bg-emerald-100 disabled:text-emerald-700 dark:bg-white dark:text-[#050507] dark:disabled:bg-emerald-500/20 dark:disabled:text-emerald-300 cursor-pointer"
                        >
                          {resolvedIds[`${activeMode}:${selectedAction.id}`]
                            ? "Action Queued ✓"
                            : "Execute Action"}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-5 dark:border-white/10 dark:bg-white/[0.02]">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                    Recent Transactions
                  </h3>
                  <span className="font-mono text-[10px] text-zinc-500">
                    LIVE AUDIT STREAM
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {dataset.transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-white px-3 py-2 text-xs dark:border-white/6 dark:bg-white/[0.02]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-semibold text-[#8A64D6] dark:text-violet-300">
                            {tx.id}
                          </span>
                          <span className="truncate font-medium text-zinc-900 dark:text-zinc-100">
                            {tx.entity}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-500">
                          {tx.time} · {tx.type}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono font-semibold text-zinc-950 dark:text-white tabular-nums">
                          {tx.amount}
                        </p>
                        <span
                          className={cn(
                            "text-[10px] font-medium",
                            tx.status === "Settled"
                              ? "text-emerald-600 dark:text-emerald-400"
                              : tx.status === "Pending"
                                ? "text-amber-600 dark:text-amber-300"
                                : "text-rose-600 dark:text-rose-300"
                          )}
                        >
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
