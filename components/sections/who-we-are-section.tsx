"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Globe, Layers, MessageSquare, User } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import LightRays from "@/components/ui/LightRays";
import { useTheme } from "@/components/layout/theme-context";
import { cn } from "@/lib/utils";

/**
 * Replace placeholder leadership details with approved names & photos when ready.
 */
const leadershipSlots = [
  {
    role: "Co-founder",
    name: "Leadership Slot 01",
    focus: "Product & Strategy",
    accent: "#8C67CE",
  },
  {
    role: "Co-founder",
    name: "Leadership Slot 02",
    focus: "Growth & Operations",
    accent: "#FBCA00",
  },
  {
    role: "Director of Engineering",
    name: "Leadership Slot 03",
    focus: "Systems & Architecture",
    accent: "#15AD41",
  },
];

const howWeShowUp = [
  {
    title: "One Team, Four Crafts",
    text: "AI, software, web, and branding working together instead of siloed handoffs.",
    color: "#8C67CE",
    icon: Layers,
  },
  {
    title: "Plain Talk, Real Builds",
    text: "Clear milestones, working prototypes, and zero tech jargon.",
    color: "#15AD41",
    icon: MessageSquare,
  },
  {
    title: "Global Reach, Local Roots",
    text: "Built in Sri Lanka for ambitious businesses across the region and around the world.",
    color: "#FC5A78",
    icon: Globe,
  },
];

export function WhoWeAreSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="who-we-are"
      className="relative flex min-h-[100dvh] items-center bg-transparent py-20 sm:py-28"
    >
      {/* Purple LightRays shining down-right from the top-left corner (dark mode only) */}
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
            raysOrigin="top-left"
            tilt={-32}
            raysColor="#8C67CE"
            opacity={0.78}
          />
        </div>
      )}

      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Who We Are"
          title="Builders, thinkers, and creators under one roof."
          description="A Sri Lanka-based team helping businesses worldwide turn complex ideas into clear digital products."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left / Top — Team & Mascot Visual */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className={cn(
              "lg:col-span-6 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between gap-6",
              isDark ? "bg-[#0F0F16]" : "bg-[#F7F7FA]"
            )}
          >
            {/* Mascot Header */}
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <div
                  className="pointer-events-none absolute inset-2 rounded-full bg-[#8C67CE]/25 blur-xl"
                  aria-hidden="true"
                />
                <Image
                  src="/mascot/mascot-cutout.png"
                  alt="GOGO Studio Mascot"
                  width={92}
                  height={108}
                  className="relative h-24 w-auto object-contain drop-shadow-[0_12px_22px_rgba(140,103,206,0.28)]"
                />
              </div>
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8C67CE]">
                  GOGO Digital Labs
                </span>
                <p
                  className={cn(
                    "mt-1 text-base font-bold tracking-tight",
                    isDark ? "text-white" : "text-[#18181B]"
                  )}
                >
                  Colombo Studio · Worldwide Delivery
                </p>
              </div>
            </div>

            {/* Clean Borderless 3-Card Leadership Strip */}
            <div className="grid gap-3 sm:grid-cols-3">
              {leadershipSlots.map((member) => (
                <div
                  key={member.name}
                  className={cn(
                    "rounded-2xl p-4 flex flex-col justify-between gap-3",
                    isDark
                      ? "bg-[#171722]"
                      : "bg-white shadow-[0_6px_22px_rgba(24,24,27,0.04)]"
                  )}
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: member.accent }}
                  >
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p
                      className={cn(
                        "text-xs font-bold",
                        isDark ? "text-white" : "text-[#18181B]"
                      )}
                    >
                      {member.name}
                    </p>
                    <p
                      className="mt-0.5 text-[11px] font-semibold"
                      style={{ color: member.accent === "#FBCA00" && !isDark ? "#B48900" : member.accent }}
                    >
                      {member.role}
                    </p>
                    <p className="mt-1 text-[11px] text-zinc-400">
                      {member.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right / Bottom — 3 Quick "How We Show Up" Tiles */}
          <div className="lg:col-span-6 grid gap-4">
            {howWeShowUp.map((tile, idx) => {
              const Icon = tile.icon;
              return (
                <motion.div
                  key={tile.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  whileHover={{ x: 4 }}
                  className={cn(
                    "rounded-[28px] p-5 sm:p-6 flex items-start gap-4 transition-colors",
                    isDark ? "bg-[#0F0F16]" : "bg-[#F7F7FA]"
                  )}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs"
                    style={{ backgroundColor: tile.color }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3
                      className={cn(
                        "text-base font-bold tracking-tight",
                        isDark ? "text-white" : "text-[#18181B]"
                      )}
                    >
                      {tile.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 text-sm leading-relaxed",
                        isDark ? "text-zinc-400" : "text-zinc-600"
                      )}
                    >
                      {tile.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
