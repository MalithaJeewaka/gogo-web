"use client";

import React, { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Check,
  CodeXml,
  Earth,
  Megaphone,
  MessagesSquare,
  Palette,
  Receipt,
  SlidersHorizontal,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Mascot } from "@/components/ui/mascot";
import { Reveal, SpotlightCard, TriDots } from "@/components/ui/brand-primitives";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

const MODULE_COLORS = ["#8B67CE", "#6A67CE", "#FC636B", "#FBBC05", "#8B67CE"];
const ZONES = ["Asia/Colombo", "Australia/Sydney", "Europe/London", "America/New_York"];

const subscribeMinute = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};
const currentMinute = () => Math.floor(Date.now() / 60_000);

/**
 * Interactive 5-Tile Studio DNA Bento Mosaic:
 * Every principle is scannable at a glance and paired with a tactile live micro-widget.
 */
export function WhoWeAreSection() {
  const { t } = useLocaleCurrency();
  const copy = t.whyUs;
  const r = copy.reasons;

  const [modulesOn, setModulesOn] = useState([true, true, true, false, false]);
  const activeCount = modulesOn.filter(Boolean).length;

  const minute = useSyncExternalStore(subscribeMinute, currentMinute, () => 0);
  const time = (zone: string) =>
    minute
      ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(
          new Date(minute * 60_000)
        )
      : "--:--";

  const craftBadges = [
    { icon: Bot, color: "#8B67CE", fg: "#FFFFFF" },
    { icon: CodeXml, color: "#6A67CE", fg: "#FFFFFF" },
    { icon: Megaphone, color: "#FC636B", fg: "#1B1B1B" },
    { icon: Palette, color: "#FBBC05", fg: "#1B1B1B" },
  ];

  return (
    <section id={sectionIds.whyUs} aria-labelledby="why-title" className="relative py-20 sm:py-28">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="STUDIO DNA"
            headingId="why-title"
            title={copy.title}
            description={copy.subtitle}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Tile 1: One Team, Four Crafts (4 cols) */}
          <Reveal className="lg:col-span-4">
            <SpotlightCard accent="rgba(139, 103, 206, 0.22)" className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-purple-text">
                    01 · {r[0].tab}
                  </span>
                  <TriDots size="xs" />
                </div>
                <h3 className="font-display mt-3 text-xl font-extrabold leading-snug tracking-[-0.025em] text-ink">
                  {r[0].title}
                </h3>
                <p className="mt-1.5 text-[14px] text-ink-muted">{r[0].forYou}</p>
              </div>

              {/* Orbital 4-Craft Hub */}
              <div className="mt-6 flex items-center justify-between gap-2 rounded-2xl border border-line bg-surface-sunken/70 p-3.5 dark:bg-white/[0.03]" aria-hidden="true">
                <div className="flex -space-x-2">
                  {craftBadges.map((b, idx) => {
                    const Icon = b.icon;
                    return (
                      <span
                        key={idx}
                        className="flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-surface-raised"
                        style={{ backgroundColor: b.color, color: b.fg }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    );
                  })}
                </div>
                <span className="rounded-full bg-[#1B1B1B] px-3 py-1 font-mono text-xs font-bold text-white dark:bg-white dark:text-[#1B1B1B]">
                  {copy.oneTeam.center}
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Tile 2: Direct to Builders (4 cols) */}
          <Reveal delay={0.05} className="lg:col-span-4">
            <SpotlightCard accent="rgba(106, 103, 206, 0.22)" className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-indigo-text">
                    02 · {r[1].tab}
                  </span>
                  <MessagesSquare className="h-4 w-4 text-[#6A67CE]" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-3 text-xl font-extrabold leading-snug tracking-[-0.025em] text-ink">
                  {r[1].title}
                </h3>
                <p className="mt-1.5 text-[14px] text-ink-muted">{r[1].forYou}</p>
              </div>

              {/* Micro Builder Ping */}
              <div className="mt-6 space-y-2 rounded-2xl bg-[#13101F] p-3.5 text-white" aria-hidden="true">
                <p className="ml-auto w-fit rounded-xl rounded-tr-xs bg-white/10 px-3 py-1.5 text-xs text-white/85">
                  {copy.direct.q}
                </p>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8B67CE] text-[10px] font-extrabold">
                    GO
                  </span>
                  <p className="rounded-xl rounded-tl-xs bg-[#6A67CE] px-3 py-1.5 text-xs font-medium text-white">
                    {copy.direct.a}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Tile 3: Colombo -> Worldwide Live Clocks (4 cols) */}
          <Reveal delay={0.1} className="lg:col-span-4">
            <SpotlightCard dark className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#CBB6F8]">
                    03 · {r[4].tab}
                  </span>
                  <Earth className="h-4 w-4 text-[#FBBC05]" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-3 text-xl font-extrabold leading-snug tracking-[-0.025em] text-white">
                  {r[4].title}
                </h3>
              </div>

              <ul className="mt-5 grid grid-cols-2 gap-2">
                {copy.worldwide.places.map((place, i) => (
                  <li
                    key={place}
                    className={cn(
                      "rounded-2xl p-3",
                      i === 0
                        ? "bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] text-white"
                        : "border border-white/10 bg-white/[0.05] text-white"
                    )}
                  >
                    <span className="block truncate text-[11.5px] font-medium text-white/75">{place}</span>
                    <span className="mt-0.5 block font-mono text-lg font-extrabold tabular-nums" suppressHydrationWarning>
                      {time(ZONES[i])}
                    </span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          {/* Tile 4: Interactive Modular Scope Builder (7 cols) */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <SpotlightCard accent="rgba(252, 99, 107, 0.20)" className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-md">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-pink-text">
                    04 · {r[2].tab}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-extrabold leading-snug tracking-[-0.025em] text-ink">
                    {r[2].title}
                  </h3>
                  <p className="mt-1 text-[14px] text-ink-muted">{r[2].forYou}</p>
                </div>
                <SlidersHorizontal className="h-5 w-5 text-[#FC636B]" aria-hidden="true" />
              </div>

              <div className="mt-6 space-y-3.5 rounded-2xl border border-line bg-surface-sunken/65 p-4 dark:bg-white/[0.03]">
                <div className="flex flex-wrap gap-2">
                  {copy.flexible.modules.map((mod, i) => {
                    const on = modulesOn[i];
                    return (
                      <button
                        suppressHydrationWarning
                        key={mod}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setModulesOn((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                        className={cn(
                          "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-all",
                          focusRing,
                          on
                            ? "text-white shadow-xs"
                            : "border border-line bg-surface-raised text-ink-muted hover:text-ink"
                        )}
                        style={
                          on
                            ? {
                                backgroundColor: MODULE_COLORS[i],
                                color: MODULE_COLORS[i] === "#FBBC05" || MODULE_COLORS[i] === "#FC636B" ? "#1B1B1B" : "#FFFFFF",
                              }
                            : undefined
                        }
                      >
                        {on && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        {mod}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-ink">{copy.flexible.yourPlan}</span>
                    <span className="font-mono text-ink-muted" aria-live="polite">
                      {copy.flexible.parts.replace("{n}", String(activeCount))}
                    </span>
                  </div>
                  <div className="mt-2 flex h-2.5 gap-1 overflow-hidden rounded-full bg-surface-raised p-0.5 ring-1 ring-line" aria-hidden="true">
                    {modulesOn.map((v, i) =>
                      v ? (
                        <motion.span
                          key={i}
                          layout
                          className="h-full flex-1 rounded-full"
                          style={{ backgroundColor: MODULE_COLORS[i] }}
                        />
                      ) : null
                    )}
                    {Array.from({ length: Math.max(0, 5 - activeCount) }).map((_, i) => (
                      <span key={`e-${i}`} className="h-full flex-1" />
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Tile 5: Clear Milestone Pricing + Interactive Mascot (5 cols) */}
          <Reveal delay={0.16} className="lg:col-span-5">
            <SpotlightCard accent="rgba(251, 188, 5, 0.22)" className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-yellow-text">
                    05 · {r[3].tab}
                  </span>
                  <Receipt className="h-4 w-4 text-[#FBBC05]" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-2 text-2xl font-extrabold leading-snug tracking-[-0.025em] text-ink">
                  {r[3].title}
                </h3>
                <p className="mt-1 text-[14px] text-ink-muted">{r[3].forYou}</p>
              </div>

              <div className="mt-5 space-y-4">
                <ol className="grid grid-cols-3 gap-2">
                  {copy.clear.milestones.map((ms, idx) => (
                    <li
                      key={ms}
                      className="rounded-xl border border-line bg-surface-sunken/70 p-2.5 text-center dark:bg-white/[0.03]"
                    >
                      <span
                        className="mx-auto flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold"
                        style={{
                          backgroundColor: idx === 0 ? "#6A67CE" : idx === 1 ? "#FC636B" : "#FBBC05",
                          color: idx === 0 ? "#FFFFFF" : "#1B1B1B",
                        }}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="mt-1.5 block text-[11.5px] font-bold leading-tight text-ink">{ms}</span>
                    </li>
                  ))}
                </ol>

                <div className="flex items-center gap-3 border-t border-line pt-4">
                  <Mascot
                    size="sm"
                    alt={t.mascot.alt}
                    tapLabel={t.mascot.tapAria}
                    tips={r.map((item) => item.tip)}
                    className="shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold text-ink">{copy.mascotTitle}</p>
                    <p className="text-xs text-ink-muted">{copy.mascotLine}</p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
