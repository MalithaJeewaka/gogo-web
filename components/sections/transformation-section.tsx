"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Layers,
  Sparkles,
  Unplug,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Slider } from "@/components/ui/slider";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { cn } from "@/lib/utils";

const transformationPairs = [
  {
    before: "Scattered spreadsheets",
    after: "Unified business operations",
    beforeNote: "Conflicting Excel files across branches and accounts.",
    afterNote: "Every counter, store, and ledger updates one database in real time.",
  },
  {
    before: "Manual paperwork",
    after: "Automated workflows",
    beforeNote: "Handwritten slips, physical GRNs, and delayed signatures.",
    afterNote: "Approvals, alerts, and reminders execute automatically by rule.",
  },
  {
    before: "Missed customer inquiries",
    after: "Connected customer experiences",
    beforeNote: "Unanswered messages and forgotten credit follow-ups.",
    afterNote: "Consistent credit terms, digital receipts, and timely alerts.",
  },
  {
    before: "Untracked expenses",
    after: "Real-time financial visibility",
    beforeNote: "Petty cash and branch overheads discovered weeks too late.",
    afterNote: "Instant daily P&L, cash position, and branch margin clarity.",
  },
  {
    before: "Inventory discrepancies",
    after: "Complete inventory control",
    beforeNote: "Shelf counts never match ledger balances.",
    afterNote: "Batch, expiry, SKU velocity, and transfers accounted for.",
  },
  {
    before: "Disconnected systems",
    after: "Centralised management",
    beforeNote: "POS, warehouse, and accounting operating in silos.",
    afterNote: "Govern all outlets and teams from one command interface.",
  },
  {
    before: "Limited business visibility",
    after: "Actionable business insights",
    beforeNote: "Waiting until month-end to learn true profit.",
    afterNote: "Spot slow stock, overdue accounts, and margin leaks immediately.",
  },
];

export function TransformationSection() {
  const [clarityLevel, setClarityLevel] = useState<number>(85);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const isUnified = clarityLevel >= 50;
  const activePair = transformationPairs[selectedIdx];

  return (
    <section
      id="transformation"
      className="relative border-t border-zinc-200/80 bg-[#FAFAFC] dark:border-white/8 dark:bg-[#060609] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Operational Transformation"
            title="Your business deserves more than ordinary software."
            description="Slide between manual chaos and unified clarity, or tap any capability pill to compare the shift."
          />

          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-zinc-200 bg-[#171722] p-1 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            <button
              type="button"
              onClick={() => setClarityLevel(10)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                !isUnified
                  ? "bg-rose-500 text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              )}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => setClarityLevel(95)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                isUnified
                  ? "bg-[#8A64D6] text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              )}
            >
              After (GOGO OS)
            </button>
          </div>
        </div>

        {/* Interactive Slider + 3D Visual Stage */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Clean Interactive Chip Matrix (Minimal Text!) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-zinc-200 bg-[#171722] p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.02]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-rose-600 dark:text-rose-300">
                  MANUAL CHAOS
                </span>
                <span className="font-mono font-semibold text-[#8A64D6] dark:text-violet-300 tabular-nums">
                  {clarityLevel}% UNIFIED
                </span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-300">
                  GOGO OS
                </span>
              </div>
              <div className="mt-4">
                <Slider
                  value={[clarityLevel]}
                  min={0}
                  max={100}
                  step={1}
                  aria-label="Operational Clarity Spectrum"
                  onValueChange={(v) => setClarityLevel(v[0] ?? 50)}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {transformationPairs.map((pair, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={pair.before}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer",
                      active
                        ? isUnified
                          ? "border-[#8A64D6] bg-[#8A64D6] text-white shadow-sm"
                          : "border-rose-500 bg-rose-500 text-white shadow-sm"
                        : "border-zinc-200 bg-[#171722] text-zinc-300 hover:border-zinc-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/25"
                    )}
                  >
                    {isUnified ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 opacity-80" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 opacity-80" />
                    )}
                    <span>{isUnified ? pair.after : pair.before}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Perspective Comparison Stage */}
          <div className="lg:col-span-6">
            <TiltCard3D intensity={6} className="group">
              <div
                className={cn(
                  "rounded-3xl border p-6 sm:p-8 transition-colors duration-500 shadow-xl",
                  isUnified
                    ? "border-violet-300 bg-gradient-to-br from-violet-50/90 via-white to-amber-50/40 dark:border-violet-500/35 dark:from-violet-950/25 dark:via-[#0b0b12] dark:to-[#08080c]"
                    : "border-rose-300 bg-gradient-to-br from-rose-50/90 via-white to-zinc-50 dark:border-rose-500/30 dark:from-rose-950/20 dark:via-[#0b090c] dark:to-[#08080a]"
                )}
              >
                <div className="flex items-center justify-between border-b border-zinc-200/80 dark:border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    {isUnified ? (
                      <Sparkles className="h-5 w-5 text-[#8A64D6] dark:text-violet-400" />
                    ) : (
                      <Unplug className="h-5 w-5 text-rose-500 dark:text-rose-400" />
                    )}
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-200 dark:text-zinc-200">
                      {isUnified ? "Unified System State" : "Traditional Siloed State"}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    0{selectedIdx + 1} / 07
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${isUnified}-${selectedIdx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 space-y-5"
                  >
                    <div className="rounded-2xl border border-zinc-200/80 bg-white/90 p-5 dark:border-white/8 dark:bg-black/40">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-rose-600 dark:text-rose-300">
                        Before
                      </span>
                      <p className="mt-1 text-base font-semibold text-zinc-950 dark:text-white">
                        {activePair.before}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-400">
                        {activePair.beforeNote}
                      </p>
                    </div>

                    <div className="flex justify-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-300 bg-violet-100 text-[#8A64D6] dark:border-violet-500/40 dark:bg-violet-500/20 dark:text-violet-300">
                        <ArrowRight className="h-4 w-4 rotate-90" />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-emerald-300/80 bg-emerald-50/70 p-5 dark:border-emerald-500/25 dark:bg-emerald-500/[0.06]">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
                        After GOGO Digital Labs
                      </span>
                      <p className="mt-1 text-base font-semibold text-zinc-950 dark:text-white">
                        {activePair.after}
                      </p>
                      <p className="mt-1 text-xs text-zinc-300 dark:text-zinc-300">
                        {activePair.afterNote}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex items-center justify-between text-[11px] text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-[#8A64D6]" />
                    Tap any pill on the left to inspect
                  </span>
                  <span className="font-mono text-zinc-400">INTERACTIVE 3D</span>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  );
}
