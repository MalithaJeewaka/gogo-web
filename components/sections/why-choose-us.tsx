"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Blocks,
  Compass,
  Cpu,
  Handshake,
  LayoutGrid,
  Lock,
  MapPin,
  RefreshCw,
  Sparkles,
  Workflow,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const differentiators = [
  {
    title: "Business-first engineering",
    description:
      "We start with cash flow, margin control, and operational bottlenecks—never technology for its own sake.",
    icon: Compass,
    span: "lg:col-span-2",
  },
  {
    title: "Industry-specific solutions",
    description:
      "Workflows tailored to how retail, wholesale, hospitality, construction, and factories actually operate.",
    icon: LayoutGrid,
    span: "",
  },
  {
    title: "Exceptional user experiences",
    description:
      "Interfaces designed for clarity and speed—so counter staff, warehouse teams, and directors adopt them effortlessly.",
    icon: Sparkles,
    span: "",
  },
  {
    title: "Scalable software architecture",
    description:
      "Clean, modular foundations built to grow from one outlet to multi-branch island-wide operations.",
    icon: Blocks,
    span: "",
  },
  {
    title: "Local market understanding",
    description:
      "Engineered in Sri Lanka for LKR pricing, local tax rules, credit cycles, cheque settlements, and trilingual teams.",
    icon: MapPin,
    span: "lg:col-span-2",
  },
  {
    title: "Advanced automation capabilities",
    description:
      "Eliminate manual copy-pasting, repetitive follow-ups, and delayed approvals across departments.",
    icon: Workflow,
    span: "",
  },
  {
    title: "Long-term technical partnerships",
    description:
      "We stay beside your business after launch—supporting rollouts, training, and evolving requirements.",
    icon: Handshake,
    span: "",
  },
  {
    title: "Data privacy and security",
    description:
      "Role-based access controls, audit logs, encrypted transport, and strict isolation of your commercial records.",
    icon: Lock,
    span: "",
  },
  {
    title: "Flexible integrations",
    description:
      "Connect seamlessly with payment gateways, accounting systems, barcode hardware, and messaging channels.",
    icon: Cpu,
    span: "",
  },
  {
    title: "Continuous product improvement",
    description:
      "Disciplined release cycles that sharpen performance, usability, and operational intelligence over time.",
    icon: RefreshCw,
    span: "lg:col-span-2",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative border-t border-zinc-200/80 bg-white dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why GOGO Digital Labs"
          title="Not just developers. Business technology partners."
          description="Software only creates value when it fits the commercial reality of your business and continues performing as you scale."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                className={`rounded-3xl border border-zinc-200 bg-[#FAFAFC] p-6 transition-colors hover:border-violet-400 hover:bg-white dark:border-white/10 dark:bg-[#0a0a10] dark:hover:border-violet-500/35 dark:hover:bg-[#0e0e16] ${item.span}`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-[#8A64D6] dark:border-white/10 dark:bg-white/[0.04] dark:text-violet-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
