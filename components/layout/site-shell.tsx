"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider, useTheme } from "@/components/layout/theme-context";
import { LocaleCurrencyProvider } from "@/components/layout/locale-currency-context";
import { SimulatorProvider } from "@/components/layout/simulator-context";
import { FreeCheckProvider } from "@/components/layout/free-check-modal";
import { UiStateProvider } from "@/components/layout/ui-state";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StickyActionBar } from "@/components/layout/sticky-action-bar";
import GlowCursor from "@/components/ui/GlowCursor";
import { useMediaQuery } from "@/lib/use-media-query";
import type { Locale } from "@/lib/i18n";

function CursorEffect() {
  const { theme } = useTheme();
  const finePointer = useMediaQuery("(pointer: fine)", false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", true);
  if (!finePointer || reducedMotion) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[45]" aria-hidden="true">
      <GlowCursor
        color="#8B67CE"
        intensity={theme === "light" ? 0.42 : 0.56}
        trailWidth={2}
        linger={0.82}
        glow={theme === "light" ? 0.48 : 0.65}
        hotspot={0.35}
        clickBurst
        theme={theme}
      />
    </div>
  );
}

function SiteShellInner({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-surface text-ink">
      {/* Subtle architectural dot matrix + ambient logo-palette aura */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-studio-grid opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[540px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(139,103,206,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(139,103,206,0.20),transparent_70%)]"
        aria-hidden="true"
      />
      <CursorEffect />
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
      <StickyActionBar />
    </div>
  );
}

export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LocaleCurrencyProvider locale={locale}>
          <SimulatorProvider>
            <UiStateProvider>
              <FreeCheckProvider>
                <SiteShellInner>{children}</SiteShellInner>
              </FreeCheckProvider>
            </UiStateProvider>
          </SimulatorProvider>
        </LocaleCurrencyProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
