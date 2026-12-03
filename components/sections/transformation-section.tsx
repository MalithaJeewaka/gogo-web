"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeftRight,
  CheckCircle2,
  FileWarning,
  Layers,
  ShieldCheck,
  Sparkles,
  Unplug,
  Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

const beforeItems = [
  {
    title: "Scattered spreadsheets",
    detail: "Conflicting versions across branch managers, stores, and accounts.",
  },
  {
    title: "Manual paperwork",
    detail: "Handwritten invoices, physical GRNs, and slow signature chasing.",
  },
  {
    title: "Missed customer inquiries",
    detail: "Unanswered messages, forgotten quotes, and lost repeat orders.",
  },
  {
    title: "Untracked expenses",
    detail: "Petty cash leaks and branch overheads noticed weeks too late.",
  },
  {
    title: "Inventory discrepancies",
    detail: "Shelf stock never matches ledger counts; shrinkage goes unseen.",
  },
  {
    title: "Disconnected systems",
    detail: "Billing, warehouse, and accounting operating in separate silos.",
  },
  {
    title: "Limited business visibility",
    detail: "Waiting until month-end to find out if the business actually profited.",
  },
];

const afterItems = [
  {
    title: "Unified business operations",
    detail: "Every branch, counter, and warehouse updating one real-time ledger.",
  },
  {
    title: "Real-time financial visibility",
    detail: "Instant daily P&L, cash position, and branch margin clarity.",
  },
  {
    title: "Automated workflows",
    detail: "Approvals, reorder alerts, and reminders triggered automatically.",
  },
  {
    title: "Complete inventory control",
    detail: "Batch, expiry, SKU velocity, and stock movement accounted for.",
  },
  {
    title: "Connected customer experiences",
    detail: "Consistent credit terms, digital receipts, and timely follow-ups.",
  },
  {
    title: "Actionable business insights",
    detail: "Surface slow stock, overdue accounts, and margin leaks immediately.",
  },
  {
    title: "Centralised management",
    detail: "Govern multiple locations from one executive command interface.",
  },
];

export function TransformationSection() {
  const [clarityLevel, setClarityLevel] = useState<number>(85);
  const [selectedView, setSelectedView] = useState<"split" | "before" | "after">("split");

  const isAfterDominant = clarityLevel >= 50;

  return (
    <section
      id="transformation"
      className="relative border-t border-white/8 bg-[#060609] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Operational Transformation"
            title="Your business deserves more than ordinary software."
            description="Drag the transformation control or switch perspectives to compare fragmented traditional operations against a unified GOGO digital architecture."
          />

          {/* Mode Toggle Pills */}
          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            {[
              { id: "before", label: "Before (Manual)" },
              { id: "split", label: "Side-by-Side" },
              { id: "after", label: "After (GOGO OS)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSelectedView(tab.id as "split" | "before" | "after");
                  if (tab.id === "before") setClarityLevel(10);
                  if (tab.id === "split") setClarityLevel(50);
                  if (tab.id === "after") setClarityLevel(95);
                }}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  selectedView === tab.id
                    ? "bg-white text-[#050507]"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Transformation Slider Bar */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  Interactive Operational Clarity Spectrum
                </p>
                <p className="text-xs text-zinc-400">
                  {isAfterDominant
                    ? "Unified System State: Real-time ledger, automated alerts, centralised visibility."
                    : "Traditional Fragmented State: Siloed sheets, delayed reporting, manual effort."}
                </p>
              </div>
            </div>
            <div className="font-mono text-xs text-violet-300 tabular-nums">
              SYSTEM INTEGRATION: {clarityLevel}%
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <span className="shrink-0 font-mono text-[11px] text-rose-300/90">
              FRAGMENTED
            </span>
            <Slider
              value={[clarityLevel]}
              min={0}
              max={100}
              step={1}
              aria-label="Operational Clarity Spectrum"
              onValueChange={(v) => {
                const val = v[0] ?? 50;
                setClarityLevel(val);
                if (val < 25) setSelectedView("before");
                else if (val > 75) setSelectedView("after");
                else setSelectedView("split");
              }}
            />
            <span className="shrink-0 font-mono text-[11px] text-emerald-300">
              UNIFIED OS
            </span>
          </div>
        </div>

        {/* Before / After Comparison Grid */}
        <div
          className={cn(
            "mt-8 grid gap-6 transition-all duration-300",
            selectedView === "split" ? "lg:grid-cols-2" : "lg:grid-cols-1 max-w-4xl mx-auto"
          )}
        >
          {/* BEFORE COLUMN */}
          {(selectedView === "split" || selectedView === "before") && (
            <motion.div
              layout
              className={cn(
                "rounded-3xl border p-6 sm:p-8 transition-all duration-300",
                clarityLevel > 70 && selectedView === "split"
                  ? "border-white/8 bg-[#09090d]/70 opacity-65 hover:opacity-100"
                  : "border-rose-500/25 bg-gradient-to-b from-rose-950/15 to-[#09090d]"
              )}
            >
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2.5">
                  <Unplug className="h-5 w-5 text-rose-400" />
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-rose-300">
                      Before Transformation
                    </span>
                    <h3 className="text-lg font-semibold text-white">
                      Traditional Disconnected Operations
                    </h3>
                  </div>
                </div>
                <FileWarning className="h-5 w-5 text-rose-400/70" />
              </div>

              <div className="mt-6 space-y-3">
                {beforeItems.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/6 bg-white/[0.02] p-3.5"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-zinc-500">
                          0{idx + 1}
                        </span>
                        <p className="text-sm font-medium text-zinc-100">
                          {item.title}
                        </p>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-400">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* AFTER COLUMN */}
          {(selectedView === "split" || selectedView === "after") && (
            <motion.div
              layout
              className={cn(
                "relative overflow-hidden rounded-3xl border p-6 sm:p-8 transition-all duration-300",
                clarityLevel < 30 && selectedView === "split"
                  ? "border-white/10 bg-[#0b0b12]/70 opacity-65 hover:opacity-100"
                  : "border-violet-500/35 bg-gradient-to-b from-violet-950/20 via-[#0c0c14] to-[#08080c] shadow-[0_24px_80px_rgba(139,92,246,0.12)]"
              )}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-violet-400" />
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-violet-300">
                      After GOGO Digital Labs
                    </span>
                    <h3 className="text-lg font-semibold text-white">
                      Connected Intelligent Enterprise
                    </h3>
                  </div>
                </div>
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              </div>

              <div className="mt-6 space-y-3">
                {afterItems.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-violet-500/15 bg-violet-500/[0.04] p-3.5 transition-colors hover:border-violet-400/35"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-violet-300">
                          0{idx + 1}
                        </span>
                        <p className="text-sm font-medium text-white">
                          {item.title}
                        </p>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-300/80">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs">
                <span className="flex items-center gap-2 text-zinc-300">
                  <Layers className="h-4 w-4 text-violet-400" />
                  Single Unified Operational Database
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300">
                  <Zap className="h-3.5 w-3.5" />
                  REAL-TIME SYNC
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
