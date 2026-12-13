"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useIsDesktop, useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

/**
 * Global static studio canvas mounted once in SiteShell:
 * - Subtle architectural dot matrix
 * - Soft ambient cursor studio lamp (desktop fine pointers only)
 * - Tactile micro film-grain
 * (All colorful gradient glows are anchored permanently inside each section via SectionAtmosphere.)
 */
export function StudioBackdrop() {
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();
  const finePointer = useMediaQuery("(pointer: fine)", false);
  const showCursorLamp = isDesktop && finePointer && !reduce;

  const mouseX = useMotionValue(-900);
  const mouseY = useMotionValue(-900);
  const lampX = useSpring(mouseX, { stiffness: 90, damping: 26 });
  const lampY = useSpring(mouseY, { stiffness: 90, damping: 26 });
  const cursorLamp = useMotionTemplate`radial-gradient(560px circle at ${lampX}px ${lampY}px, rgba(139, 103, 206, 0.09), transparent 70%)`;

  useEffect(() => {
    if (!showCursorLamp) return;
    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [showCursorLamp, mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="bg-studio-grid absolute inset-0 opacity-65 dark:opacity-55" />
      {showCursorLamp && <motion.div style={{ background: cursorLamp }} className="absolute inset-0" />}
      <div className="bg-studio-grain absolute inset-0 opacity-[0.03] dark:opacity-[0.045]" />
    </div>
  );
}

/* ============================================================================ */
/* PERMANENTLY ANCHORED PER-SECTION GLOW COMPOSITIONS                           */
/* Same unified clean design, with gradient pools anchored in varied positions. */
/* ============================================================================ */

export type AtmosphereVariant =
  | "shift"
  | "lab"
  | "dawn"
  | "orbital"
  | "gallery"
  | "runway"
  | "dna"
  | "launchpad";

const GLOW_LAYOUTS: Record<
  AtmosphereVariant,
  { pos: string; color: string }[]
> = {
  runway: [
    { pos: "left-10 top-1/4 h-80 w-80", color: "bg-[#6A67CE]/16 dark:bg-[#6A67CE]/22" },
    { pos: "right-10 bottom-1/5 h-80 w-80", color: "bg-[#FBBC05]/15 dark:bg-[#FBBC05]/16" },
  ],
  shift: [
    { pos: "-left-16 top-1/2 -translate-y-1/2 h-96 w-96", color: "bg-[#FC636B]/14 dark:bg-[#FC636B]/18" },
    { pos: "-right-16 top-1/3 h-96 w-96", color: "bg-[#8B67CE]/18 dark:bg-[#8B67CE]/24" },
  ],
  lab: [
    { pos: "left-1/4 -top-16 h-80 w-[440px]", color: "bg-[#8B67CE]/16 dark:bg-[#8B67CE]/22" },
    { pos: "right-12 bottom-10 h-80 w-80", color: "bg-[#6A67CE]/16 dark:bg-[#6A67CE]/22" },
    { pos: "-left-12 bottom-1/4 h-64 w-64", color: "bg-[#FC636B]/12 dark:bg-[#FC636B]/14" },
  ],
  dawn: [
    { pos: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-[680px]", color: "bg-[#FBBC05]/15 dark:bg-[#FBBC05]/16" },
    { pos: "left-12 bottom-6 h-72 w-72", color: "bg-[#8B67CE]/16 dark:bg-[#8B67CE]/22" },
  ],
  orbital: [
    { pos: "right-8 top-12 h-88 w-88", color: "bg-[#8B67CE]/17 dark:bg-[#8B67CE]/22" },
    { pos: "left-8 bottom-12 h-80 w-80", color: "bg-[#FC636B]/13 dark:bg-[#FC636B]/16" },
    { pos: "left-1/2 top-1/3 -translate-x-1/2 h-64 w-64", color: "bg-[#FBBC05]/12 dark:bg-[#FBBC05]/14" },
  ],
  gallery: [
    { pos: "left-1/2 -top-12 -translate-x-1/2 h-72 w-[520px]", color: "bg-[#6A67CE]/16 dark:bg-[#6A67CE]/22" },
    { pos: "right-10 bottom-12 h-72 w-72", color: "bg-[#FC636B]/13 dark:bg-[#FC636B]/16" },
    { pos: "left-10 bottom-16 h-72 w-72", color: "bg-[#8B67CE]/14 dark:bg-[#8B67CE]/18" },
  ],
  dna: [
    { pos: "left-12 top-16 h-80 w-80", color: "bg-[#FC636B]/13 dark:bg-[#FC636B]/16" },
    { pos: "right-16 top-1/2 -translate-y-1/2 h-80 w-80", color: "bg-[#FBBC05]/14 dark:bg-[#FBBC05]/15" },
    { pos: "left-1/3 bottom-8 h-80 w-96", color: "bg-[#8B67CE]/16 dark:bg-[#8B67CE]/22" },
  ],
  launchpad: [
    { pos: "left-1/4 top-1/3 h-80 w-96", color: "bg-[#8B67CE]/18 dark:bg-[#8B67CE]/24" },
    { pos: "right-16 bottom-12 h-72 w-72", color: "bg-[#6A67CE]/16 dark:bg-[#6A67CE]/22" },
  ],
};

export function SectionAtmosphere({
  variant = "runway",
  className,
}: {
  variant?: AtmosphereVariant;
  className?: string;
}) {
  const glows = GLOW_LAYOUTS[variant];

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {/* Unified clean top hairline + subtle horizontal dashed guides */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B67CE]/25 to-transparent" />
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-[0.14] dark:opacity-[0.12]"
      >
        <line x1="0" y1="160" x2="1440" y2="160" stroke="#8B67CE" strokeWidth="0.7" strokeDasharray="4 8" />
        <line x1="0" y1="320" x2="1440" y2="320" stroke="#8B67CE" strokeWidth="0.7" strokeDasharray="4 8" />
      </svg>

      {/* Permanently anchored per-section GOGO spectrum gradient pools */}
      {glows.map((g, i) => (
        <div
          key={i}
          className={cn("absolute rounded-full blur-[115px]", g.pos, g.color)}
        />
      ))}
    </div>
  );
}
