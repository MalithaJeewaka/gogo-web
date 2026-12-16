"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The iconic 3 overlapping colour dots from Gogo Logo Puple.png ("Digital Labs ●●●"):
 *   1. #6A67CE (Indigo-Periwinkle)
 *   2. #FC636B (Electric Coral)
 *   3. #FBBC05 (Solar Gold)
 */
export function TriDots({
  size = "sm",
  animated = true,
  className,
}: {
  size?: "xs" | "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}) {
  const dims = {
    xs: { dot: "h-2 w-2", overlap: "-ml-0.5" },
    sm: { dot: "h-2.5 w-2.5", overlap: "-ml-1" },
    md: { dot: "h-3.5 w-3.5", overlap: "-ml-1.5" },
    lg: { dot: "h-5 w-5", overlap: "-ml-2" },
  }[size];

  return (
    <span
      className={cn(" group/dots inline-flex items-center select-none", className)}
      aria-hidden="true"
    >
      <span
        className={cn(
          "relative z-[3] rounded-full bg-[#6A67CE] transition-transform duration-300",
          dims.dot,
          animated && "group-hover/dots:-translate-x-0.5"
        )}
      />
      <span
        className={cn(
          "relative z-[2] rounded-full bg-[#FC636B] transition-transform duration-300",
          dims.dot,
          dims.overlap,
          animated && "group-hover/dots:scale-110"
        )}
      />
      <span
        className={cn(
          "relative z-[1] rounded-full bg-[#FBBC05] transition-transform duration-300",
          dims.dot,
          dims.overlap,
          animated && "group-hover/dots:translate-x-0.5"
        )}
      />
    </span>
  );
}

/**
 * Eyebrow badge styled with the signature GOGO Tri-Dot motif.
 */
export function StudioPill({
  children,
  dark = false,
  anchor = false,
  className,
}: {
  children: React.ReactNode;
  dark?: boolean;
  anchor?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "group/dots inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide",
        dark
          ? "border-white/12 bg-white/[0.06] text-white/90 backdrop-blur-md"
          : "border-line bg-surface-raised/90 text-ink shadow-[0_2px_12px_rgba(139,103,206,0.08)] backdrop-blur-md",
        className
      )}
    >
      <span
        data-tridot-anchor={anchor ? "section" : undefined}
        className="inline-flex items-center"
      >
        <TriDots size="sm" />
      </span>
      <span>{children}</span>
    </span>
  );
}

/**
 * Signature purple speech-bubble capsule inspired by the "GO" mark in Gogo Logo Puple.png.
 */
export function SpeechCapsule({
  children,
  color = "#8B67CE",
  textColor,
  className,
}: {
  children: React.ReactNode;
  color?: string;
  textColor?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center rounded-full px-[0.38em] py-[0.05em] leading-[1.08]",
        !textColor && "text-white dark:text-[#1B1B1B]",
        className
      )}
      style={{ backgroundColor: color, ...(textColor ? { color: textColor } : undefined) }}
    >
      {children}
      {/* Crisp speech-bubble tail at bottom-right matching the GOGO logo */}
      <svg
        viewBox="0 0 18 14"
        className="pointer-events-none absolute -bottom-[0.17em] right-[0.34em] h-[0.26em] w-[0.34em]"
        aria-hidden="true"
      >
        <path d="M0 0 L18 0 L15 14 Z" fill={color} />
      </svg>
    </span>
  );
}

/**
 * Cursor-tracking spotlight card with ultra-smooth spring glare & glowing border reveal.
 */
export function SpotlightCard({
  children,
  accent = "rgba(139, 103, 206, 0.18)",
  dark = false,
  className,
  contentClassName,
  id,
}: {
  children: React.ReactNode;
  accent?: string;
  dark?: boolean;
  /** Classes for the card shell: padding, border, sizing. */
  className?: string;
  /**
   * Classes for the inner content wrapper. Layout (flex, gap, justify) must go
   * here: children render inside this wrapper, not directly in the shell.
   */
  contentClassName?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const sx = useSpring(mx, { stiffness: 260, damping: 28 });
  const sy = useSpring(my, { stiffness: 260, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx}px ${sy}px, ${accent}, transparent 70%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <div
      id={id}
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-[28px] border transition-all duration-300",
        dark
          ? "border-[#8B67CE]/22 bg-[#F5F1FD] text-ink shadow-[0_18px_50px_rgba(139,103,206,0.14)] hover:border-[#8B67CE]/45 dark:border-white/10 dark:bg-[#13101F] dark:text-white dark:shadow-[0_24px_70px_rgba(6,4,14,0.45)]"
          : "border-line bg-surface-raised text-ink shadow-[0_12px_40px_rgba(27,27,27,0.045)] hover:border-[#8B67CE]/38 hover:shadow-[0_20px_54px_rgba(139,103,206,0.12)]",
        className
      )}
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        />
      )}
      <div className={cn("relative z-10 h-full", contentClassName)}>{children}</div>
    </div>
  );
}

/**
 * Tactile spring-magnetic wrapper for hero CTAs and interactive controls.
 */
export function Magnetic({
  children,
  strength = 0.22,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduce ? undefined : { x: sx, y: sy }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth editorial scroll entrance with spring physics & reduced-motion safety.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
