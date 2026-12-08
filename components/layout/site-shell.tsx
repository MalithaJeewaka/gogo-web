"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider, useTheme } from "@/components/layout/theme-context";
import { LocaleCurrencyProvider } from "@/components/layout/locale-currency-context";
import { SimulatorProvider } from "@/components/layout/simulator-context";
import { DemoModalProvider } from "@/components/layout/demo-modal-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import GlowCursor from "@/components/ui/GlowCursor";

function SiteShellInner({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();

  return (
    <div className="relative flex min-h-screen flex-col bg-[#FAFAFC] text-[#18181B] transition-colors duration-300 dark:bg-[#060609] dark:text-[#F4F4F6]">
      {/* Continuous architectural square grid across all sections */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-studio-grid"
        aria-hidden="true"
      />
      {/* Site-wide fluid GlowCursor overlay */}
      <div className="pointer-events-none fixed inset-0 z-[45]">
        <GlowCursor
          color="#8C67CE"
          intensity={theme === "light" ? 0.45 : 0.55}
          trailWidth={2}
          linger={0.85}
          glow={theme === "light" ? 0.5 : 0.65}
          hotspot={0.35}
          clickBurst
          theme={theme}
        />
      </div>
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LocaleCurrencyProvider>
          <SimulatorProvider>
            <DemoModalProvider>
              <SiteShellInner>{children}</SiteShellInner>
            </DemoModalProvider>
          </SimulatorProvider>
        </LocaleCurrencyProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
