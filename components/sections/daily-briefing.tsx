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
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";

export function DailyBriefingSection() {
  const { openDemoModal } = useDemoModal();
  const { t, formatAmount } = useLocaleCurrency();
  const [visibleCount, setVisibleCount] = useState(0);
  const [inView, setInView] = useState(false);

  const briefingItems = [
    {
      amount: formatAmount(486000),
      text: "in overdue customer payments.",
      tag: "Receivables",
      tone: "text-[#FC5A78]",
    },
    {
      amount: "12 SKUs",
      text: "require immediate restock.",
      tag: "Inventory",
      tone: "text-[#8C67CE]",
    },
    {
      amount: formatAmount(84000),
      text: "in dispatches need invoice match.",
      tag: "Dispatch",
      tone: "text-[#9A7400]",
    },
    {
      amount: "4 Requests",
      text: "await director approval.",
      tag: "Approvals",
      tone: "text-[#15AD41]",
    },
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const phoneRotateY = useTransform(scrollYProgress, [0, 1], [-12, 0]);
  const phoneRotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const phoneScale = useTransform(scrollYProgress, [0, 1], [0.93, 1]);

  useEffect(() => {
    if (!inView) return;
    if (visibleCount >= briefingItems.length) return;
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, 480);
    return () => clearTimeout(timer);
  }, [inView, visibleCount, briefingItems.length]);

  const replayBriefing = () => {
    setVisibleCount(0);
    setInView(true);
  };

  return (
    <section ref={sectionRef} className="relative bg-white py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[36px] bg-[#F7F7FA] p-6 sm:p-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C67CE]">
                <BellRing className="h-3.5 w-3.5" />
                {t.briefing.eyebrow}
              </div>

              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#18181B] sm:text-5xl lg:leading-[1.08]">
                {t.briefing.title}
              </h2>

              <p className="max-w-md text-base leading-relaxed text-zinc-600">
                {t.briefing.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => openDemoModal("Owner's Daily Business Briefing")}
                >
                  {t.briefing.cta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" onClick={replayBriefing}>
                  <RotateCcw className="h-4 w-4" />
                  {t.briefing.replay}
                </Button>
              </div>
            </div>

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
              <TiltCard3D intensity={8} className="max-w-[360px] group">
                <div className="relative w-full rounded-[44px] bg-[#18181B] p-3 shadow-[0_32px_80px_rgba(24,24,27,0.22)]">
                  <div className="mx-auto mb-2.5 flex h-5 w-24 items-center justify-center rounded-full bg-black">
                    <span className="h-1 w-8 rounded-full bg-zinc-700" />
                  </div>

                  <div className="rounded-[34px] bg-white p-5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#8C67CE]" />
                        07:30 AM
                      </span>
                      <div className="flex items-center gap-2">
                        <Wifi className="h-3 w-3" />
                        <span>100%</span>
                      </div>
                    </div>

                    <div className="mt-4 pb-3">
                      <h3 className="text-lg font-bold text-[#18181B]">
                        {t.briefing.greeting}
                      </h3>
                      <p className="text-xs text-zinc-500">{t.briefing.prompt}</p>
                    </div>

                    <div className="space-y-2.5 min-h-[240px]">
                      {briefingItems.slice(0, visibleCount).map((item, index) => (
                        <motion.div
                          key={item.tag}
                          initial={{ opacity: 0, y: 14, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 220,
                            damping: 22,
                          }}
                          className="rounded-2xl bg-[#F7F7FA] p-3"
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span className={`font-mono font-semibold uppercase ${item.tone}`}>
                              {item.tag}
                            </span>
                            <span className="font-mono text-zinc-400">
                              07:{24 + index}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-zinc-700">
                            <strong className="font-mono text-[#18181B]">
                              {item.amount}
                            </strong>{" "}
                            {item.text}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-[#15AD41]/12 px-3 py-2 text-[11px] font-semibold text-[#0F8A33]">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Synced across branches
                      </span>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
