"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Asterisk,
  CheckCircle2,
  Link2,
  Monitor,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import LightRays from "@/components/ui/LightRays";
import { useTheme } from "@/components/layout/theme-context";
import { cn } from "@/lib/utils";

const aiSamples = [
  {
    id: "stock",
    prompt: "Is Ceylon Arabica 500g in stock?",
    reply: "Yes — 42 packs ready at Colombo Hub. Reserve 5 for today?",
  },
  {
    id: "quote",
    prompt: "Need a wholesale quote for 200 units.",
    reply: "Drafted Tier-B invoice (12% margin lock). Ready to send.",
  },
  {
    id: "order",
    prompt: "Where is my Kandy branch dispatch?",
    reply: "Truck #04 departed 08:15 AM · ETA 11:40 AM.",
  },
];

const brandPalettes = [
  {
    id: "gogo",
    name: "GOGO Pop",
    primary: "#FC5A78",
    secondary: "#8C67CE",
    accent: "#FBCA00",
    tag: "Bold Retail",
  },
  {
    id: "emerald",
    name: "Verdant",
    primary: "#15AD41",
    secondary: "#0EA5E9",
    accent: "#FBCA00",
    tag: "Fresh Organic",
  },
  {
    id: "violet",
    name: "Studio Luxe",
    primary: "#8C67CE",
    secondary: "#18181B",
    accent: "#FC5A78",
    tag: "Modern Tech",
  },
];

export function WhatWeDoSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Card 1: AI Solutions
  const [selectedPromptId, setSelectedPromptId] = useState(aiSamples[0].id);
  const [humanVerified, setHumanVerified] = useState(true);

  // Card 2: Software Development
  const [softwareClean, setSoftwareClean] = useState(true);

  // Card 3: Web Development
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  // Card 4: Branding & Creative
  const [paletteId, setPaletteId] = useState(brandPalettes[0].id);

  const activeSample = aiSamples.find((s) => s.id === selectedPromptId) ?? aiSamples[0];
  const activePalette = brandPalettes.find((p) => p.id === paletteId) ?? brandPalettes[0];

  const cardSurface = isDark
    ? "bg-[#0F0F16] text-white"
    : "bg-[#F7F7FA] text-[#18181B]";
  const innerSurface = isDark
    ? "bg-[#171722] text-zinc-200"
    : "bg-white text-[#18181B] shadow-[0_6px_22px_rgba(24,24,27,0.04)]";

  return (
    <section
      id="what-we-do"
      className={cn(
        "relative overflow-hidden py-20 sm:py-28",
        isDark ? "bg-[#060609]" : "bg-[#FAFAFC]"
      )}
    >
      {/* Sunbeam LightRays falling from top-left corner with smooth vertical edge fade */}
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
          lightMode={!isDark}
          opacity={isDark ? 0.78 : 0.55}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Do"
          title="Four capabilities. One connected engine."
          description="Tap any card below to test how our AI, custom software, web systems, and branding work together."
          align="center"
        />

        {/* Borderless 2x2 Bento Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* 1. AI Solutions (#8C67CE) */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className={cn("rounded-[32px] p-6 sm:p-8 flex flex-col justify-between", cardSurface)}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#8C67CE] px-3.5 py-1 text-xs font-semibold text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Solutions
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  TAP A MESSAGE
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight">
                Instant AI replies with human guardrails
              </h3>
            </div>

            <div className="mt-6 space-y-3">
              {/* Sample Customer Messages */}
              <div className="flex flex-wrap gap-2">
                {aiSamples.map((sample) => {
                  const active = sample.id === selectedPromptId;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => {
                        setSelectedPromptId(sample.id);
                        setHumanVerified(true);
                      }}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                        active
                          ? "bg-[#8C67CE] text-white shadow-xs"
                          : isDark
                            ? "bg-[#171722] text-zinc-300 hover:bg-[#1C1C28]"
                            : "bg-white text-zinc-600 hover:bg-zinc-100"
                      )}
                    >
                      “{sample.prompt}”
                    </button>
                  );
                })}
              </div>

              {/* Instant Smart Reply + Human Review Check */}
              <motion.div
                key={activeSample.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className={cn("rounded-2xl p-4 space-y-2.5", innerSurface)}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono font-semibold text-[#8C67CE]">
                    GOGO AI AGENT
                  </span>
                  <button
                    type="button"
                    onClick={() => setHumanVerified((prev) => !prev)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold transition-colors cursor-pointer",
                      humanVerified
                        ? "bg-[#15AD41]/15 text-[#15AD41]"
                        : "bg-zinc-500/15 text-zinc-400"
                    )}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {humanVerified ? "Human Reviewed ✓" : "Tap to Approve"}
                  </button>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  {activeSample.reply}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* 2. Software Development (#15AD41) */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className={cn("rounded-[32px] p-6 sm:p-8 flex flex-col justify-between", cardSurface)}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#15AD41] px-3.5 py-1 text-xs font-semibold text-white">
                  <Terminal className="h-3.5 w-3.5" />
                  Software Development
                </span>
                <button
                  type="button"
                  onClick={() => setSoftwareClean((prev) => !prev)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer",
                    softwareClean
                      ? "bg-[#15AD41]/15 text-[#15AD41]"
                      : "bg-[#FC5A78]/15 text-[#FC5A78]"
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      softwareClean ? "bg-[#15AD41]" : "bg-[#FC5A78]"
                    )}
                  />
                  {softwareClean ? "Clean App View" : "Scattered Data"}
                </button>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight">
                Snap chaotic spreadsheets into one OS
              </h3>
            </div>

            <div
              onClick={() => setSoftwareClean((prev) => !prev)}
              className="mt-6 cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSoftwareClean((prev) => !prev);
                }
              }}
              aria-label="Toggle scattered data vs clean app view"
            >
              {softwareClean ? (
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className={cn("rounded-2xl p-4 space-y-3", innerSurface)}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Unified Ledger</span>
                    <span className="font-mono text-[#15AD41]">100% SYNCED</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    {[
                      { k: "POS", v: "Rs. 412k" },
                      { k: "Stock", v: "99.4%" },
                      { k: "Margin", v: "24.8%" },
                    ].map((cell) => (
                      <motion.div
                        layout
                        key={cell.k}
                        className={cn(
                          "rounded-xl p-2.5",
                          isDark ? "bg-[#0F0F16]" : "bg-[#F7F7FA]"
                        )}
                      >
                        <p className="text-[10px] font-mono text-zinc-400">{cell.k}</p>
                        <p className="mt-0.5 font-mono text-xs font-bold text-[#15AD41]">
                          {cell.v}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className="grid grid-cols-3 gap-2.5 py-2"
                >
                  {[
                    { name: "Stock_v4.xlsx", rot: -4, y: 4 },
                    { name: "CashBook.csv", rot: 3, y: -4 },
                    { name: "Bills_OLD.pdf", rot: -2, y: 6 },
                  ].map((item) => (
                    <motion.div
                      layout
                      key={item.name}
                      animate={{ rotate: item.rot, y: item.y }}
                      className={cn(
                        "rounded-xl border border-dashed border-[#FC5A78]/50 p-3 text-center font-mono text-[11px] text-[#FC5A78]",
                        innerSurface
                      )}
                    >
                      {item.name}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* 3. Web Development (#FBCA00) */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className={cn("rounded-[32px] p-6 sm:p-8 flex flex-col justify-between", cardSurface)}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FBCA00] px-3.5 py-1 text-xs font-semibold text-[#18181B]">
                  <Link2 className="h-3.5 w-3.5" />
                  Web Development
                </span>

                {/* Desktop / Mobile Switch */}
                <div
                  className={cn(
                    "inline-flex rounded-full p-1 text-xs font-semibold",
                    isDark ? "bg-[#171722]" : "bg-white shadow-xs"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3 py-1 transition-all cursor-pointer",
                      viewport === "desktop"
                        ? "bg-[#FBCA00] text-[#18181B]"
                        : "text-zinc-400"
                    )}
                  >
                    <Monitor className="h-3 w-3" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3 py-1 transition-all cursor-pointer",
                      viewport === "mobile"
                        ? "bg-[#FBCA00] text-[#18181B]"
                        : "text-zinc-400"
                    )}
                  >
                    <Smartphone className="h-3 w-3" />
                    Mobile
                  </button>
                </div>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight">
                Sub-second storefronts that adapt everywhere
              </h3>
            </div>

            <div className="mt-6 flex justify-center">
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 280, damping: 26 }}
                className={cn(
                  "rounded-2xl p-4 overflow-hidden",
                  innerSurface,
                  viewport === "desktop" ? "w-full" : "w-48"
                )}
              >
                <div className="flex items-center justify-between pb-3">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#FC5A78]" />
                    <span className="h-2 w-2 rounded-full bg-[#FBCA00]" />
                    <span className="h-2 w-2 rounded-full bg-[#15AD41]" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">
                    {viewport === "desktop" ? "1440px · 0.4s" : "390px · 0.4s"}
                  </span>
                </div>
                <div
                  className={cn(
                    "grid gap-2",
                    viewport === "desktop" ? "grid-cols-3" : "grid-cols-1"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-xl p-2.5",
                      isDark ? "bg-[#0F0F16]" : "bg-[#F7F7FA]",
                      viewport === "desktop" ? "col-span-2" : "col-span-1"
                    )}
                  >
                    <div className="h-2 w-16 rounded-full bg-[#FBCA00]" />
                    <div className="mt-2 h-2 w-24 rounded-full bg-zinc-400/30" />
                  </div>
                  <div className="rounded-xl bg-[#FBCA00]/20 p-2.5 flex items-center justify-center font-mono text-[11px] font-bold text-[#D9A700]">
                    Buy Now
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* 4. Branding & Creative (#FC5A78) */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className={cn("rounded-[32px] p-6 sm:p-8 flex flex-col justify-between", cardSurface)}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FC5A78] px-3.5 py-1 text-xs font-semibold text-white">
                  <Asterisk className="h-3.5 w-3.5" />
                  Branding &amp; Creative
                </span>

                {/* Interactive Color Swatches */}
                <div className="flex items-center gap-2">
                  {brandPalettes.map((pal) => {
                    const active = pal.id === paletteId;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => setPaletteId(pal.id)}
                        title={pal.name}
                        aria-label={`Select ${pal.name} palette`}
                        className={cn(
                          "h-6 w-6 rounded-full transition-transform cursor-pointer",
                          active ? "scale-125 ring-2 ring-[#FC5A78] ring-offset-2" : "opacity-75 hover:opacity-100"
                        )}
                        style={{
                          background: `linear-gradient(135deg, ${pal.primary}, ${pal.secondary})`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight">
                Unified identity across every channel
              </h3>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "Story", bg: activePalette.primary },
                { label: "Feed", bg: activePalette.secondary },
                { label: "Promo", bg: activePalette.accent },
              ].map((post, idx) => (
                <motion.div
                  key={`${activePalette.id}-${post.label}`}
                  initial={{ scale: 0.94, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  className={cn("rounded-2xl p-3 flex flex-col justify-between h-24", innerSurface)}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ backgroundColor: post.bg }}
                    />
                    <span className="font-mono text-[9px] text-zinc-400">
                      {activePalette.tag}
                    </span>
                  </div>
                  <div>
                    <div
                      className="h-2 w-10 rounded-full"
                      style={{ backgroundColor: post.bg }}
                    />
                    <p className="mt-1 text-[11px] font-semibold">{post.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
