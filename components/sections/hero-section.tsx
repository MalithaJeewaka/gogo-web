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
  { label: "Branch_Stock_v4.xlsx", tag: "Spreadsheet", x: "-translate-x-2", icon: FileSpreadsheet },
  { label: "Unmatched Receipt #402", tag: "Paper Slip", x: "translate-x-2", icon: Receipt },
  { label: "WhatsApp Order Thread", tag: "Manual Chat", x: "-translate-x-1", icon: Bell },
  { label: "Pending Reorder Check", tag: "Blind Spot", x: "translate-x-1", icon: AlertTriangle },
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
    <section className="relative min-h-[92vh] overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Subtle architectural background + Three.js connected field */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55" />
      <ConnectedFieldCanvas variant="hero" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]"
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
              className="inline-flex items-center gap-2.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
              </span>
              ENGINEERING THE FUTURE OF BUSINESS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 text-4xl font-bold tracking-[-0.04em] text-white sm:text-6xl lg:text-[64px] lg:leading-[1.03]"
            >
              Your Business.
              <span className="block min-h-[1.15em] bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingHeadlines[headlineIndex]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="inline-block"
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
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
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

            {/* Architecture trust strip (no fabricated metrics) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-xs"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                  Unified Core
                </p>
                <p className="mt-1 text-zinc-400">
                  POS, ERP, Stock & Ledger in real time
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                  Built in Sri Lanka
                </p>
                <p className="mt-1 text-zinc-400">
                  Engineered for local & regional commerce
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                  Automation First
                </p>
                <p className="mt-1 text-zinc-400">
                  Rule-driven workflows & executive alerts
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
            <div className="relative rounded-3xl border border-white/12 bg-[#0a0a10]/90 p-4 sm:p-6 shadow-[0_30px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
              {/* Top Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                  </div>
                  <span className="ml-2 font-mono text-[11px] text-zinc-400">
                    gogo-os://enterprise-core
                  </span>
                </div>

                <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setUnifiedMode(false)}
                    className={cn(
                      "rounded-full px-3 py-1 transition-all cursor-pointer",
                      !unifiedMode
                        ? "bg-rose-500/20 text-rose-200 border border-rose-500/30"
                        : "text-zinc-400 hover:text-white"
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
                        ? "bg-violet-600 text-white shadow-sm"
                        : "text-zinc-400 hover:text-white"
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
                    <div className="flex items-center justify-between rounded-xl border border-rose-500/25 bg-rose-500/[0.06] px-4 py-2.5 text-xs text-rose-200">
                      <span className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-rose-400" />
                        4 Disconnected Tools · Delayed Visibility · Manual Reconciliation
                      </span>
                      <button
                        type="button"
                        onClick={() => setUnifiedMode(true)}
                        className="inline-flex items-center gap-1 font-medium text-white underline underline-offset-4 cursor-pointer"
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
                            className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4"
                          >
                            <div className="flex items-center justify-between">
                              <Icon className="h-4 w-4 text-zinc-400" />
                              <span className="rounded-full bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] text-rose-300">
                                {frag.tag}
                              </span>
                            </div>
                            <p className="mt-3 font-mono text-xs text-zinc-200">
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
                    <div className="grid grid-cols-4 gap-2 text-center font-mono text-[10px] text-zinc-400">
                      {["POS Counters", "Warehouse", "Bank & Cash", "Workflows"].map(
                        (source) => (
                          <div
                            key={source}
                            className="rounded-lg border border-violet-500/20 bg-violet-500/[0.06] py-1.5 text-violet-200"
                          >
                            {source}
                          </div>
                        )
                      )}
                    </div>

                    {/* Unified Operating Metrics */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                        <div className="flex items-center justify-between text-[11px] text-zinc-400">
                          <span>Live Revenue</span>
                          <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                        </div>
                        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-white">
                          Rs. 842,500
                        </p>
                        <p className="mt-0.5 text-[10px] text-emerald-400">
                          4 Branches Synchronised
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                        <div className="flex items-center justify-between text-[11px] text-zinc-400">
                          <span>Cash & Treasury</span>
                          <Wallet className="h-3.5 w-3.5 text-violet-400" />
                        </div>
                        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-white">
                          Rs. 624,800
                        </p>
                        <p className="mt-0.5 text-[10px] text-zinc-400">
                          Auto-reconciled
                        </p>
                      </div>

                      <div className="col-span-2 sm:col-span-1 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                        <div className="flex items-center justify-between text-[11px] text-zinc-400">
                          <span>Inventory Integrity</span>
                          <Boxes className="h-3.5 w-3.5 text-indigo-400" />
                        </div>
                        <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-white">
                          99.4%
                        </p>
                        <p className="mt-0.5 text-[10px] text-amber-300">
                          12 SKUs queued for PO
                        </p>
                      </div>
                    </div>

                    {/* Connected Stream & Automation Log */}
                    <div className="rounded-2xl border border-white/8 bg-black/40 p-3.5">
                      <div className="flex items-center justify-between text-[11px] text-zinc-400">
                        <span className="flex items-center gap-1.5 font-medium text-zinc-200">
                          <Activity className="h-3.5 w-3.5 text-violet-400" />
                          Real-Time Operational Telemetry
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500">
                          DEMO PREVIEW
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        {[
                          {
                            icon: CheckCircle2,
                            color: "text-emerald-400",
                            title: "POS Batch #9482 posted to General Ledger",
                            meta: "Colombo 03 · Auto-synced",
                          },
                          {
                            icon: Workflow,
                            color: "text-violet-400",
                            title: "Workflow triggered: Credit Reminder → 18 accounts",
                            meta: "WhatsApp Queue · Rule #CR-04",
                          },
                          {
                            icon: ShieldCheck,
                            color: "text-amber-400",
                            title: "Approval requested: Restock PO #881 (Rs. 312,000)",
                            meta: "Waiting Director Tap",
                          },
                        ].map((row) => {
                          const Icon = row.icon;
                          return (
                            <div
                              key={row.title}
                              className="flex items-center justify-between gap-2 rounded-xl border border-white/6 bg-white/[0.02] px-3 py-2 text-xs"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Icon className={cn("h-3.5 w-3.5 shrink-0", row.color)} />
                                <span className="truncate text-zinc-200">{row.title}</span>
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
                        <Layers className="h-3.5 w-3.5 text-violet-400" />
                        Single source of truth across branches
                      </span>
                      <span className="font-mono text-violet-300">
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
