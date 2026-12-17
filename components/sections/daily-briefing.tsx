"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { BatteryFull, Check, CheckCheck, Signal, Sparkles, Wifi } from "@/components/ui/icons";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { GogoLogo } from "@/components/ui/gogo-logo";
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
              <div className="relative w-full max-w-[400px] rounded-[52px] border-[3px] border-[#3F3F46] bg-[#141417] p-3 shadow-[0_36px_100px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.12)] sm:max-w-[430px] dark:shadow-[0_36px_100px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(255,255,255,0.12)]">
                {/* Realistic Side Hardware Buttons */}
                <span className="pointer-events-none absolute -left-[5px] top-28 h-8 w-[3px] rounded-l-sm bg-[#3F3F46]" aria-hidden="true" />
                <span className="pointer-events-none absolute -left-[5px] top-40 h-12 w-[3px] rounded-l-sm bg-[#3F3F46]" aria-hidden="true" />
                <span className="pointer-events-none absolute -right-[5px] top-36 h-16 w-[3px] rounded-r-sm bg-[#3F3F46]" aria-hidden="true" />

                <div className="overflow-hidden rounded-[40px] bg-[#EFEAE2] ring-1 ring-white/10 dark:bg-[#0B141A]">
                  {/* Dynamic Island + WhatsApp Status Bar */}
                  <div className="relative flex items-center justify-between bg-[#075E54] px-6 pb-2 pt-3.5 font-mono text-[11px] font-semibold text-white/95 dark:bg-[#1F2C34]">
                    <span>07:30</span>
                    <div className="absolute left-1/2 top-2.5 flex h-5 w-24 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 shadow-inner" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]/80" />
                    </div>
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <Signal className="h-3 w-3" />
                      <Wifi className="h-3 w-3" />
                      <BatteryFull className="h-3.5 w-3.5 text-[#25D366]" />
                    </span>
                  </div>

                  {/* WhatsApp Chat Header */}
                  <div className="flex items-center justify-between border-b border-black/10 bg-[#075E54] px-4 pb-3 pt-1.5 text-white dark:border-white/10 dark:bg-[#1F2C34]">
                    <div className="flex items-center gap-3">
                      <div className="flex shrink-0 items-center justify-center rounded-xl bg-white/95 px-2 py-1.5 shadow-sm dark:bg-[#111B21]">
                        <GogoLogo size="sm" className="[&_img]:h-4" />
                      </div>
                      <div>
                        <p className="text-[15px] font-bold leading-tight text-white">{b.sender}</p>
                        <p className="text-[11px] text-white/80">
                          {phase === "typing" ? b.typing : "online"}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-white/90">
                      WhatsApp
                    </span>
                  </div>

                  {/* Live WhatsApp Message Stream + Interactive 1-Tap Approval */}
                  <div className="flex min-h-[430px] flex-col justify-between space-y-4 p-4 sm:min-h-[460px] sm:p-5" aria-live="polite">
                    <div className="space-y-3">
                      {/* WhatsApp Date Chip */}
                      <div className="flex justify-center">
                        <span className="rounded-lg bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#54656F] shadow-xs dark:bg-[#182229] dark:text-[#8696A0]">
                          Today
                        </span>
                      </div>

                      <AnimatePresence>
                        {phase === "typing" && (
                          <motion.p
                            key="typing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="w-fit rounded-xl rounded-tl-none bg-white px-3.5 py-2 font-mono text-xs text-[#54656F] shadow-xs dark:bg-[#202C33] dark:text-[#8696A0]"
                          >
                            {b.typing}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      {shown > 0 && (
                        <div className="max-w-[95%] rounded-xl rounded-tl-none bg-white px-3.5 py-3 text-[13.5px] leading-relaxed text-[#111B21] shadow-sm dark:bg-[#202C33] dark:text-[#E9EDEF]">
                          {lines.slice(0, shown).map((line, i) => (
                            <motion.p
                              key={line}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.18 }}
                              className={cn(
                                i === 0 && "font-bold text-[#075E54] dark:text-[#25D366]",
                                i > 0 && i < lines.length - 1 && "mt-2 pl-3 -indent-3 text-[#111B21]/90 dark:text-[#E9EDEF]/95",
                                i === lines.length - 1 && "mt-2.5 text-xs text-[#667781] dark:text-[#8696A0]"
                              )}
                            >
                              {i > 0 && i < lines.length - 1 ? "• " : ""}
                              {line}
                            </motion.p>
                          ))}
                          <p className="mt-1.5 flex items-center justify-end gap-1 font-mono text-[10px] text-[#667781] dark:text-[#8696A0]">
                            07:30
                            <CheckCheck className="h-3.5 w-3.5 text-[#53BDEB]" aria-hidden="true" />
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Interactive 1-Tap Discount Approval inside WhatsApp */}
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
                            "flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]",
                            approved
                              ? "bg-white text-[#54656F] shadow-xs dark:bg-[#202C33] dark:text-[#8696A0]"
                              : "bg-[#00A884] text-white shadow-[0_8px_20px_rgba(0,168,132,0.35)] hover:brightness-110"
                          )}
                        >
                          {approved ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#25D366]" />
                              {locale === "si" ? "වට්ටම අනුමත කළා" : "Discount Approved"}
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-3.5 w-3.5 text-white" />
                              {locale === "si" ? "වට්ටම අනුමත කරන්න (තට්ටු කරන්න)" : "Tap to Approve Pending Discount"}
                            </>
                          )}
                        </button>

                        {approved && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="rounded-xl bg-[#D9FDD3] px-3 py-2 font-mono text-[11px] font-semibold text-[#111B21] shadow-xs dark:bg-[#005C4B] dark:text-[#E9EDEF]"
                          >
                            {locale === "si"
                              ? "✓ POS පද්ධතිය යාවත්කාලීනයි · 07:31"
                              : "✓ Synced to POS & customer notified · 07:31"}
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </div>

                  {/* WhatsApp Bottom Composer Bar */}
                  <div className="flex items-center gap-2 bg-[#F0F2F5] px-3 py-2.5 dark:bg-[#1F2C34]" aria-hidden="true">
                    <div className="flex-1 rounded-full bg-white px-4 py-2 text-xs text-[#667781] dark:bg-[#2A3942] dark:text-[#8696A0]">
                      Message
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#00A884] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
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
