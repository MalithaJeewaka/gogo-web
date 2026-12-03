"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConnectedFieldCanvas } from "@/components/ui/connected-field-canvas";
import { useDemoModal } from "@/components/layout/demo-modal-context";

export function FinalCtaSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="relative overflow-hidden border-t border-zinc-200/80 bg-white dark:border-white/8 dark:bg-[#050507] py-28 sm:py-36">
      <ConnectedFieldCanvas variant="cta" />

      {/* Cover.webp soft violet + amber + coral glow in light mode */}
      <div
        className="pointer-events-none absolute left-1/3 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8A64D6]/20 blur-[140px] dark:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 top-1/2 h-[320px] w-[420px] -translate-y-1/2 rounded-full bg-amber-300/25 blur-[130px] dark:hidden"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/18 blur-[150px] dark:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A64D6] dark:text-violet-300">
          GOGO Digital Labs
        </span>
        <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-zinc-950 dark:text-white sm:text-6xl lg:leading-[1.05]">
          The future of your business starts here.
        </h2>
        <p className="mt-5 text-lg text-zinc-600 dark:text-zinc-300 sm:text-xl">
          Better systems. Smarter operations. Greater possibilities.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" asChild>
            <Link href="#assessment">
              Let&apos;s Build Your Future
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => openDemoModal()}
          >
            Book a Free Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
