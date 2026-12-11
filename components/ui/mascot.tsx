"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The GOGO mascot. Only the waving pose exists today; other poses fall back to
 * it, so new artwork from the client drops in by adding a file to POSES.
 */
const POSES = {
  wave: { src: "/mascot/mascot-cutout.png", width: 547, height: 645 },
} as const;
export type MascotPose = "wave" | "point" | "think" | "celebrate";
const DEFAULT_POSE = POSES.wave;

const sizes = {
  sm: "h-20",
  md: "h-28 sm:h-32",
  lg: "h-32 sm:h-36 lg:h-40",
  /** Hero: small beside the headline on phones, large in its own column on desktop. */
  hero: "h-20 sm:h-24 lg:h-56 xl:h-64",
};

/** Rendered width for next/image (the art is about 0.85 as wide as it is tall). */
const imageSizes = {
  sm: "72px",
  md: "120px",
  lg: "140px",
  hero: "(min-width: 1024px) 230px, 84px",
};

const SPARKLES = [
  { x: -46, y: -30, c: "#FBCA00" },
  { x: 40, y: -40, c: "#8C67CE" },
  { x: 54, y: 6, c: "#FC5A78" },
  { x: -54, y: 10, c: "#15AD41" },
  { x: -18, y: -58, c: "#FC5A78" },
  { x: 22, y: -62, c: "#FBCA00" },
];

interface MascotProps {
  pose?: MascotPose;
  size?: keyof typeof sizes;
  /** Lines for the speech bubble. Each tap shows the next one. */
  tips?: string[];
  /** Show the first tip before any tap. */
  showTipInitially?: boolean;
  /** Gentle up-and-down float (hero only; stops under reduced motion). */
  idle?: boolean;
  /** Tilt towards the pointer and react to taps. */
  interactive?: boolean;
  /** "responsive": to the left on phones and tablets, on top from lg. */
  bubbleSide?: "top" | "left" | "responsive";
  /** Hide the first (untapped) tip below lg, where it would cover the text beside the mascot. */
  initialTipDesktopOnly?: boolean;
  eager?: boolean;
  alt: string;
  tapLabel?: string;
  className?: string;
}

export function Mascot({
  pose = "wave",
  size = "md",
  tips = [],
  showTipInitially = false,
  idle = false,
  interactive = true,
  bubbleSide = "top",
  initialTipDesktopOnly = false,
  eager = false,
  alt,
  tapLabel,
  className,
}: MascotProps) {
  const art = (POSES as Record<string, (typeof POSES)["wave"]>)[pose] ?? DEFAULT_POSE;
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const body = useAnimationControls();
  const [tipIndex, setTipIndex] = useState(showTipInitially && tips.length ? 0 : -1);
  const [burst, setBurst] = useState(0);
  const [tapped, setTapped] = useState(false);

  // Look towards the pointer (fine pointers only)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const shiftX = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 120, damping: 14 });
  const rotateY = useSpring(tiltY, { stiffness: 120, damping: 14 });
  const x = useSpring(shiftX, { stiffness: 120, damping: 16 });

  useEffect(() => {
    if (!interactive || reduceMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      tiltY.set(Math.max(-1, Math.min(1, dx * 2)) * 14);
      tiltX.set(Math.max(-1, Math.min(1, dy * 2)) * -9);
      shiftX.set(Math.max(-1, Math.min(1, dx * 2)) * 6);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [interactive, reduceMotion, tiltX, tiltY, shiftX]);

  const onTap = () => {
    setTapped(true);
    if (tips.length) setTipIndex((i) => (i + 1) % tips.length);
    if (reduceMotion) return;
    setBurst((b) => b + 1);
    void body.start({
      y: [0, -22, 0, -6, 0],
      scaleY: [1, 1.05, 0.93, 1.02, 1],
      scaleX: [1, 0.97, 1.05, 0.99, 1],
      transition: { duration: 0.6, ease: "easeOut" },
    });
  };

  const onHover = () => {
    if (reduceMotion) return;
    void body.start({ rotate: [0, -6, 6, -3, 0], transition: { duration: 0.6, ease: "easeOut" } });
  };

  const tip = tipIndex >= 0 ? tips[tipIndex] : null;

  const figure = (
    <motion.span
      animate={body}
      style={{ transformOrigin: "50% 100%" }}
      className="relative block"
    >
      <motion.span
        style={interactive ? { rotateX, rotateY, x, transformPerspective: 600 } : undefined}
        className="relative block"
      >
        <Image
          src={art.src}
          width={art.width}
          height={art.height}
          alt={alt}
          loading={eager ? "eager" : undefined}
          sizes={imageSizes[size]}
          draggable={false}
          className={cn(sizes[size], "w-auto select-none object-contain drop-shadow-[0_14px_22px_rgba(140,103,206,0.30)]")}
        />
      </motion.span>
    </motion.span>
  );

  return (
    <div className={cn("relative inline-flex flex-col items-center", className)}>
      {/* Speech bubble */}
      <div
        aria-live="polite"
        className={cn(
          "pointer-events-none absolute z-10",
          bubbleSide === "top" && "bottom-full left-1/2 mb-1 -translate-x-1/2",
          bubbleSide === "left" && "right-full top-2 mr-2",
          bubbleSide === "responsive" &&
            "right-full top-2 mr-2 lg:bottom-full lg:left-1/2 lg:right-auto lg:top-auto lg:mb-1 lg:mr-0 lg:-translate-x-1/2",
          initialTipDesktopOnly && !tapped && "max-lg:hidden"
        )}
      >
        <AnimatePresence mode="wait">
          {tip && (
            <motion.p
              key={tip}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: "easeOut" } }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
              className="w-max max-w-[13rem] rounded-2xl border border-line bg-surface-raised px-3 py-2 text-center text-[13px] font-semibold leading-snug text-ink shadow-[0_10px_30px_rgba(24,24,27,0.12)]"
            >
              {tip}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        animate={idle && !reduceMotion ? { y: [0, -7, 0] } : undefined}
        transition={idle ? { duration: 3.6, repeat: Infinity, ease: "easeInOut" } : undefined}
        className="relative"
      >
        {/* Sparkle burst on tap */}
        <span className="pointer-events-none absolute left-1/2 top-1/3" aria-hidden="true">
          {burst > 0 &&
            SPARKLES.map((s, i) => (
              <motion.span
                key={`${burst}-${i}`}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                animate={{ x: s.x, y: s.y, opacity: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: s.c }}
              />
            ))}
        </span>

        {interactive ? (
          <button
            suppressHydrationWarning
            ref={ref}
            type="button"
            onClick={onTap}
            onPointerEnter={(e) => e.pointerType === "mouse" && onHover()}
            aria-label={tapLabel ?? alt}
            className="relative block cursor-pointer rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
          >
            {figure}
          </button>
        ) : (
          figure
        )}
      </motion.div>

      {/* Ground shadow */}
      <span
        className="pointer-events-none -mt-2 h-3 w-2/3 rounded-full bg-[#8C67CE]/25 blur-md"
        aria-hidden="true"
      />
    </div>
  );
}
