"use client";

import React from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import ElectricLogo from "@/components/ui/ElectricLogo";
import { WhatsAppLink } from "@/components/ui/contact-links";
import { Magnetic, StudioPill } from "@/components/ui/brand-primitives";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";

export function FinalCtaSection() {
  const { openFreeCheck } = useFreeCheck();
  const { t, locale } = useLocaleCurrency();

  return (
    <section
      aria-labelledby="final-cta-title"
      className="relative flex min-h-[540px] items-center overflow-hidden bg-[#120C22] py-24 text-white sm:min-h-[620px] sm:py-32"
    >
      {/* Ambient Brand Spectrum Horizon */}
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-96 rounded-full bg-[#8B67CE]/30 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-36 right-1/4 h-72 w-80 rounded-full bg-[#8B67CE]/22 blur-[130px]"
        aria-hidden="true"
      />

      {/* Interactive Cursor-Reactive Electric GOGO Outline */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <ElectricLogo
          src="/brand/gogo-logo-trace.png"
          color="#E6D8FF"
          glowColor="#8B67CE"
          scale={0.74}
          intensity={0.92}
          glow={1.15}
          thickness={1.5}
          strands={4}
          bend={0.6}
          crackle={1.35}
          arcs={1}
          flicker={0.45}
          fill={0.03}
          speed={2.1}
          interactive
          cursorIntensity={0.9}
          cursorRadius={140}
          theme="dark"
        />
      </div>

      {/* Radial Readability Veil */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(18,12,34,0.80)_0%,rgba(18,12,34,0.38)_55%,rgba(18,12,34,0.88)_100%)]"
        aria-hidden="true"
      />

      {/* Top Spectrum Hairline */}
      <div className="bg-gogo-spectrum pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] opacity-80" aria-hidden="true" />

      <div className="pointer-events-none relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-5 flex justify-center">
          <StudioPill dark anchor>
            {locale === "si" ? "GOGO DIGITAL LABS · අරඹමු" : "GOGO DIGITAL LABS · LET'S BUILD"}
          </StudioPill>
        </div>

        <h2
          id="final-cta-title"
          className="font-display text-balance text-4xl font-extrabold tracking-[-0.045em] text-white sm:text-6xl lg:leading-[1.04]"
        >
          {t.finalCta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-[#E6DFF7] sm:text-xl">{t.finalCta.subtitle}</p>

        <div className="pointer-events-auto mt-10 flex flex-col items-center gap-4">
          <Magnetic>
            <button
              suppressHydrationWarning
              type="button"
              onClick={() => openFreeCheck()}
              className="group/fcta inline-flex min-h-13 cursor-pointer items-center gap-3 rounded-full bg-white pl-7 pr-2.5 text-[15px] font-extrabold text-[#1B1B1B] shadow-[0_18px_50px_rgba(139,103,206,0.45)] transition-all hover:bg-[#F5F1FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B67CE]"
            >
              <span>{t.freeCheck.button}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8B67CE] text-white transition-transform duration-200 group-hover/fcta:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </Magnetic>

          <p className="flex flex-wrap items-center justify-center gap-x-2 text-sm text-white/75">
            <span>{t.finalCta.whatsappLine}</span>
            <WhatsAppLink
              className="font-semibold text-white underline-offset-4 hover:underline"
              iconClassName="text-[#25D366]"
            />
          </p>
        </div>
      </div>
    </section>
  );
}
