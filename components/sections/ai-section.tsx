"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AudioLines,
  Bot,
  Database,
  Eye,
  FileText,
  LineChart,
  MessageSquareText,
  Network,
  ShieldAlert,
  ShieldCheck,
  Workflow,
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Ai3dCore } from "@/components/ui/ai-3d-core";
import { cn } from "@/lib/utils";

const aiConcepts = [
  {
    id: "predictive",
    title: "Predictive BI",
    description: "Forecast demand spikes, stockouts, and cash pressure.",
    icon: LineChart,
    colorHex: 0x8a64d6,
    pipeline: "Historical Ledger → Forecast Model → Reorder Advisories",
  },
  {
    id: "anomaly",
    title: "Anomaly Detection",
    description: "Spot subtle margin drift and irregular voids automatically.",
    icon: ShieldAlert,
    colorHex: 0xf43f5e,
    pipeline: "Live Transactions → Baseline Check → Exception Queue",
  },
  {
    id: "engagement",
    title: "Customer AI",
    description: "Context-aware product inquiries and order status replies.",
    icon: MessageSquareText,
    colorHex: 0x6366f1,
    pipeline: "Customer Message → Live Stock Context → Guided Draft",
  },
  {
    id: "voice",
    title: "Sinhala · Tamil · English Voice",
    description: "Dictate stock checks and expenses in local languages.",
    icon: AudioLines,
    colorHex: 0xf59e0b,
    pipeline: "Trilingual Speech → Intent Extraction → Structured Entry",
  },
  {
    id: "document",
    title: "Document Intelligence",
    description: "Extract supplier invoice lines from PDFs and scans.",
    icon: FileText,
    colorHex: 0x3b82f6,
    pipeline: "Supplier Bill → OCR Validation → Draft GRN Entry",
  },
  {
    id: "vision",
    title: "Computer Vision",
    description: "Shelf monitoring, pallet verification, and QA checks.",
    icon: Eye,
    colorHex: 0x10b981,
    pipeline: "Camera Feed → Visual Check → Inventory / QA Event",
  },
  {
    id: "assistants",
    title: "Business Assistants",
    description: "Ask natural questions about branch profit with cited data.",
    icon: Bot,
    colorHex: 0xa855f7,
    pipeline: "Executive Query → Read-Only Guard → Verified Summary",
  },
  {
    id: "agents",
    title: "Human-Approved Agents",
    description: "Draft POs and reconciliations gated by human sign-off.",
    icon: Workflow,
    colorHex: 0x14b8a6,
    pipeline: "Signal → Draft Action Plan → Director Approval Gate",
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
            description="Software that doesn't simply record what happened—it helps businesses understand, anticipate, and act."
          />
          <Badge variant="amber" className="w-fit shrink-0">
            Custom Engineered &amp; Staged R&amp;D Capabilities
          </Badge>
        </div>

        {/* Interactive 3D Neural Core + Compact Concept Switcher */}
        <div className="mt-10 rounded-3xl border border-violet-300/80 bg-white/95 p-6 sm:p-8 shadow-[0_24px_70px_rgba(138,100,214,0.1)] dark:border-indigo-500/25 dark:bg-[#090912]/90 dark:shadow-[0_30px_90px_rgba(79,70,229,0.12)]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left: Connected Data Sources + Governance Pill */}
            <div className="lg:col-span-3 space-y-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                Connected Layers
              </p>
              {[
                { label: "Business Data", icon: Database },
                { label: "Operational Systems", icon: Network },
                { label: "Human Approval Gate", icon: ShieldCheck },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-[#FAFAFC] px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#8A64D6] dark:text-violet-300" />
                    <span className="text-xs font-semibold text-zinc-900 dark:text-white">
                      {item.label}
                    </span>
                  </div>
                );
              })}
              <p className="pt-1 text-[11px] leading-relaxed text-zinc-500">
                Delivered via custom engineering &amp; R&amp;D—never unverified black-box automation.
              </p>
            </div>

            {/* Center: Live Three.js 3D Interactive Neural Core */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <Ai3dCore accentHex={selectedAi.colorHex} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedAi.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2 max-w-md space-y-2"
                >
                  <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                    {selectedAi.title}
                  </h3>
                  <p className="text-xs text-zinc-400 dark:text-zinc-300">
                    {selectedAi.description}
                  </p>
                  <div className="inline-block rounded-full border border-zinc-200 bg-[#FAFAFC] px-3.5 py-1.5 font-mono text-[10px] text-violet-700 dark:border-white/10 dark:bg-black/50 dark:text-indigo-200">
                    {selectedAi.pipeline}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: 8 Interactive AI Concept Pills */}
            <div className="lg:col-span-4 space-y-2.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                Select AI Capability (Updates 3D Core)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {aiConcepts.map((concept) => {
                  const Icon = concept.icon;
                  const active = selectedAi.id === concept.id;
                  return (
                    <button
                      key={concept.id}
                      type="button"
                      onClick={() => setSelectedAi(concept)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer",
                        active
                          ? "border-[#8A64D6] bg-violet-50/90 text-zinc-950 shadow-sm dark:border-violet-400/60 dark:bg-violet-500/15 dark:text-white"
                          : "border-zinc-200 bg-[#FAFAFC] text-zinc-300 hover:border-zinc-300 dark:border-white/8 dark:bg-white/[0.02] dark:text-zinc-300 dark:hover:border-white/20"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-4 w-4 shrink-0",
                          active
                            ? "text-[#8A64D6] dark:text-violet-300"
                            : "text-zinc-500 dark:text-zinc-400"
                        )}
                      />
                      <span className="text-xs font-medium">{concept.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
