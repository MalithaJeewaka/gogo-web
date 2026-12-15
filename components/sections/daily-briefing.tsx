"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { BatteryFull, Check, CheckCheck, RotateCcw, Signal, Sparkles, Wifi } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { Reveal, StudioPill } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import WebThreads from "@/components/ui/WebThreads";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";
import { useIsDesktop } from "@/lib/use-media-query";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type Phase = "typing" | "writing" | "done";

/**
 * 07:30 AM Live WhatsApp Pulse Showcase:
 * Automatically streams in when scrolled into view, plus lets visitors tap
 * an interactive "Approve" action right inside the phone screen!
 */
export function DailyBriefingSection() {
  const { t, locale, formatAmount } = useLocaleCurrency();
  const { theme } = useTheme();
  const isDesktop = useIsDesktop();
  const b = t.briefing;
  const reduce = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });

  const [playPhase, setPhase] = useState<Phase>("done");
  const [playShown, setShown] = useState(6);
  const [approved, setApproved] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const lines = [
    b.greeting,
    b.lines.sales.replace("{amount}", formatAmount(486250)),
    b.lines.lowStock,
    b.lines.owed.replace("{amount}", formatAmount(38500)),
    b.lines.approval,
    b.signOff,
  ];

  const clear = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => clear, [clear]);

  const play = useCallback(() => {
    clear();
    setApproved(false);
    if (reduce) {
      setPhase("done");
      setShown(6);
      return;
    }
    setShown(0);
    setPhase("typing");
    timers.current.push(
      setTimeout(() => {
        setPhase("writing");
        for (let i = 0; i < 6; i++) {
          timers.current.push(
            setTimeout(() => {
              setShown(i + 1);
              if (i === 5) setPhase("done");
            }, i * 300)
          );
        }
      }, 550)
    );
  }, [clear, reduce]);

  // Auto-stream when scrolled into view so it's never a dead empty screen
  const hasAutoPlayed = useRef(false);
  useEffect(() => {
    if (inView && !hasAutoPlayed.current) {
      hasAutoPlayed.current = true;
      const id = setTimeout(() => play(), 120);
      return () => clearTimeout(id);
    }
  }, [inView, play]);

  const phase: Phase = reduce ? "done" : playPhase;
  const shown = reduce ? lines.length : playShown;

  return (
    <section
      id={sectionIds.morningMessage}
      aria-labelledby="briefing-title"
      className="relative overflow-hidden py-16 sm:py-24"
    >
      <SectionAtmosphere variant="dawn" />
      {isDesktop && (
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          <WebThreads
            preset="aurora"
            colors={["#8B67CE", "#6A67CE"]}
            lightMode={theme === "light"}
            opacity={0.75}
            spread={0.15}
          />
        </div>
      )}
      <div ref={sectionRef} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border border-white/12 bg-[#13101F]/65 p-6 text-white shadow-[0_32px_90px_rgba(19,16,31,0.28)] backdrop-blur-md sm:p-12 lg:p-14">
            {/* Ambient Brand Glows */}
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#8B67CE]/28 blur-[110px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#8B67CE]/20 blur-[120px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Editorial Pitch */}
              <div className="space-y-5 lg:col-span-6">
                <StudioPill dark>
                  {locale === "si" ? "07:30 AM · ස්වයංක්‍රීය සාරාංශය" : "07:30 AM · WHATSAPP AUTOPILOT"}
                </StudioPill>

                <h2
                  id="briefing-title"
                  className="font-display text-3xl font-extrabold tracking-[-0.04em] text-white text-balance sm:text-4xl lg:text-[44px] lg:leading-[1.06]"
                >
                  {b.title}
                </h2>

                <p className="max-w-md text-base leading-relaxed text-white/72 sm:text-[17px]">
                  {b.subtitle}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { label: locale === "si" ? "විකුණුම්" : "Daily Sales", c: "#8B67CE" },
                    { label: locale === "si" ? "අඩු තොග" : "Low Stock", c: "#FC636B" },
                    { label: locale === "si" ? "අනුමැතිය" : "1-Tap Approvals", c: "#FBBC05" },
                  ].map((pill) => (
                    <span
                      key={pill.label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/85"
                    >
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: pill.c }} />
                      {pill.label}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap">
                  <Button variant="violet" size="lg" className="min-h-12" onClick={play}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    {b.replay}
                  </Button>
                  <FreeCheckButton
                    variant="lightOnDark"
                    className="min-h-12"
                    need="ai"
                  />
                </div>
              </div>

              {/* Right Interactive iPhone Mockup */}
              <div className="flex justify-center lg:col-span-6">
                <div className="w-full max-w-[350px] rounded-[44px] border border-white/15 bg-[#09080F] p-3 shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
                  <div className="mx-auto mb-2 flex h-5 w-24 items-center justify-center rounded-full bg-black">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8B67CE]" />
                  </div>

                  <div className="overflow-hidden rounded-[34px] bg-[#12161F]">
                    {/* Phone Status Bar */}
                    <div className="flex items-center justify-between bg-[#1A162B] px-5 pt-2.5 font-mono text-[11px] font-semibold text-white/90">
                      <span>07:30</span>
                      <span className="flex items-center gap-1.5" aria-hidden="true">
                        <Signal className="h-3 w-3" />
                        <Wifi className="h-3 w-3" />
                        <BatteryFull className="h-3.5 w-3.5 text-[#FBBC05]" />
                      </span>
                    </div>

                    {/* Chat Header */}
                    <div className="flex items-center gap-3 border-b border-white/10 bg-[#1A162B] px-4 pb-3 pt-2 text-white">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] text-xs font-extrabold shadow-[0_0_16px_rgba(139,103,206,0.5)]">
                        GO
                      </span>
                      <div>
                        <p className="text-[14px] font-bold leading-tight">{b.sender}</p>
                        <p className="font-mono text-[11px] text-[#CBB6F8]">
                          {phase === "typing" ? b.typing : "WhatsApp · Autopilot"}
                        </p>
                      </div>
                    </div>

                    {/* Live Message Stream + Interactive 1-Tap Approval */}
                    <div className="min-h-[320px] space-y-2.5 p-3.5" aria-live="polite">
                      <AnimatePresence>
                        {phase === "typing" && (
                          <motion.p
                            key="typing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="w-fit rounded-2xl rounded-tl-sm bg-white/10 px-3.5 py-2 font-mono text-xs text-white/75"
                          >
                            {b.typing}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      {shown > 0 && (
                        <div className="max-w-[95%] rounded-2xl rounded-tl-sm border border-white/10 bg-[#1D1A2E] px-3.5 py-3 text-[13.5px] leading-relaxed text-white shadow-md">
                          {lines.slice(0, shown).map((line, i) => (
                            <motion.p
                              key={line}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.18 }}
                              className={cn(
                                i === 0 && "font-bold text-[#FBBC05]",
                                i > 0 && i < lines.length - 1 && "mt-1.5 pl-3 -indent-3 text-white/90",
                                i === lines.length - 1 && "mt-2 text-xs text-white/60"
                              )}
                            >
                              {i > 0 && i < lines.length - 1 ? "• " : ""}
                              {line}
                            </motion.p>
                          ))}
                          <p className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-white/45">
                            07:30
                            <CheckCheck className="h-3.5 w-3.5 text-[#8B67CE]" aria-hidden="true" />
                          </p>
                        </div>
                      )}

                      {/* Interactive 1-Tap Discount Approval inside the phone! */}
                      {phase === "done" && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-2 pt-1"
                        >
                          <button
                            suppressHydrationWarning
                            type="button"
                            onClick={() => setApproved(true)}
                            disabled={approved}
                            className={cn(
                              "flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B67CE]",
                              approved
                                ? "bg-white/10 text-white/75"
                                : "bg-gradient-to-r from-[#8B67CE] to-[#6A67CE] text-white shadow-[0_8px_20px_rgba(139,103,206,0.4)] hover:brightness-110"
                            )}
                          >
                            {approved ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#FBBC05]" />
                                {locale === "si" ? "වට්ටම අනුමත කළා" : "Discount Approved"}
                              </>
                            ) : (
                              <>
                                <Sparkles className="h-3.5 w-3.5 text-[#FBBC05]" />
                                {locale === "si" ? "වට්ටම අනුමත කරන්න (තට්ටු කරන්න)" : "Tap to Approve Pending Discount"}
                              </>
                            )}
                          </button>

                          {approved && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.96 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="flex items-start gap-1 rounded-xl bg-[#FBBC05]/16 px-3 py-2 font-mono text-[11px] font-semibold text-[#FBBC05]"
                            >
                              <Check className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>
                                {locale === "si"
                                  ? "POS පද්ධතිය යාවත්කාලීනයි · 07:31"
                                  : "Synced to POS & customer notified · 07:31"}
                              </span>
                            </motion.div>
                          )}
                        </motion.div>
                      )}
                    </div>
                  </div>
                  <p className="mt-2.5 text-center font-mono text-[11px] text-white/45">{b.exampleFigures}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
