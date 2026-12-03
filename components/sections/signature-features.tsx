"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  GitBranch,
  History,
  Layers,
  PackageSearch,
  ShieldAlert,
  Smartphone,
  SlidersHorizontal,
  TrendingUp,
  X,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Slider } from "@/components/ui/slider";
import { cn, formatLKR } from "@/lib/utils";

interface FeatureItem {
  id: string;
  name: string;
  description: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
}

const signatureCapabilities: FeatureItem[] = [
  {
    id: "profit",
    name: "Profit Intelligence",
    description:
      "Discover which products, customers and branches actually generate profit.",
    tag: "Margin Ledger Engine",
    icon: TrendingUp,
  },
  {
    id: "loss",
    name: "Loss Prevention",
    description:
      "Identify unmatched transactions, duplicate payments, stock discrepancies and unauthorised discounts using configurable business rules.",
    tag: "Rule-Based Audit",
    icon: ShieldAlert,
  },
  {
    id: "workflow",
    name: "Workflow Studio",
    description:
      "Create automated business workflows without writing code.",
    tag: "No-Code Rules",
    icon: GitBranch,
  },
  {
    id: "cashflow",
    name: "Cash Flow Simulator",
    description:
      "Understand future cash requirements through interactive financial scenarios.",
    tag: "Scenario Modelling",
    icon: SlidersHorizontal,
  },
  {
    id: "approvals",
    name: "Digital Approval Center",
    description:
      "Review and approve business decisions directly from a smartphone.",
    tag: "Mobile Governance",
    icon: Smartphone,
  },
  {
    id: "traceability",
    name: "Transaction Traceability",
    description:
      "Follow every transaction from its creation to final settlement.",
    tag: "Immutable Trail",
    icon: Layers,
  },
  {
    id: "inventory",
    name: "Inventory Health",
    description:
      "Identify dead stock, slow-moving products, expiring inventory and replenishment requirements.",
    tag: "Stock Diagnostics",
    icon: PackageSearch,
  },
  {
    id: "replay",
    name: "Business Replay",
    description:
      "Review historical business records and investigate operational changes.",
    tag: "Time-Travel Audit",
    icon: History,
  },
];

function FeatureInteractiveStage({ featureId }: { featureId: string }) {
  const [collectionDays, setCollectionDays] = useState(21);
  const [restockSpend, setRestockSpend] = useState(450000);
  const [workflowActive, setWorkflowActive] = useState(true);
  const [approvedItems, setApprovedItems] = useState<Record<string, string>>({});
  const [replayIndex, setReplayIndex] = useState(2);

  if (featureId === "profit") {
    const rows = [
      { label: "Colombo 03 Flagship · Beverage & Gourmet", rev: "Rs. 1,420,000", net: "Rs. 348,000", pct: 24.5, good: true },
      { label: "Wholesale Client · Metro Traders", rev: "Rs. 980,000", net: "Rs. 166,600", pct: 17.0, good: true },
      { label: "Promotional Electronics Bundle", rev: "Rs. 610,000", net: "Rs. 18,300", pct: 3.0, good: false },
    ];
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
          <span>True Net Profit Attribution (After Cost, Discounts &amp; Overheads)</span>
          <span className="font-mono text-[10px] text-zinc-500">RULE-COMPUTED</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.label}
            className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-white/8 dark:bg-white/[0.02]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-zinc-950 dark:text-white">{r.label}</span>
              <span
                className={cn(
                  "font-mono font-semibold tabular-nums",
                  r.good
                    ? "text-emerald-600 dark:text-emerald-300"
                    : "text-amber-600 dark:text-amber-300"
                )}
              >
                {r.net} ({r.pct}%)
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
              <div
                className={cn(
                  "h-full rounded-full",
                  r.good ? "bg-emerald-500 dark:bg-emerald-400" : "bg-amber-400"
                )}
                style={{ width: `${Math.min(100, r.pct * 3.5)}%` }}
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-zinc-500">
              Gross Turnover: {r.rev}
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (featureId === "loss") {
    const rules = [
      {
        rule: "RULE-01 · Discount Threshold > 8%",
        event: "Invoice #9488 at Counter 03 applied 12.5% without supervisor PIN",
        severity: "Blocked",
      },
      {
        rule: "RULE-04 · Duplicate Supplier Bill Check",
        event: "Ref #SUP-7741 matches paid voucher from 14 Nov (Rs. 84,500)",
        severity: "Flagged",
      },
      {
        rule: "RULE-09 · Stock Variance > 2 Units",
        event: "Warehouse transfer #TRF-411 short 4 units on GRN scan",
        severity: "Escalated",
      },
    ];
    return (
      <div className="space-y-2.5">
        {rules.map((item) => (
          <div
            key={item.rule}
            className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 dark:border-rose-500/20 dark:bg-rose-500/[0.04]"
          >
            <div>
              <p className="font-mono text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                {item.rule}
              </p>
              <p className="mt-1 text-xs text-zinc-800 dark:text-zinc-200">{item.event}</p>
            </div>
            <span className="shrink-0 rounded-full border border-rose-300 bg-rose-100 px-2.5 py-0.5 font-mono text-[10px] font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200">
              {item.severity}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (featureId === "workflow") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
            Visual Rule Pipeline · Zero Code
          </span>
          <button
            type="button"
            onClick={() => setWorkflowActive((p) => !p)}
            className={cn(
              "rounded-full px-3 py-1 font-mono text-[10px] font-semibold transition-colors cursor-pointer",
              workflowActive
                ? "bg-emerald-100 text-emerald-700 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30"
                : "bg-zinc-200 text-zinc-600 border border-zinc-300 dark:bg-zinc-800 dark:text-zinc-400 dark:border-white/10"
            )}
          >
            {workflowActive ? "STATUS: ACTIVE" : "STATUS: PAUSED"}
          </button>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {[
            { step: "TRIGGER", title: "Stock < Minimum", sub: "Any branch SKU drops below 7-day buffer" },
            { step: "CONDITION", title: "Supplier Lead > 3d", sub: "Verify open POs don't already exist" },
            { step: "ACTION", title: "Draft PO + Notify", sub: "Route to Director Approval Center" },
          ].map((node, i) => (
            <div
              key={node.step}
              className="relative rounded-xl border border-violet-200 bg-violet-50/60 p-3.5 dark:border-violet-500/25 dark:bg-violet-500/[0.05]"
            >
              <span className="font-mono text-[10px] font-semibold text-[#8A64D6] dark:text-violet-300">
                0{i + 1} · {node.step}
              </span>
              <p className="mt-1 text-xs font-semibold text-zinc-950 dark:text-white">{node.title}</p>
              <p className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">{node.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (featureId === "cashflow") {
    const baseCash = 1850000;
    const projectedInflow = Math.round(1450000 * (30 / collectionDays));
    const projectedBalance = baseCash + projectedInflow - restockSpend - 620000;
    return (
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-white/10 dark:bg-white/[0.02]">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-600 dark:text-zinc-400">Avg. Debtor Collection</span>
              <span className="font-mono font-medium text-zinc-950 dark:text-white">{collectionDays} days</span>
            </div>
            <Slider
              className="mt-3"
              value={[collectionDays]}
              min={7}
              max={60}
              step={1}
              onValueChange={(v) => setCollectionDays(v[0] ?? 21)}
            />
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-white/10 dark:bg-white/[0.02]">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-600 dark:text-zinc-400">Planned Inventory Spend</span>
              <span className="font-mono font-medium text-zinc-950 dark:text-white">{formatLKR(restockSpend)}</span>
            </div>
            <Slider
              className="mt-3"
              value={[restockSpend]}
              min={150000}
              max={1500000}
              step={50000}
              onValueChange={(v) => setRestockSpend(v[0] ?? 450000)}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-violet-200 bg-violet-50/70 p-4 dark:border-violet-500/25 dark:bg-violet-500/[0.06]">
          <div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">Projected 30-Day Closing Cash (Demo)</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-white">
              {formatLKR(projectedBalance)}
            </p>
          </div>
          <span
            className={cn(
              "rounded-full px-3 py-1 font-mono text-xs font-medium",
              projectedBalance > 1200000
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
            )}
          >
            {projectedBalance > 1200000 ? "Healthy Liquidity Buffer" : "Tight Working Capital"}
          </span>
        </div>
      </div>
    );
  }

  if (featureId === "approvals") {
    const queue = [
      { id: "PO-881", title: "Restock PO #881 · Colombo Hub", amount: "Rs. 312,000" },
      { id: "CR-109", title: "Credit Limit Override · Samanala Stores", amount: "Rs. 180,000" },
    ];
    return (
      <div className="space-y-2.5">
        {queue.map((item) => {
          const decision = approvedItems[item.id];
          return (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div>
                <p className="text-xs font-semibold text-zinc-950 dark:text-white">{item.title}</p>
                <p className="font-mono text-[11px] font-medium text-[#8A64D6] dark:text-violet-300">{item.amount}</p>
              </div>
              {decision ? (
                <span
                  className={cn(
                    "rounded-full px-3 py-1 font-mono text-[11px] font-medium",
                    decision === "approved"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                  )}
                >
                  {decision === "approved" ? "Approved by Director" : "Rejected"}
                </span>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setApprovedItems((p) => ({ ...p, [item.id]: "rejected" }))
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rose-300 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20 cursor-pointer"
                    aria-label={`Reject ${item.id}`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setApprovedItems((p) => ({ ...p, [item.id]: "approved" }))
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-black dark:hover:bg-emerald-400 cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Approve
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (featureId === "traceability") {
    const chain = [
      { stage: "01 · Order Created", meta: "ORD-8820 · 09:14 AM · Rep #04" },
      { stage: "02 · Credit Check Passed", meta: "Limit Rs. 500k · Current Bal Rs. 110k" },
      { stage: "03 · Warehouse Dispatched", meta: "Batch #B-402 · Van 02 Loaded" },
      { stage: "04 · Invoice & Settlement", meta: "INV-9482 · Cheque #4412 Cleared" },
    ];
    return (
      <div className="grid gap-2 sm:grid-cols-2">
        {chain.map((step) => (
          <div
            key={step.stage}
            className="rounded-xl border border-zinc-200 bg-white p-3 dark:border-white/10 dark:bg-white/[0.02]"
          >
            <p className="font-mono text-[11px] font-semibold text-[#8A64D6] dark:text-violet-300">
              {step.stage}
            </p>
            <p className="mt-1 text-xs text-zinc-700 dark:text-zinc-300">{step.meta}</p>
          </div>
        ))}
      </div>
    );
  }

  if (featureId === "inventory") {
    const buckets = [
      { label: "Expiring < 30 Days", count: "7 Batches", value: "Rs. 64,200" },
      { label: "Dead Stock (> 90d No Sale)", count: "14 SKUs", value: "Rs. 142,000" },
      { label: "Reorder Required Now", count: "12 SKUs", value: "Cover < 36h" },
    ];
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        {buckets.map((b) => (
          <div
            key={b.label}
            className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-white/10 dark:bg-white/[0.02]"
          >
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400">{b.label}</p>
            <p className="mt-2 font-mono text-lg font-bold text-zinc-950 dark:text-white">{b.count}</p>
            <p className="mt-1 font-mono text-[11px] font-medium text-[#8A64D6] dark:text-violet-300">{b.value}</p>
          </div>
        ))}
      </div>
    );
  }

  const timeline = [
    { time: "10:04 AM", actor: "Cashier 01", action: "Created Invoice #9480 · Rs. 14,500", diff: "Price: Standard Tier" },
    { time: "10:18 AM", actor: "Cashier 01", action: "Edited Item Qty & Applied 5% Promo", diff: "Total: Rs. 13,775" },
    { time: "11:02 AM", actor: "Branch Mgr", action: "Approved Stock Adjustment (+2 Units)", diff: "Reason: Damaged Return" },
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
        <span>Historical Record Scrubber</span>
        <span className="font-mono font-medium text-[#8A64D6] dark:text-violet-300">
          EVENT {replayIndex + 1} OF {timeline.length}
        </span>
      </div>
      <div className="flex gap-2">
        {timeline.map((ev, idx) => (
          <button
            key={ev.time}
            type="button"
            onClick={() => setReplayIndex(idx)}
            className={cn(
              "flex-1 rounded-xl border p-2.5 text-left transition-all cursor-pointer",
              replayIndex === idx
                ? "border-[#8A64D6] bg-violet-50 dark:border-violet-400/60 dark:bg-violet-500/15"
                : "border-zinc-200 bg-white opacity-75 hover:opacity-100 dark:border-white/8 dark:bg-white/[0.02] dark:opacity-70"
            )}
          >
            <p className="font-mono text-[10px] font-semibold text-[#8A64D6] dark:text-violet-300">{ev.time}</p>
            <p className="mt-0.5 text-[11px] font-medium text-zinc-950 dark:text-white">{ev.actor}</p>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-3.5 text-xs dark:border-white/10 dark:bg-black/50">
        <p className="font-medium text-zinc-950 dark:text-white">{timeline[replayIndex].action}</p>
        <p className="mt-1 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-300">
          State Snapshot: {timeline[replayIndex].diff}
        </p>
      </div>
    </div>
  );
}

export function SignatureFeaturesSection() {
  const [activeId, setActiveId] = useState<string>("profit");
  const activeFeature =
    signatureCapabilities.find((c) => c.id === activeId) ?? signatureCapabilities[0];

  return (
    <section
      id="signature-features"
      className="relative border-t border-zinc-200/80 bg-white dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Deterministic Software Capabilities"
            title="Built to do more than manage."
            description="Every capability below is engineered as transparent, rule-based enterprise software—giving owners strict financial governance without guesswork."
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {signatureCapabilities.map((item) => {
              const Icon = item.icon;
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer",
                    active
                      ? "border-[#8A64D6] bg-violet-50/80 shadow-[0_10px_28px_rgba(138,100,214,0.12)] dark:border-violet-500/45 dark:bg-violet-500/[0.09] dark:shadow-[0_10px_30px_rgba(139,92,246,0.12)]"
                      : "border-zinc-200 bg-[#FAFAFC] hover:border-zinc-300 hover:bg-white dark:border-white/8 dark:bg-white/[0.02] dark:hover:border-white/20 dark:hover:bg-white/[0.04]"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors",
                        active
                          ? "border-[#8A64D6] bg-[#8A64D6] text-white dark:border-violet-400/50 dark:bg-violet-500/20 dark:text-violet-200"
                          : "border-zinc-200 bg-white text-zinc-500 group-hover:text-zinc-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:group-hover:text-white"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-950 dark:text-white">
                        {item.name}
                      </p>
                      <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                        {item.tag}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      active
                        ? "text-[#8A64D6] dark:text-violet-300 translate-x-0.5"
                        : "text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-700 dark:group-hover:text-zinc-300"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="sticky top-28 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] dark:border-white/12 dark:bg-[#0a0a11] dark:shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 dark:border-white/8 pb-5">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
                        {activeFeature.tag}
                      </span>
                      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                        {activeFeature.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[10px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
                      <AlertTriangle className="h-3 w-3 text-[#8A64D6] dark:text-violet-300" />
                      INTERACTIVE DEMO
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {activeFeature.description}
                  </p>

                  <div className="mt-6 rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-4 sm:p-5 dark:border-white/8 dark:bg-[#06060a]">
                    <FeatureInteractiveStage featureId={activeFeature.id} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
