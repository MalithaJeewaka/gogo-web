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
} from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";

const differentiators = [
  {
    title: "Business-first engineering",
    micro: "Built around cash flow & margin—never tech hype.",
    icon: Compass,
  },
  {
    title: "Industry-specific solutions",
    micro: "Tailored to retail, wholesale, hospitality & sites.",
    icon: LayoutGrid,
  },
  {
    title: "Exceptional user experiences",
    micro: "Fast, intuitive interfaces teams adopt on day one.",
    icon: Sparkles,
  },
  {
    title: "Scalable architecture",
    micro: "Grows from one counter to island-wide branches.",
    icon: Blocks,
  },
  {
    title: "Local market understanding",
    micro: "LKR, local taxes, credit cycles & cheque workflows.",
    icon: MapPin,
  },
  {
    title: "Advanced automation",
    micro: "Eliminates repetitive admin and manual chasing.",
    icon: Workflow,
  },
  {
    title: "Long-term partnerships",
    micro: "Dedicated rollout support and continuous guidance.",
    icon: Handshake,
  },
  {
    title: "Data privacy & security",
    micro: "Role governance, audit trails & strict isolation.",
    icon: Lock,
  },
  {
    title: "Flexible integrations",
    micro: "Bridges banks, hardware, gateways & ERPs.",
    icon: Cpu,
  },
  {
    title: "Continuous improvement",
    micro: "Steady release cycles keeping operations sharp.",
    icon: RefreshCw,
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative border-t border-zinc-200/80 bg-[#171722] dark:border-white/8 dark:bg-[#050507] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why GOGO Digital Labs"
          title="Not just developers. Business technology partners."
          description="Ten principles guiding every platform we ship."
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {differentiators.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-zinc-200 bg-[#FAFAFC] p-5 transition-all hover:border-[#8A64D6] hover:bg-[#171722] hover:shadow-md dark:border-white/10 dark:bg-[#0a0a10] dark:hover:border-violet-500/40 dark:hover:bg-[#0f0f18]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-[#171722] text-[#8A64D6] transition-colors group-hover:bg-[#8A64D6] group-hover:text-white dark:border-white/10 dark:bg-white/[0.04] dark:text-violet-300">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-snug text-zinc-400 dark:text-zinc-400">
                  {item.micro}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
