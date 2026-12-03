"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { DemoModalProvider } from "@/components/layout/demo-modal-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <DemoModalProvider>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </DemoModalProvider>
    </MotionConfig>
  );
}
