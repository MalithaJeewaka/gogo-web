"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, Store } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import LightRays from "@/components/ui/LightRays";
import { useTheme } from "@/components/layout/theme-context";
import { cn } from "@/lib/utils";

export interface SelectedWorkItem {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  categoryText?: string;
  tag: "Client Project" | "Concept Prototype";
  problem: string;
  built: string;
  outcome: string;
  accent: string;
  metrics: [string, string];
  icon: "Store" | "Sparkles" | "Layers";
  href: string;
}

/**
 * Replace these placeholder projects with real case studies & screenshots later.
 */
const selectedWorkItems: SelectedWorkItem[] = [
  {
    id: "ceylon-mart-os",
    title: "Ceylon Mart Multi-Branch POS",
    category: "Software + POS",
    categoryColor: "#15AD41",
    tag: "Client Project",
    problem: "3 branches ran mismatched Excel stock sheets with daily cash leaks.",
    built: "Unified offline-first POS, warehouse sync, and owner P&L dashboard.",
    outcome: "99.4% stock accuracy and 4.5 hrs saved daily across branches.",
    accent: "from-[#15AD41]/25 via-[#15AD41]/5 to-transparent",
    metrics: ["99.4% Stock Sync", "3 Branches Live"],
    icon: "Store",
    href: "/products/pos-retail-management",
  },
  {
    id: "lanka-concierge-ai",
    title: "Serendib Direct AI Concierge",
    category: "AI + Web",
    categoryColor: "#8C67CE",
    tag: "Concept Prototype",
    problem: "After-hours WhatsApp buyer inquiries waited 6+ hours for manual quotes.",
    built: "Sub-second Next.js storefront paired with stock-aware AI quote agent.",
    outcome: "3.8× faster quote turnaround with 98% automated lead capture.",
    accent: "from-[#8C67CE]/25 via-[#8C67CE]/5 to-transparent",
    metrics: ["< 2s Reply", "3.8× Lead Speed"],
    icon: "Sparkles",
    href: "/products/ai-agents",
  },
  {
    id: "kandy-craft-rebrand",
    title: "Kandy Craft Roasters Identity",
    category: "Branding + Web",
    categoryColor: "#FC5A78",
    tag: "Client Project",
    problem: "Outdated packaging and fragmented social visuals hurt retail shelf recall.",
    built: "Cohesive visual identity system, packaging templates, and DTC web shop.",
    outcome: "+62% repeat online orders within 60 days of relaunch.",
    accent: "from-[#FC5A78]/25 via-[#FBCA00]/10 to-transparent",
    metrics: ["+62% Repeat Orders", "Full Brand Kit"],
    icon: "Layers",
    href: "/solutions",
  },
];

const iconMap = { Store, Sparkles, Layers };

export function SelectedWorkSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="selected-work"
      className="relative overflow-hidden bg-transparent py-20 sm:py-28"
    >
      {/* Purple Sunbeam LightRays falling from top-right corner with smooth vertical edge fade */}
      {isDark && (
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000000 18%, #000000 80%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000000 18%, #000000 80%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          <LightRays
            preset="sunbeam"
            raysOrigin="top-right"
            tilt={32}
            raysColor="#8C67CE"
            lightMode={false}
            opacity={0.78}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row-reverse sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Selected Work"
            title="Built to ship. Designed to convert."
            description="A visual snapshot of client deployments and studio prototypes across software, AI, web, and brand."
            className="text-right"
          />
          <Link
            href="/solutions"
            className={cn(
              "inline-flex items-center gap-1.5 self-end sm:self-end rounded-full px-4 py-2 text-xs font-semibold transition-colors",
              isDark
                ? "bg-[#0F0F16] text-zinc-200 hover:bg-[#171722]"
                : "bg-[#F3F3F8] text-[#18181B] hover:bg-[#E9E9F2]"
            )}
          >
            View all solutions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 3 Large 16:10 Visual-First Showcase Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {selectedWorkItems.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <TiltCard3D key={item.id} intensity={4} className="group">
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={cn(
                    "flex h-full flex-col overflow-hidden rounded-[32px] p-4 sm:p-5 transition-colors",
                    isDark ? "bg-[#0F0F16]" : "bg-[#F7F7FA]"
                  )}
                >
                  {/* 16:10 Visual Showcase Stage (swap for <img> later when real assets are ready) */}
                  <Link
                    href={item.href}
                    className={cn(
                      "relative block aspect-[16/10] w-full overflow-hidden rounded-[22px] p-5 transition-transform duration-300 group-hover:scale-[1.01]",
                      isDark ? "bg-[#171722]" : "bg-white shadow-[0_8px_28px_rgba(24,24,27,0.05)]"
                    )}
                  >
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-0 bg-gradient-to-br",
                        item.accent
                      )}
                      aria-hidden="true"
                    />

                    {/* Top Pills inside 16:10 Visual */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                        style={{
                          backgroundColor: item.categoryColor,
                          color: item.categoryText ?? "#FFFFFF",
                        }}
                      >
                        <Icon className="h-3 w-3" />
                        {item.category}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold",
                          isDark
                            ? "bg-white/10 text-zinc-200"
                            : "bg-zinc-900/[0.06] text-zinc-700"
                        )}
                      >
                        {item.tag}
                      </span>
                    </div>

                    {/* Visual Mock Preview */}
                    <div className="relative z-10 mt-6 flex flex-col justify-between gap-3">
                      <div
                        className={cn(
                          "rounded-2xl p-3.5",
                          isDark ? "bg-[#0F0F16]/85" : "bg-[#F7F7FA]/90"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold tracking-tight">
                            {item.title}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.metrics.map((metric) => (
                            <span
                              key={metric}
                              className={cn(
                                "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                                isDark
                                  ? "bg-[#171722] text-zinc-200"
                                  : "bg-white text-[#18181B]"
                              )}
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* 3 Micro-Lines Max: Problem -> What We Built -> Outcome */}
                  <div className="mt-5 flex-1 space-y-2.5 px-2 pb-2 text-xs leading-relaxed">
                    <p className={isDark ? "text-zinc-300" : "text-zinc-700"}>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FC5A78] mr-2">
                        Problem
                      </span>
                      {item.problem}
                    </p>
                    <p className={isDark ? "text-zinc-300" : "text-zinc-700"}>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8C67CE] mr-2">
                        Built
                      </span>
                      {item.built}
                    </p>
                    <p className={isDark ? "text-zinc-200 font-medium" : "text-[#18181B] font-medium"}>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15AD41] mr-2">
                        Outcome
                      </span>
                      {item.outcome}
                    </p>
                  </div>
                </motion.article>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
