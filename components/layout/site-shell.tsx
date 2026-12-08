"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { LocaleCurrencyProvider } from "@/components/layout/locale-currency-context";
import { SimulatorProvider } from "@/components/layout/simulator-context";
import { DemoModalProvider } from "@/components/layout/demo-modal-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import GlowCursor from "@/components/ui/GlowCursor";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LocaleCurrencyProvider>
        <SimulatorProvider>
          <DemoModalProvider>
            <div className="relative flex min-h-screen flex-col bg-[#060609] text-[#F4F4F6]">
              {/* Site-wide fluid GlowCursor overlay */}
              <div className="pointer-events-none fixed inset-0 z-[45]">
                <GlowCursor
                  color="#8C67CE"
                  intensity={0.55}
                  trailWidth={2}
                  linger={0.85}
                  glow={0.65}
                  hotspot={0.35}
                  clickBurst
                  theme="dark"
                />
              </div>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </DemoModalProvider>
        </SimulatorProvider>
      </LocaleCurrencyProvider>
    </MotionConfig>
  );
}
