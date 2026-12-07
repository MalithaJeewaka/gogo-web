"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { LocaleCurrencyProvider } from "@/components/layout/locale-currency-context";
import { SimulatorProvider } from "@/components/layout/simulator-context";
import { DemoModalProvider } from "@/components/layout/demo-modal-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LocaleCurrencyProvider>
        <SimulatorProvider>
          <DemoModalProvider>
            <div className="flex min-h-screen flex-col bg-[#060609] text-[#F4F4F6]">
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
