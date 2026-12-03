"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AudioLines,
  Bot,
  BrainCircuit,
  Database,
  Eye,
  FileText,
  LineChart,
  MessageSquareText,
  Network,
  ShieldAlert,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const aiConcepts = [
  {
    id: "predictive",
    title: "Predictive business intelligence",
    description:
      "Forecast seasonal demand spikes, stockout windows, and cash-flow pressure using historical business patterns.",
    icon: LineChart,
    pipeline: "Historical Ledger → Time-Series Feature Model → Reorder & Cash Advisories",
  },
  {
    id: "anomaly",
    title: "Intelligent financial anomaly detection",
    description:
      "Spot subtle margin drift, irregular void patterns, and outlier expense entries beyond static threshold rules.",
    icon: ShieldAlert,
    pipeline: "Live Transaction Stream → Behavioural Baseline → Exception Review Queue",
  },
  {
    id: "engagement",
    title: "AI-powered customer engagement",
    description:
      "Automate context-aware product inquiries, order status responses, and smart follow-ups across customer channels.",
    icon: MessageSquareText,
    pipeline: "Customer Inquiry → Inventory & Order Context → Guided Response Draft",
  },
  {
    id: "voice",
    title: "Sinhala, Tamil and English voice processing",
    description:
      "Enable field teams and business owners to dictate stock checks, expense logs, or operational queries in local languages.",
    icon: AudioLines,
    pipeline: "Trilingual Speech Input → Intent & Entity Extraction → Structured System Entry",
  },
  {
    id: "document",
    title: "Document intelligence",
    description:
      "Extract supplier invoice line items, delivery notes, and purchase orders from scanned PDFs and photos into ERP records.",
    icon: FileText,
    pipeline: "Supplier Bill Scan → OCR & Line Validation → Draft GRN / Payable Entry",
  },
  {
    id: "vision",
    title: "Computer vision",
    description:
      "Support automated shelf monitoring, warehouse pallet verification, and quality inspection in industrial environments.",
    icon: Eye,
    pipeline: "Camera Feed → Visual Object Verification → Inventory / QA Event Log",
  },
  {
    id: "assistants",
    title: "Intelligent business assistants",
    description:
      "Ask natural-language questions about branch performance, overdue accounts, or slow SKUs with cited database answers.",
    icon: Bot,
    pipeline: "Executive Query → Read-Only SQL & Permission Guard → Verified Summary",
  },
  {
    id: "agents",
    title: "Autonomous workflows with human approval",
    description:
      "Multi-step agents that prepare draft purchase orders, reconciliations, and schedules—always gated by human sign-off.",
    icon: Workflow,
    pipeline: "Signal Detection → Draft Execution Plan → Mandatory Human Approval Gate",
  },
];

export function AiSection() {
  const [selectedAi, setSelectedAi] = useState(aiConcepts[0]);

  return (
    <section
      id="ai-intelligence"
      className="relative overflow-hidden border-t border-zinc-200/80 bg-[#FAFAFC] dark:border-white/8 dark:bg-[#06060b] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[720px] -translate-x-1/2 rounded-full bg-violet-300/25 dark:bg-indigo-600/12 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Applied AI Engineering · R&D & Custom Solutions"
            title="Beyond automation. Towards intelligence."
            description="The next generation of business software doesn't simply record what happened. It helps businesses understand, anticipate and act."
          />
          <Badge variant="amber" className="w-fit shrink-0">
            Custom Engineered &amp; Staged R&amp;D Capabilities
          </Badge>
        </div>

        <div className="mt-12 rounded-3xl border border-violet-300/80 bg-white/95 p-6 sm:p-8 shadow-[0_24px_70px_rgba(138,100,214,0.1)] dark:border-indigo-500/25 dark:bg-[#090912]/90 dark:shadow-[0_30px_90px_rgba(79,70,229,0.12)]">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-3 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                01 · Connected Sources
              </p>
              {[
                { label: "Business Data", sub: "POS, ERP, Financial Ledgers", icon: Database },
                { label: "Operational Systems", sub: "Warehouses, Fleet, Approvals", icon: Network },
                { label: "External Integrations", sub: "Banks, WhatsApp, Sensors", icon: BrainCircuit },
              ].map((src) => {
                const Icon = src.icon;
                return (
                  <div
                    key={src.label}
                    className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#8A64D6] dark:text-violet-300" />
                    <div>
                      <p className="text-xs font-semibold text-zinc-950 dark:text-white">{src.label}</p>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400">{src.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full rounded-3xl border border-violet-300 bg-gradient-to-b from-violet-50 to-amber-50/40 p-6 text-center dark:border-violet-500/35 dark:from-violet-950/30 dark:to-black/60">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/60 bg-[#8A64D6] text-white shadow-[0_10px_30px_rgba(138,100,214,0.3)] dark:border-violet-400/50 dark:bg-violet-500/20 dark:text-violet-200"
                >
                  <BrainCircuit className="h-7 w-7" />
                </motion.div>

                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A64D6] dark:text-violet-300">
                  GOGO Intelligence Layer
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-zinc-950 dark:text-white">
                  {selectedAi.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {selectedAi.description}
                </p>

                <div className="mt-4 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 font-mono text-[10px] text-violet-700 dark:border-white/10 dark:bg-black/50 dark:text-indigo-200">
                  {selectedAi.pipeline}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                03 · Outcome &amp; Governance
              </p>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-500/25 dark:bg-emerald-500/[0.04]">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  Human-Supervised Execution
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                  We design AI modules around verifiable business data and explicit human approval gates—never deploying unverified black-box automation on financial ledgers.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-400">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  Transparent Roadmap Notice
                </span>
                <p className="mt-1 leading-relaxed">
                  Capabilities shown here are engineered through custom AI implementation projects and ongoing R&amp;D engagements tailored to client readiness.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aiConcepts.map((concept) => {
            const Icon = concept.icon;
            const active = selectedAi.id === concept.id;
            return (
              <button
                key={concept.id}
                type="button"
                onClick={() => setSelectedAi(concept)}
                className={cn(
                  "group rounded-2xl border p-5 text-left transition-all cursor-pointer",
                  active
                    ? "border-[#8A64D6] bg-violet-50/80 shadow-sm dark:border-violet-400/55 dark:bg-violet-500/[0.1]"
                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-white/8 dark:bg-white/[0.02] dark:hover:border-white/20 dark:hover:bg-white/[0.04]"
                )}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl border",
                      active
                        ? "border-[#8A64D6] bg-[#8A64D6] text-white dark:border-violet-400/50 dark:bg-violet-500/20 dark:text-violet-200"
                        : "border-zinc-200 bg-zinc-50 text-zinc-600 group-hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:group-hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                    CONCEPT
                  </span>
                </div>
                <h4 className="mt-4 text-sm font-semibold text-zinc-950 dark:text-white">
                  {concept.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {concept.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
