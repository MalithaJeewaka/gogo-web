"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BatteryFull, CheckCheck, Play, RotateCcw, Signal, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type Phase = "idle" | "typing" | "writing" | "done";

/**
 * "Every morning at 7:30": a phone receives a WhatsApp-style business summary.
 * Nothing moves until the visitor presses Play (motion budget).
 */
export function DailyBriefingSection() {
  const { t, formatAmount } = useLocaleCurrency();
  const b = t.briefing;
  const reduce = useReducedMotion();
  const [playPhase, setPhase] = useState<Phase>("idle");
  const [playShown, setShown] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const lines = [
    b.greeting,
    b.lines.sales.replace("{amount}", formatAmount(486250)),
    b.lines.lowStock,
    b.lines.owed.replace("{amount}", formatAmount(38500)),
    b.lines.approval,
    b.signOff,
  ];

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  // Reduced motion: the finished message shows straight away
  const phase: Phase = reduce ? "done" : playPhase;
  const shown = reduce ? lines.length : playShown;

  const play = () => {
    clear();
    if (reduce) {
      setPhase("done");
      setShown(lines.length);
      return;
    }
    setShown(0);
    setPhase("typing");
    timers.current.push(
      setTimeout(() => {
        setPhase("writing");
        lines.forEach((_, i) => {
          timers.current.push(
            setTimeout(() => {
              setShown(i + 1);
              if (i === lines.length - 1) setPhase("done");
            }, i * 380)
          );
        });
      }, 750)
    );
  };

  return (
    <section
      id={sectionIds.morningMessage}
      aria-labelledby="briefing-title"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 rounded-[36px] bg-tint-green p-5 ring-1 ring-[#0E7A3A]/15 sm:p-12 lg:grid-cols-12 dark:ring-[#6EE794]/10">
          <div className="space-y-5 lg:col-span-6">
            <h2
              id="briefing-title"
              className="text-3xl font-bold tracking-[-0.03em] text-ink text-balance sm:text-4xl lg:text-[44px] lg:leading-[1.08]"
            >
              {b.title}
            </h2>
            <p className="max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">{b.subtitle}</p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
              <Button variant="violet" size="lg" className="min-h-12" onClick={play}>
                {phase === "idle" ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                )}
                {phase === "idle" ? b.play : b.replay}
              </Button>
              <FreeCheckButton variant="secondary" className="min-h-12" need="ai" />
            </div>
          </div>

          {/* Phone */}
          <div className="flex justify-center lg:col-span-6">
            <div className="w-full max-w-[340px] rounded-[44px] bg-[#18181B] p-3 shadow-[0_32px_80px_rgba(24,24,27,0.22)]">
              <div className="mx-auto mb-2 h-5 w-24 rounded-full bg-black" aria-hidden="true" />
              <div className="overflow-hidden rounded-[34px] bg-[#ECE5DD] dark:bg-[#0B141A]">
                {/* Status bar */}
                <div className="flex items-center justify-between bg-[#075E54] px-5 pt-2 text-[12px] font-semibold text-white dark:bg-[#1F2C34]">
                  <span>7:30</span>
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <Signal className="h-3 w-3" />
                    <Wifi className="h-3 w-3" />
                    <BatteryFull className="h-3.5 w-3.5" />
                  </span>
                </div>
                {/* Chat header */}
                <div className="flex items-center gap-3 bg-[#075E54] px-4 pb-3 pt-2 text-white dark:bg-[#1F2C34]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-purple-strong text-[13px] font-bold">
                    GO
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold leading-tight">{b.sender}</p>
                    <p className="text-[12px] text-white/80">
                      {phase === "typing" ? b.typing : "WhatsApp"}
                    </p>
                  </div>
                </div>

                <div className="min-h-[330px] space-y-2 p-3" aria-live="polite">
                  {phase === "idle" ? (
                    <div className="flex h-[310px] flex-col items-center justify-center gap-3 text-center">
                      <p className="rounded-2xl bg-white/90 px-4 py-3 text-[14px] font-semibold text-[#18181B] shadow-sm dark:bg-[#202C33] dark:text-white">
                        {b.notification}
                      </p>
                      <p className="max-w-[14rem] text-[13px] text-[#3F3F46] dark:text-zinc-300">{b.pressPlay}</p>
                    </div>
                  ) : (
                    <>
                      <AnimatePresence>
                        {phase === "typing" && (
                          <motion.p
                            key="typing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.1 } }}
                            className="w-fit rounded-2xl rounded-tl-md bg-white px-3.5 py-2 text-[14px] italic text-[#52525B] dark:bg-[#202C33] dark:text-zinc-300"
                          >
                            {b.typing}
                          </motion.p>
                        )}
                      </AnimatePresence>
                      {shown > 0 && (
                        <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-[14px] leading-relaxed text-[#18181B] shadow-sm dark:bg-[#202C33] dark:text-white">
                          {lines.slice(0, shown).map((line, i) => (
                            <motion.p
                              key={line}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
                              className={cn(i === 0 && "font-semibold", i > 0 && i < lines.length - 1 && "mt-1.5 pl-3 -indent-3")}
                            >
                              {i > 0 && i < lines.length - 1 ? "• " : ""}
                              {line}
                            </motion.p>
                          ))}
                          <p className="mt-1 flex items-center justify-end gap-1 text-[12px] text-[#52525B] dark:text-zinc-400">
                            7:30
                            <CheckCheck className="h-3.5 w-3.5 text-[#34B7F1]" aria-hidden="true" />
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
              <p className="mt-3 text-center text-[13px] text-zinc-300">{b.exampleFigures}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
