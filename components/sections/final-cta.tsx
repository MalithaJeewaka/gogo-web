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
    <section className="relative overflow-hidden border-t border-white/8 bg-[#050507] py-28 sm:py-36">
      <ConnectedFieldCanvas variant="cta" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/18 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-violet-300">
          GOGO Digital Labs
        </span>
        <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-white sm:text-6xl lg:leading-[1.05]">
          The future of your business starts here.
        </h2>
        <p className="mt-5 text-lg text-zinc-300 sm:text-xl">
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
