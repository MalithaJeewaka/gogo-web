"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  Clock,
  RotateCcw,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { useDemoModal } from "@/components/layout/demo-modal-context";

const briefingItems = [
  {
    amount: "Rs. 486,000",
    text: "in overdue customer payments.",
    tag: "Receivables",
    tone: "text-amber-600 dark:text-amber-300",
  },
  {
    amount: "12 products",
    text: "require replenishment.",
    tag: "Inventory",
    tone: "text-rose-600 dark:text-rose-300",
  },
  {
    amount: "Rs. 84,000",
    text: "in dispatches require invoice reconciliation.",
    tag: "Dispatch",
    tone: "text-[#8A64D6] dark:text-violet-300",
  },
  {
    amount: "4 purchase requests",
    text: "await approval.",
    tag: "Approvals",
    tone: "text-indigo-600 dark:text-indigo-300",
  },
  {
    amount: "Rs. 620,000",
    text: "in supplier payments are due within seven days.",
    tag: "Treasury",
    tone: "text-emerald-600 dark:text-emerald-300",
  },
];

export function DailyBriefingSection() {
  const { openDemoModal } = useDemoModal();
  const [visibleCount, setVisibleCount] = useState(0);
  const [inView, setInView] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const phoneRotateY = useTransform(scrollYProgress, [0, 1], [-14, 0]);
  const phoneRotateX = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const phoneScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  useEffect(() => {
    if (!inView) return;
    if (visibleCount >= briefingItems.length) return;
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, 500);
    return () => clearTimeout(timer);
  }, [inView, visibleCount]);

  const replayBriefing = () => {
    setVisibleCount(0);
    setInView(true);
  };

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-zinc-200/80 bg-[#FAFAFC] dark:border-white/8 dark:bg-[#06060b] py-24 sm:py-32 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute left-1/3 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-violet-300/25 dark:bg-violet-600/12 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-300 bg-violet-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300">
              <BellRing className="h-3.5 w-3.5" />
              Owner&apos;s Daily Briefing
            </div>

            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-5xl lg:leading-[1.08]">
              Wake up with your business under control.
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              One morning briefing covering every overdue balance, stock alert, and pending approval—delivered before your day starts.
            </p>

            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#8A64D6] dark:text-violet-300">
              Your business. Your decisions. Complete visibility.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => openDemoModal("Owner's Daily Business Briefing")}
              >
                Experience the Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="lg" onClick={replayBriefing}>
                <RotateCcw className="h-4 w-4" />
                Replay Briefing
              </Button>
            </div>
          </div>

          {/* 3D Scroll-Tilted & Pointer-Reactive Smartphone Mockup */}
          <motion.div
            onViewportEnter={() => setInView(true)}
            viewport={{ once: true, amount: 0.3 }}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    perspective: "1400px",
                    rotateY: phoneRotateY,
                    rotateX: phoneRotateX,
                    scale: phoneScale,
                  }
            }
            className="lg:col-span-6 flex justify-center will-change-transform"
          >
            <TiltCard3D intensity={9} className="max-w-[380px] group">
              <div className="relative w-full rounded-[46px] border-[3px] border-zinc-300 bg-zinc-100 p-3 shadow-[0_36px_100px_rgba(15,23,42,0.18)] dark:border-zinc-700/80 dark:bg-[#07070b] dark:shadow-[0_40px_110px_rgba(0,0,0,0.9)]">
                <div className="mx-auto mb-3 flex h-6 w-28 items-center justify-center rounded-full bg-zinc-900 dark:bg-black border border-zinc-800 dark:border-white/10">
                  <span className="h-1.5 w-10 rounded-full bg-zinc-700 dark:bg-zinc-800" />
                </div>

                <div className="rounded-[34px] border border-zinc-200 bg-white p-4 sm:p-5 dark:border-white/8 dark:bg-gradient-to-b dark:from-[#10101a] dark:to-[#08080c]">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#8A64D6] dark:text-violet-300" />
                      07:30 AM
                    </span>
                    <div className="flex items-center gap-2">
                      <Wifi className="h-3 w-3" />
                      <span>100%</span>
                    </div>
                  </div>

                  <div className="mt-4 border-b border-zinc-200 dark:border-white/8 pb-3.5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#8A64D6] dark:text-violet-300">
                      GOGO Executive Pulse · Demo
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-zinc-950 dark:text-white">
                      Good morning, Director.
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Here is what requires your attention today.
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5 min-h-[290px]">
                    {briefingItems.slice(0, visibleCount).map((item, index) => (
                      <motion.div
                        key={item.tag}
                        initial={{ opacity: 0, y: 16, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 220,
                          damping: 22,
                        }}
                        className="rounded-2xl border border-zinc-200/90 bg-[#FAFAFC] p-3 shadow-sm dark:border-white/10 dark:bg-white/[0.04] backdrop-blur-md"
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span className={`font-mono font-semibold uppercase tracking-wider ${item.tone}`}>
                            {item.tag}
                          </span>
                          <span className="font-mono text-zinc-400 dark:text-zinc-500">
                            07:{24 + index} AM
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-snug text-zinc-700 dark:text-zinc-200">
                          <span className="font-mono font-semibold text-zinc-950 dark:text-white">
                            {item.amount}
                          </span>{" "}
                          {item.text}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-300/80 bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/[0.06] dark:text-emerald-300">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      All branches synced
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
