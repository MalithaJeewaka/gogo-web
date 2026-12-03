"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  Boxes,
  CheckCircle2,
  FileSpreadsheet,
  Layers,
  Receipt,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConnectedFieldCanvas } from "@/components/ui/connected-field-canvas";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { cn } from "@/lib/utils";

const rotatingHeadlines = [
  "Reimagined.",
  "Built to Perform.",
  "Designed to Evolve.",
  "Powered by Intelligence.",
];

const scatteredFragments = [
  { label: "Branch_Stock_v4.xlsx", tag: "Spreadsheet", icon: FileSpreadsheet },
  { label: "Unmatched Receipt #402", tag: "Paper Slip", icon: Receipt },
  { label: "WhatsApp Order Thread", tag: "Manual Chat", icon: Bell },
  { label: "Pending Reorder Check", tag: "Blind Spot", icon: AlertTriangle },
];

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [unifiedMode, setUnifiedMode] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % rotatingHeadlines.length);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-white dark:bg-[#050507] pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Architectural background + Three.js connected field */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70 dark:opacity-55" />
      <ConnectedFieldCanvas variant="hero" />

      {/* Cover.webp soft studio ambient orbs (Light mode) */}
      <div
        className="pointer-events-none absolute -left-28 -top-24 h-[420px] w-[420px] rounded-full bg-[#8A64D6]/30 blur-[120px] dark:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/3 -top-28 h-[320px] w-[460px] rounded-full bg-rose-400/25 blur-[120px] dark:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-[380px] w-[380px] rounded-full bg-amber-300/35 blur-[120px] dark:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[340px] w-[340px] rounded-full bg-amber-200/25 blur-[130px] dark:hidden"
        aria-hidden="true"
      />

      {/* Dark mode subtle violet spotlight */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 hidden h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px] dark:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Left Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-violet-300 bg-violet-50/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8A64D6] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8A64D6]" />
              </span>
              ENGINEERING THE FUTURE OF BUSINESS
            </motion.div>

            {/* Cover.webp inspired subtle pill accents on light mode */}
            <div className="mt-4 hidden flex-wrap items-center gap-2 sm:flex">
              <span className="rounded-full bg-[#8A64D6] px-3 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                ✦ AI Solutions
              </span>
              <span className="rounded-full bg-emerald-600 px-3 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                &gt;_ Software Dev
              </span>
              <span className="rounded-full bg-amber-400 px-3 py-0.5 text-[11px] font-semibold text-zinc-950 shadow-sm">
                Web &amp; Cloud Systems
              </span>
              <span className="rounded-full bg-rose-500 px-3 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                ✳ Digital Strategy
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-5 text-4xl font-bold tracking-[-0.04em] text-[#0B0B10] dark:text-white sm:text-6xl lg:text-[64px] lg:leading-[1.06]"
            >
              <span className="block">Your Business.</span>
              <span className="relative mt-1 grid">
                {/* Invisible sizers reserve the exact tallest wrapped height at every breakpoint */}
                {rotatingHeadlines.map((phrase) => (
                  <span
                    key={`sizer-${phrase}`}
                    aria-hidden="true"
                    className="col-start-1 row-start-1 invisible select-none pointer-events-none pb-1"
                  >
                    {phrase}
                  </span>
                ))}

                {/* Simultaneous overlapping crossfade + blur glide */}
                <AnimatePresence initial={false}>
                  <motion.span
                    key={rotatingHeadlines[headlineIndex]}
                    initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="col-start-1 row-start-1 pb-1 bg-gradient-to-r from-[#8A64D6] via-violet-600 to-amber-500 dark:from-white dark:via-violet-200 dark:to-violet-400 bg-clip-text text-transparent will-change-transform"
                  >
                    {rotatingHeadlines[headlineIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
            >
              We build powerful software, connected business systems and intelligent automation that help businesses operate smarter, move faster and grow with confidence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button variant="primary" size="lg" asChild>
                <Link href="#products">
                  Explore Our Solutions
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => openDemoModal()}
              >
                Book a Free Demo
              </Button>
            </motion.div>

            {/* Architecture trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-200 dark:border-white/10 pt-6 text-xs"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8A64D6] dark:text-violet-300">
                  Unified Core
                </p>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                  POS, ERP, Stock &amp; Ledger in real time
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8A64D6] dark:text-violet-300">
                  Built in Sri Lanka
                </p>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                  Engineered for local &amp; regional commerce
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8A64D6] dark:text-violet-300">
                  Automation First
                </p>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                  Rule-driven workflows &amp; executive alerts
                </p>
              </div>
            </motion.div>
          </div>

          {/* Interactive Scattered-to-Unified Operating System Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-zinc-200/90 bg-white/90 p-4 sm:p-6 shadow-[0_28px_80px_rgba(15,23,42,0.1)] dark:border-white/12 dark:bg-[#0a0a10]/90 dark:shadow-[0_30px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
              {/* Top Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 dark:border-white/8 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80 dark:bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90 dark:bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#8A64D6]" />
                  </div>
                  <span className="ml-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    gogo-os://enterprise-core
                  </span>
                </div>

                <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-0.5 text-[11px] dark:border-white/10 dark:bg-white/[0.04]">
                  <button
                    type="button"
                    onClick={() => setUnifiedMode(false)}
                    className={cn(
                      "rounded-full px-3 py-1 transition-all cursor-pointer",
                      !unifiedMode
                        ? "bg-rose-500 text-white shadow-sm dark:bg-rose-500/20 dark:text-rose-200 dark:border dark:border-rose-500/30"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    )}
                  >
                    Fragmented Data
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnifiedMode(true)}
                    className={cn(
                      "rounded-full px-3 py-1 transition-all cursor-pointer",
                      unifiedMode
                        ? "bg-[#8A64D6] text-white shadow-sm"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    )}
                  >
                    Unified OS
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!unifiedMode ? (
                  <motion.div
                    key="fragmented"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="mt-5 space-y-3"
                  >
                    <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/[0.06] dark:text-rose-200">
                      <span className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-rose-500 dark:text-rose-400" />
                        4 Disconnected Tools · Delayed Visibility · Manual Reconciliation
                      </span>
                      <button
                        type="button"
                        onClick={() => setUnifiedMode(true)}
                        className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 cursor-pointer"
                      >
                        Unify Now
                        <RefreshCw className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {scatteredFragments.map((frag, idx) => {
                        const Icon = frag.icon;
                        return (
                          <motion.div
                            key={frag.label}
                            initial={{ opacity: 0, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                            animate={{ opacity: 1, rotate: idx % 2 === 0 ? -1 : 1 }}
                            transition={{ delay: idx * 0.06 }}
                            className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/80 p-4 dark:border-white/15 dark:bg-white/[0.02]"
                          >
                            <div className="flex items-center justify-between">
                              <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                              <span className="rounded-full bg-rose-100 px-2 py-0.5 font-mono text-[10px] text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                                {frag.tag}
                              </span>
                            </div>
                            <p className="mt-3 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-200">
                              {frag.label}
                            </p>
                            <p className="mt-1 text-[11px] text-zinc-500">
                              Not synced with accounting or stock ledger
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="unified"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="mt-5 space-y-4"
                  >
                    {/* Live Input Streams Converging */}
                    <div className="grid grid-cols-4 gap-2 text-center font-mono text-[10px]">
                      {["POS Counters", "Warehouse", "Bank & Cash", "Workflows"].map(
                        (source) => (
                          <div
                            key={source}
                            className="rounded-lg border border-violet-200 bg-violet-50 py-1.5 font-medium text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/[0.06] dark:text-violet-200"
                          >
                            {source}
                          </div>
                        )
                      )}
                    </div>

                    {/* Unified Operating Metrics */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                        <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span>Live Revenue</span>
                          <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-zinc-950 dark:text-white">
                          Rs. 842,500
                        </p>
                        <p className="mt-0.5 text-[10px] text-emerald-600 dark:text-emerald-400">
                          4 Branches Synchronised
                        </p>
                      </div>

                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                        <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span>Cash &amp; Treasury</span>
                          <Wallet className="h-3.5 w-3.5 text-[#8A64D6] dark:text-violet-400" />
                        </div>
                        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-zinc-950 dark:text-white">
                          Rs. 624,800
                        </p>
                        <p className="mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                          Auto-reconciled
                        </p>
                      </div>

                      <div className="col-span-2 sm:col-span-1 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                        <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span>Inventory Integrity</span>
                          <Boxes className="h-3.5 w-3.5 text-amber-500 dark:text-indigo-400" />
                        </div>
                        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-zinc-950 dark:text-white">
                          99.4%
                        </p>
                        <p className="mt-0.5 text-[10px] text-amber-600 dark:text-amber-300">
                          12 SKUs queued for PO
                        </p>
                      </div>
                    </div>

                    {/* Connected Stream & Automation Log */}
                    <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-3.5 dark:border-white/8 dark:bg-black/40">
                      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                        <span className="flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
                          <Activity className="h-3.5 w-3.5 text-[#8A64D6] dark:text-violet-400" />
                          Real-Time Operational Telemetry
                        </span>
                        <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                          DEMO PREVIEW
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        {[
                          {
                            icon: CheckCircle2,
                            color: "text-emerald-600 dark:text-emerald-400",
                            title: "POS Batch #9482 posted to General Ledger",
                            meta: "Colombo 03 · Auto-synced",
                          },
                          {
                            icon: Workflow,
                            color: "text-[#8A64D6] dark:text-violet-400",
                            title: "Workflow triggered: Credit Reminder → 18 accounts",
                            meta: "WhatsApp Queue · Rule #CR-04",
                          },
                          {
                            icon: ShieldCheck,
                            color: "text-amber-600 dark:text-amber-400",
                            title: "Approval requested: Restock PO #881 (Rs. 312,000)",
                            meta: "Waiting Director Tap",
                          },
                        ].map((row) => {
                          const Icon = row.icon;
                          return (
                            <div
                              key={row.title}
                              className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-white px-3 py-2 text-xs dark:border-white/6 dark:bg-white/[0.02]"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Icon className={cn("h-3.5 w-3.5 shrink-0", row.color)} />
                                <span className="truncate text-zinc-800 dark:text-zinc-200">{row.title}</span>
                              </div>
                              <span className="shrink-0 font-mono text-[10px] text-zinc-500">
                                {row.meta}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-1 text-[11px] text-zinc-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-[#8A64D6] dark:text-violet-400" />
                        Single source of truth across branches
                      </span>
                      <span className="font-mono font-medium text-[#8A64D6] dark:text-violet-300">
                        All systems connected
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
