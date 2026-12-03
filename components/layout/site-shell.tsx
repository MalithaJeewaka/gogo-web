"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { DemoModalProvider } from "@/components/layout/demo-modal-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <DemoModalProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </DemoModalProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
