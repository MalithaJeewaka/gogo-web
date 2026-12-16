"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { BatteryFull, Check, CheckCheck, Signal, Sparkles, Wifi } from "@/components/ui/icons";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { Reveal, StudioPill } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type Phase = "typing" | "writing" | "done";

/**
 * 07:30 AM Live WhatsApp Pulse Showcase:
 * Full-height section with editorial copy on the left and a large interactive
 * iPhone mockup on the right, sitting directly on the section background.
 */
export function DailyBriefingSection() {
  const { t, locale, formatAmount } = useLocaleCurrency();
  const b = t.briefing;
  const reduce = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3 });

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

  useEffect(() => {
    if (reduce || !inView) return;
    let cancelled = false;

    const runCycle = () => {
      if (cancelled) return;
      clear();
      setApproved(false);
      setShown(0);
      setPhase("typing");
      timers.current.push(
        setTimeout(() => {
          if (cancelled) return;
          setPhase("writing");
          for (let i = 0; i < 6; i++) {
            timers.current.push(
              setTimeout(() => {
                if (cancelled) return;
                setShown(i + 1);
                if (i === 5) {
                  setPhase("done");
                  timers.current.push(setTimeout(runCycle, 2600));
                }
              }, i * 280)
            );
          }
        }, 500)
      );
    };

    const startTimer = setTimeout(runCycle, 120);
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      clear();
    };
  }, [inView, reduce, clear]);

  const phase: Phase = reduce ? "done" : playPhase;
  const shown = reduce ? lines.length : playShown;

  return (
    <section
      id={sectionIds.morningMessage}
      aria-labelledby="briefing-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden py-20 sm:py-28"
    >
      <SectionAtmosphere variant="dawn" />
      <div ref={sectionRef} className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Pitch */}
            <div className="space-y-6 lg:col-span-6">
              <StudioPill anchor>
                {locale === "si" ? "07:30 AM · ස්වයංක්‍රීය සාරාංශය" : "07:30 AM · WHATSAPP AUTOPILOT"}
              </StudioPill>

              <h2
                id="briefing-title"
                className="font-display text-4xl font-extrabold tracking-[-0.04em] text-ink text-balance sm:text-5xl lg:text-[54px] lg:leading-[1.05]"
              >
                {b.title}
              </h2>

              <p className="max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
                {b.subtitle}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { label: locale === "si" ? "විකුණුම්" : "Daily Sales" },
                  { label: locale === "si" ? "අඩු තොග" : "Low Stock" },
                  { label: locale === "si" ? "අනුමැතිය" : "1-Tap Approvals" },
                ].map((pill) => (
                  <span
                    key={pill.label}
                    className="inline-flex items-center rounded-full border border-line bg-surface-raised/80 px-3.5 py-1.5 text-xs font-semibold text-ink"
                  >
                    {pill.label}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <FreeCheckButton
                  variant="primary"
                  className="min-h-12"
                  need="ai"
                />
              </div>
            </div>

            {/* Right Big Interactive iPhone Mockup */}
            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <div className="w-full max-w-[400px] rounded-[50px] border border-line dark:border-white/15 bg-white dark:bg-[#09080F] p-3.5 shadow-[0_36px_100px_rgba(139,103,206,0.2)] sm:max-w-[430px] dark:shadow-[0_36px_100px_rgba(19,16,31,0.38)]">
                <div className="mx-auto mb-2.5 flex h-5 w-28 items-center justify-center rounded-full bg-black">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8B67CE]" />
                </div>

                <div className="overflow-hidden rounded-[36px] bg-surface-sunken dark:bg-[#12161F]">
                  {/* Phone Status Bar */}
                  <div className="flex items-center justify-between bg-white dark:bg-[#1A162B] px-5 pt-2.5 font-mono text-[11px] font-semibold text-ink/85 dark:text-white/90">
                    <span>07:30</span>
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <Signal className="h-3 w-3" />
                      <Wifi className="h-3 w-3" />
                      <BatteryFull className="h-3.5 w-3.5 text-brand-yellow-text dark:text-[#FBBC05]" />
                    </span>
                  </div>

                  {/* Chat Header */}
                  <div className="flex items-center gap-3 border-b border-line dark:border-white/10 bg-white dark:bg-[#1A162B] px-4 pb-3 pt-2 text-ink dark:text-white">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8B67CE] to-[#6A67CE] text-xs font-extrabold shadow-[0_0_16px_rgba(139,103,206,0.5)]">
                      GO
                    </span>
                    <div>
                      <p className="text-[15px] font-bold leading-tight">{b.sender}</p>
                      <p className="font-mono text-[11px] text-brand-purple-text dark:text-[#CBB6F8]">
                        {phase === "typing" ? b.typing : "WhatsApp · Autopilot"}
                      </p>
                    </div>
                  </div>

                  {/* Live Message Stream + Interactive 1-Tap Approval */}
                  <div className="flex min-h-[460px] flex-col justify-between space-y-4 p-5 sm:min-h-[500px]" aria-live="polite">
                    <AnimatePresence>
                      {phase === "typing" && (
                        <motion.p
                          key="typing"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-fit rounded-2xl rounded-tl-sm bg-white dark:bg-white/10 px-3.5 py-2 font-mono text-xs text-ink-muted dark:text-white/75"
                        >
                          {b.typing}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {shown > 0 && (
                      <div className="max-w-[95%] rounded-2xl rounded-tl-sm border border-line dark:border-white/10 bg-white dark:bg-[#1D1A2E] px-4 py-3.5 text-[14px] leading-relaxed text-ink dark:text-white shadow-sm dark:shadow-md">
                        {lines.slice(0, shown).map((line, i) => (
                          <motion.p
                            key={line}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.18 }}
                            className={cn(
                              i === 0 && "font-bold text-brand-yellow-text dark:text-[#FBBC05]",
                              i > 0 && i < lines.length - 1 && "mt-2 pl-3 -indent-3 text-ink/85 dark:text-white/90",
                              i === lines.length - 1 && "mt-2.5 text-xs text-ink-muted dark:text-white/60"
                            )}
                          >
                            {i > 0 && i < lines.length - 1 ? "• " : ""}
                            {line}
                          </motion.p>
                        ))}
                        <p className="mt-1.5 flex items-center justify-end gap-1 font-mono text-[10px] text-ink-muted dark:text-white/45">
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
                            "flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B67CE]",
                            approved
                              ? "bg-white dark:bg-white/10 text-ink-muted dark:text-white/75"
                              : "bg-gradient-to-r from-[#8B67CE] to-[#6A67CE] text-white shadow-[0_8px_20px_rgba(139,103,206,0.4)] hover:brightness-110"
                          )}
                        >
                          {approved ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-brand-yellow-text dark:text-[#FBBC05]" />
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
                            className="rounded-xl bg-[#FFF9EB] dark:bg-[#FBBC05]/16 px-3 py-2 font-mono text-[11px] font-semibold text-brand-yellow-text dark:text-[#FBBC05]"
                          >
                            {locale === "si"
                              ? "✓ POS පද්ධතිය යාවත්කාලීනයි · 07:31"
                              : "✓ Synced to POS & customer notified · 07:31"}
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
                <p className="mt-2.5 text-center font-mono text-[11px] text-ink-muted dark:text-white/45">{b.exampleFigures}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
