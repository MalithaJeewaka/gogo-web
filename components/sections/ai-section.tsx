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
      className="relative overflow-hidden border-t border-white/8 bg-[#06060b] py-24 sm:py-32"
    >
      {/* Subtle electric violet/indigo ambient core */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/12 blur-[150px]"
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

        {/* Animated Intelligence Layer Architecture */}
        <div className="mt-12 rounded-3xl border border-indigo-500/25 bg-[#090912]/90 p-6 sm:p-8 shadow-[0_30px_90px_rgba(79,70,229,0.12)]">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Layer 1: Sources */}
            <div className="lg:col-span-3 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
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
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-violet-300" />
                    <div>
                      <p className="text-xs font-semibold text-white">{src.label}</p>
                      <p className="text-[11px] text-zinc-400">{src.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Layer 2: Central Animated Intelligence Core */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full rounded-3xl border border-violet-500/35 bg-gradient-to-b from-violet-950/30 to-black/60 p-6 text-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/50 bg-violet-500/20 text-violet-200 shadow-[0_0_32px_rgba(139,92,246,0.35)]"
                >
                  <BrainCircuit className="h-7 w-7" />
                </motion.div>

                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-violet-300">
                  GOGO Intelligence Layer
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-white">
                  {selectedAi.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  {selectedAi.description}
                </p>

                <div className="mt-4 rounded-xl border border-white/10 bg-black/50 px-3 py-2.5 font-mono text-[10px] text-indigo-200">
                  {selectedAi.pipeline}
                </div>
              </div>
            </div>

            {/* Layer 3: Governance & Human Oversight */}
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                03 · Outcome &amp; Governance
              </p>
              <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  Human-Supervised Execution
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  We design AI modules around verifiable business data and explicit human approval gates—never deploying unverified black-box automation on financial ledgers.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-xs text-zinc-400">
                <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  Transparent Roadmap Notice
                </span>
                <p className="mt-1 leading-relaxed">
                  Capabilities shown here are engineered through custom AI implementation projects and ongoing R&amp;D engagements tailored to client readiness.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 8 AI Solution Concepts Grid */}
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
                    ? "border-violet-400/55 bg-violet-500/[0.1]"
                    : "border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                )}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl border",
                      active
                        ? "border-violet-400/50 bg-violet-500/20 text-violet-200"
                        : "border-white/10 bg-white/[0.04] text-zinc-400 group-hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">
                    CONCEPT
                  </span>
                </div>
                <h4 className="mt-4 text-sm font-semibold text-white">
                  {concept.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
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
