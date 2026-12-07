"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConnectedFieldCanvas } from "@/components/ui/connected-field-canvas";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";

export function FinalCtaSection() {
  const { openDemoModal } = useDemoModal();
  const { t } = useLocaleCurrency();

  return (
    <section className="relative overflow-hidden bg-[#18181B] py-28 sm:py-36 text-white">
      <ConnectedFieldCanvas variant="cta" />

      {/* Subtle #8C67CE purple & #FBCA00 yellow atmospheric glow on #18181B */}
      <div
        className="pointer-events-none absolute left-1/3 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8C67CE]/25 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 top-1/2 h-[280px] w-[380px] -translate-y-1/2 rounded-full bg-[#FBCA00]/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FBCA00]">
          {t.finalCta.eyebrow}
        </span>
        <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-white sm:text-6xl lg:leading-[1.05]">
          {t.finalCta.title}
        </h2>
        <p className="mt-5 text-lg text-zinc-300 sm:text-xl">
          {t.finalCta.subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button variant="lightOnDark" size="lg" asChild>
            <Link href="#assessment">
              {t.finalCta.primary}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            variant="violet"
            size="lg"
            onClick={() => openDemoModal()}
          >
            {t.finalCta.secondary}
          </Button>
        </div>
      </div>
    </section>
  );
}
