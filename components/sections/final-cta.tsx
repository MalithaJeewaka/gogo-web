"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ElectricLogo from "@/components/ui/ElectricLogo";
import { useDemoModal } from "@/components/layout/demo-modal-context";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";

export function FinalCtaSection() {
  const { openDemoModal } = useDemoModal();
  const { t } = useLocaleCurrency();
  const { theme } = useTheme();

  return (
    <section className="relative min-h-[540px] sm:min-h-[620px] flex items-center overflow-hidden bg-[#FAFAFC] text-[#18181B] dark:bg-black dark:text-white py-28 sm:py-36">
      {/* Background studio grid */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-studio-grid" aria-hidden="true" />
      {/* Full-width interactive ElectricLogo background */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <ElectricLogo
          src="/references/Gogo_Logo_Dark_Purple.webp"
          color={theme === "dark" ? "#ecc7ff" : "#8C67CE"}
          glowColor="#8C67CE"
          scale={0.72}
          intensity={0.9}
          glow={1.15}
          thickness={1.5}
          strands={4}
          bend={0.6}
          crackle={1.5}
          arcs={1}
          flicker={0.55}
          fill={0.03}
          speed={2.4}
          interactive
          cursorIntensity={0.85}
          cursorRadius={130}
          theme={theme}
        />
      </div>

      {/* Subtle atmospheric contrast vignette + top/bottom edge fades */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(250,250,252,0.78)_0%,rgba(250,250,252,0.35)_55%,rgba(250,250,252,0.92)_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.88)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-[#FAFAFC] dark:from-black to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[#FAFAFC] dark:from-black to-transparent"
        aria-hidden="true"
      />

      <div className="pointer-events-none relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Four GOGO Service Signature Dots */}
        <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full bg-[#18181B]/75 px-4 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#FBCA00]" />
          <span className="h-2 w-2 rounded-full bg-[#8C67CE]" />
          <span className="h-2 w-2 rounded-full bg-[#15AD41]" />
          <span className="h-2 w-2 rounded-full bg-[#FC5A78]" />
          <span className="ml-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-200">
            {t.finalCta.eyebrow}
          </span>
        </div>

        <h2 className="text-4xl font-bold tracking-[-0.04em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-6xl lg:leading-[1.05]">
          {t.finalCta.title}
        </h2>
        <p className="mt-5 text-lg text-zinc-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] sm:text-xl">
          {t.finalCta.subtitle}
        </p>

        <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button variant="lightOnDark" size="lg" asChild>
            <Link href="#assessment">
              {t.finalCta.primary}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="violet" size="lg" onClick={() => openDemoModal()}>
            {t.finalCta.secondary}
          </Button>
        </div>
      </div>
    </section>
  );
}
