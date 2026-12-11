"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ElectricLogo from "@/components/ui/ElectricLogo";
import { WhatsAppLink } from "@/components/ui/contact-links";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";

/**
 * Closing call to action on a solid deep-purple band, the same in light and dark
 * mode, so the glow and the button always have contrast (brief 2.3).
 * The electric outline traces public/brand/gogo-logo-trace.png: the on-dark logo
 * with the first "GO" cut out of the bubble, so all four letters get an outline.
 */
export function FinalCtaSection() {
  const { openFreeCheck } = useFreeCheck();
  const { t } = useLocaleCurrency();

  return (
    <section
      aria-labelledby="final-cta-title"
      className="relative flex min-h-[520px] items-center overflow-hidden bg-brand-band py-24 text-white sm:min-h-[600px] sm:py-32"
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <ElectricLogo
          src="/brand/gogo-logo-trace.png"
          color="#ecc7ff"
          glowColor="#8C67CE"
          scale={0.72}
          intensity={0.9}
          glow={1.1}
          thickness={1.5}
          strands={4}
          bend={0.6}
          crackle={1.4}
          arcs={1}
          flicker={0.5}
          fill={0.03}
          speed={2.2}
          interactive
          cursorIntensity={0.85}
          cursorRadius={130}
          theme="dark"
        />
      </div>

      {/* Keep the text readable over the glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(42,24,80,0.78)_0%,rgba(42,24,80,0.35)_55%,rgba(42,24,80,0.85)_100%)]"
        aria-hidden="true"
      />

      <div className="pointer-events-none relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="final-cta-title"
          className="text-balance text-4xl font-bold tracking-[-0.04em] text-white sm:text-6xl lg:leading-[1.05]"
        >
          {t.finalCta.title}
        </h2>
        <p className="mt-5 text-lg text-[#E9E2F7] sm:text-xl">{t.finalCta.subtitle}</p>

        <div className="pointer-events-auto mt-10 flex flex-col items-center gap-4">
          <Button variant="lightOnDark" size="lg" className="min-h-12" onClick={() => openFreeCheck()}>
            {t.freeCheck.button}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <p className="flex flex-wrap items-center justify-center gap-x-2 text-base text-[#E9E2F7]">
            {t.finalCta.whatsappLine}
            <WhatsAppLink className="font-semibold text-white underline-offset-4 hover:underline" />
          </p>
        </div>
      </div>
    </section>
  );
}
