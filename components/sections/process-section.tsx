"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Layers, Search } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import LightRays from "@/components/ui/LightRays";
import { useTheme } from "@/components/layout/theme-context";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01.",
    title: "Spot the Bottleneck",
    description: "Find where you're losing time, leads, or trust.",
    color: "#FC5A78",
    badgeBg: "bg-[#FC5A78]/15 text-[#FC5A78]",
    icon: Search,
    tag: "Audit · Day 1–3",
  },
  {
    number: "02.",
    title: "Build & Preview",
    description: "See interactive prototypes weekly, not just slide decks.",
    color: "#8C67CE",
    badgeBg: "bg-[#8C67CE]/15 text-[#8C67CE]",
    icon: Layers,
    tag: "Weekly Sprints",
  },
  {
    number: "03.",
    title: "Launch & Support",
    description: "Go live cleanly with training and ongoing care.",
    color: "#15AD41",
    badgeBg: "bg-[#15AD41]/15 text-[#15AD41]",
    icon: CheckCircle2,
    tag: "Live + Care",
  },
];

export function ProcessSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="process"
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-transparent py-20 sm:py-28"
    >
      {/* Purple Horizon LightRays shining downward from the top of the section (dark mode only) */}
      {isDark && (
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000000 12%, #000000 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000000 12%, #000000 72%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          <LightRays
            preset="horizon"
            raysOrigin="top-center"
            raysColor="#8C67CE"
            opacity={0.78}
          />
        </div>
      )}

      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          title="Simple 3-Step Process"
          description="Clear milestones from first audit to live launch—zero guesswork."
          align="center"
        />

        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          {/* Subtle connecting line across cards on desktop */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none hidden md:block absolute top-14 left-[16%] right-[16%] h-px",
              isDark
                ? "bg-gradient-to-r from-[#FC5A78]/40 via-[#8C67CE]/40 to-[#15AD41]/40"
                : "bg-gradient-to-r from-[#FC5A78]/35 via-[#8C67CE]/35 to-[#15AD41]/35"
            )}
          />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={cn(
                  "relative z-10 flex flex-col justify-between rounded-[32px] p-7 sm:p-8 transition-colors",
                  isDark ? "bg-[#0F0F16]" : "bg-[#F7F7FA]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm"
                      style={{ backgroundColor: step.color }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider",
                        step.badgeBg
                      )}
                    >
                      {step.tag}
                    </span>
                  </div>

                  <p
                    className="mt-6 font-mono text-sm font-bold tracking-wider"
                    style={{ color: step.color }}
                  >
                    {step.number}
                  </p>
                  <h3
                    className={cn(
                      "mt-1.5 text-xl font-bold tracking-tight",
                      isDark ? "text-white" : "text-[#18181B]"
                    )}
                  >
                    {step.title}
                  </h3>
                </div>

                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    isDark ? "text-zinc-400" : "text-zinc-600"
                  )}
                >
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
