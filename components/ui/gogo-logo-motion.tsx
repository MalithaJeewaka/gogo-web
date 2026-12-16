"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  motion,
  useAnimate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useTheme } from "@/components/layout/theme-context";
import { cn } from "@/lib/utils";

/**
 * Exact vector geometry measured from the official GOGO Digital Labs logo
 * in an 840 × 304 canonical coordinate space:
 *   - Purple Speech Bubble : #8B67CE stadium pill (0..425 × 0..235) + crisp right tail (tip 352,253)
 *   - Left "GO"            : centered inside the pill (#181818 on dark, #FFFFFF on light)
 *   - Right "GO"           : geometric circular sans (#FFFFFF on dark, #1B1B1B on light)
 *   - "Digital Labs"       : aligned cleanly under right "GO"
 *   - Tri-Dots             : overlapping #8B67CE / #FC636B / #FBBC05 circles
 */
const BUBBLE_PATH =
  "M 117.5 0 H 307.5 A 117.5 117.5 0 0 1 425 117.5 A 117.5 117.5 0 0 1 352 226.25 L 352 253 L 316 235 H 117.5 A 117.5 117.5 0 0 1 0 117.5 A 117.5 117.5 0 0 1 117.5 0 Z";

// Single-stroke geometric paths so SVG pathLength draw & comet traces glide seamlessly
const LEFT_G_PATH = "M 180.25 77 A 76.5 79 0 1 0 190.5 120 H 108";
const LEFT_O_PATH = "M 313 37.5 A 77.5 79 0 1 1 312.99 37.5 Z";
const RIGHT_G_PATH = "M 607.8 74.75 A 80 82.5 0 1 0 618.5 120 H 532";
const RIGHT_O_PATH = "M 746.5 33.5 A 81 82.5 0 1 1 746.49 33.5 Z";

const BRAND_COLORS = ["#8B67CE", "#6A67CE", "#FC636B", "#FBBC05"] as const;
const EASE_WEIGHTED: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface OrbitalParticle {
  angle: number;
  speed: number;
  rx: number;
  ry: number;
  tilt: number;
  size: number;
  color: string;
  alpha: number;
  phase: number;
  x: number;
  y: number;
}

interface BurstSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface ShockRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

export interface GogoLogoMotionProps {
  className?: string;
}

export function GogoLogoMotion({ className }: GogoLogoMotionProps) {
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");

  const [scope, animate] = useAnimate();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const burstQueueRef = useRef<Array<{ nx: number; ny: number; big?: boolean }>>([]);
  const isVisibleRef = useRef(true);
  const pulseBusyRef = useRef(false);

  // Beat counter strictly for additive echo/comet overlays (never unmounts base logo!)
  const [pulseBeat, setPulseBeat] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth spring-damped 3D spatial tilt & multi-plane parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.65 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.65 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [11, -11]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-13, 13]);

  // Multi-plane parallax depth offsets
  const backShiftX = useTransform(smoothX, [-0.5, 0.5], [20, -20]);
  const backShiftY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const midShiftX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const midShiftY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const frontShiftX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const frontShiftY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const isDark = theme === "dark";

  // Choreographed kinetic wave across every element of the logo without remounting paths
  const fireKineticWave = useCallback(() => {
    if (reduce || !scope.current || pulseBusyRef.current) return;
    pulseBusyRef.current = true;
    setPulseBeat((b) => b + 1);

    // 1. Speech bubble organic squash-and-stretch pop
    void animate(
      "[data-actor='bubble']",
      {
        scaleX: [1, 1.036, 0.985, 1.008, 1],
        scaleY: [1, 0.968, 1.024, 0.994, 1],
      },
      { duration: 0.78, ease: EASE_WEIGHTED }
    );

    // 2. Domino wave across G -> O -> G -> O
    void animate(
      "[data-actor='left-g']",
      { y: [0, -8, 1.5, 0], scale: [1, 1.035, 1] },
      { duration: 0.64, delay: 0.1, ease: EASE_WEIGHTED }
    );
    void animate(
      "[data-actor='left-o']",
      { y: [0, -8, 1.5, 0], scale: [1, 1.035, 1] },
      { duration: 0.64, delay: 0.2, ease: EASE_WEIGHTED }
    );
    void animate(
      "[data-actor='right-g']",
      { y: [0, -9, 1.5, 0], scale: [1, 1.04, 1] },
      { duration: 0.66, delay: 0.3, ease: EASE_WEIGHTED }
    );
    void animate(
      "[data-actor='right-o']",
      { y: [0, -9, 1.5, 0], scale: [1, 1.04, 1] },
      { duration: 0.66, delay: 0.4, ease: EASE_WEIGHTED }
    );

    // 3. Digital Labs subtle crisp lift
    void animate(
      "[data-actor='subtitle']",
      { y: [0, -4, 0] },
      { duration: 0.56, delay: 0.5, ease: EASE_WEIGHTED }
    );

    // 4. Iconic Tri-Dots elastic fan-out juggle & snap-back
    void animate(
      "[data-actor='dot-purple']",
      { x: [0, -11, 1, 0], y: [0, -15, 2, 0], scale: [1, 1.2, 0.94, 1] },
      { duration: 0.74, delay: 0.56, ease: EASE_WEIGHTED }
    );
    void animate(
      "[data-actor='dot-coral']",
      { x: [0, 0, 0], y: [0, -19, 2, 0], scale: [1, 1.22, 0.94, 1] },
      { duration: 0.74, delay: 0.66, ease: EASE_WEIGHTED }
    );
    void animate(
      "[data-actor='dot-gold']",
      { x: [0, 11, -1, 0], y: [0, -15, 2, 0], scale: [1, 1.2, 0.94, 1] },
      { duration: 0.74, delay: 0.76, ease: EASE_WEIGHTED }
    );

    window.setTimeout(() => {
      pulseBusyRef.current = false;
    }, 1100);
  }, [animate, reduce, scope]);

  // Periodic director's loop (first wave right after entrance, then every 4.6s)
  useEffect(() => {
    if (reduce) return;
    const first = window.setTimeout(() => {
      if (!isVisibleRef.current) return;
      burstQueueRef.current.push({ nx: 0.78, ny: 0.66, big: false });
      fireKineticWave();
    }, 2100);

    const interval = window.setInterval(() => {
      if (!isVisibleRef.current) return;
      burstQueueRef.current.push({ nx: 0.34, ny: 0.47, big: false });
      fireKineticWave();
    }, 4600);

    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, [reduce, fireKineticWave]);

  // Smooth autonomous figure-8 3D sway when the pointer isn't hovering
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (isVisibleRef.current && !pointerRef.current.active) {
        const t = (now - start) / 1000;
        rawX.set(Math.sin(t * 0.68) * 0.17);
        rawY.set(Math.cos(t * 0.54) * 0.14);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, rawX, rawY]);

  // Pause offscreen animations via IntersectionObserver
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 60fps HiDPI Interactive Orbital Constellation & Shockwave Canvas
  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const particles: OrbitalParticle[] = Array.from({ length: 42 }, (_, i) => {
      const ring = i % 3;
      const baseRx = ring === 0 ? 0.35 : ring === 1 ? 0.42 : 0.47;
      const baseRy = ring === 0 ? 0.27 : ring === 1 ? 0.34 : 0.39;
      return {
        angle: (i / 42) * Math.PI * 2 + ring * 0.75,
        speed: (ring === 1 ? -1 : 1) * (0.17 + (i % 7) * 0.036),
        rx: baseRx + ((i * 19) % 10) * 0.006,
        ry: baseRy + ((i * 13) % 10) * 0.006,
        tilt: ring === 0 ? -0.17 : ring === 1 ? 0.21 : -0.05,
        size: i % 5 === 0 ? 3.2 : i % 2 === 0 ? 2.1 : 1.5,
        color: BRAND_COLORS[i % BRAND_COLORS.length],
        alpha: 0.42 + (i % 5) * 0.11,
        phase: i * 0.9,
        x: 0,
        y: 0,
      };
    });

    const sparks: BurstSpark[] = [];
    const rings: ShockRing[] = [];

    const spawnBurst = (nx: number, ny: number, big: boolean) => {
      const cx = nx * width;
      const cy = ny * height;
      const count = big ? 30 : 14;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = (big ? 2.6 : 1.35) + Math.random() * (big ? 4.4 : 2.1);
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 0,
          maxLife: (big ? 0.9 : 0.65) + Math.random() * 0.35,
          size: (big ? 2.5 : 1.6) + Math.random() * 2.2,
          color: BRAND_COLORS[i % BRAND_COLORS.length],
        });
      }
      rings.push({
        x: cx,
        y: cy,
        r: 12,
        maxR: Math.min(width, height) * (big ? 0.48 : 0.3),
        alpha: big ? 0.58 : 0.34,
        color: big ? "#8B67CE" : BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)],
      });
    };

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (isVisibleRef.current) {
        ctx.clearRect(0, 0, width, height);

        while (burstQueueRef.current.length > 0) {
          const b = burstQueueRef.current.shift();
          if (b) spawnBurst(b.nx, b.ny, Boolean(b.big));
        }

        const cx = width * 0.5;
        const cy = height * 0.5;
        const px = pointerRef.current.x * width;
        const py = pointerRef.current.y * height;
        const ptrActive = pointerRef.current.active;
        const t = now / 1000;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.angle += p.speed * dt;
          const cosT = Math.cos(p.tilt);
          const sinT = Math.sin(p.tilt);
          const ox = Math.cos(p.angle) * p.rx * width;
          const oy = Math.sin(p.angle) * p.ry * height;

          let tx = cx + ox * cosT - oy * sinT;
          let ty = cy + ox * sinT + oy * cosT;

          if (ptrActive) {
            const dx = tx - px;
            const dy = ty - py;
            const d = Math.hypot(dx, dy);
            if (d < 135 && d > 1) {
              const force = ((135 - d) / 135) * 24;
              tx += (dx / d) * force;
              ty += (dy / d) * force;
            }
          }

          p.x = tx;
          p.y = ty;

          const twinkle = 0.65 + 0.35 * Math.sin(t * 2.7 + p.phase);
          const a = p.alpha * twinkle * (isDark ? 1 : 0.85);

          ctx.beginPath();
          ctx.arc(tx, ty, p.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = a * (isDark ? 0.22 : 0.14);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(tx, ty, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = a;
          ctx.fill();
        }

        if (ptrActive) {
          ctx.lineWidth = 0.9;
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const d = Math.hypot(p.x - px, p.y - py);
            if (d < 118) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(px, py);
              ctx.strokeStyle = p.color;
              ctx.globalAlpha = (1 - d / 118) * (isDark ? 0.34 : 0.22);
              ctx.stroke();
            }
          }
        }

        for (let i = rings.length - 1; i >= 0; i--) {
          const r = rings[i];
          r.r += (r.maxR - r.r) * Math.min(1, dt * 4.8) + dt * 24;
          r.alpha *= Math.pow(0.08, dt);
          if (r.alpha < 0.01 || r.r >= r.maxR) {
            rings.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
          ctx.strokeStyle = r.color;
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = r.alpha;
          ctx.stroke();
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += dt;
          if (s.life >= s.maxLife) {
            sparks.splice(i, 1);
            continue;
          }
          const k = 1 - s.life / s.maxLife;
          s.vx *= Math.pow(0.18, dt);
          s.vy *= Math.pow(0.18, dt);
          s.x += s.vx * (dt * 60);
          s.y += s.vy * (dt * 60);

          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 2.8, s.y - s.vy * 2.8);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * k;
          ctx.lineCap = "round";
          ctx.globalAlpha = k * 0.92;
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reduce, isDark]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduce || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
      pointerRef.current = { x: nx, y: ny, active: true };
      rawX.set(nx - 0.5);
      rawY.set(ny - 0.5);
    },
    [reduce, rawX, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.active = false;
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduce || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
      burstQueueRef.current.push({ nx, ny, big: true });
      pulseBusyRef.current = false;
      fireKineticWave();
    },
    [reduce, fireKineticWave]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (reduce) return;
        burstQueueRef.current.push({ nx: 0.5, ny: 0.5, big: true });
        pulseBusyRef.current = false;
        fireKineticWave();
      }
    },
    [reduce, fireKineticWave]
  );

  // Adaptive brand colors handled via CSS dark: classes for zero pre-hydration flash
  // (canvas particles read isDark reactively via theme context)

  return (
    <div
      ref={stageRef}
      role="button"
      tabIndex={0}
      aria-label="GOGO Digital Labs animated brand logo. Click or press Enter to trigger a kinetic pulse."
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        "group/logo-stage relative flex min-h-[290px] w-full cursor-pointer select-none items-center justify-center overflow-visible rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#8B67CE] sm:min-h-[380px] lg:min-h-[460px]",
        className
      )}
    >
      {/* Interactive 60fps Orbital Constellation & Shockwave Canvas */}
      {!reduce && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 z-[1] h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
        />
      )}

      {/* Living Brand Aura Orbs behind the Logo */}
      <motion.div
        aria-hidden="true"
        animate={
          reduce
            ? undefined
            : {
                scale: [1, 1.09, 1],
                opacity: isDark ? [0.44, 0.64, 0.44] : [0.22, 0.34, 0.22],
              }
        }
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[16%] top-1/2 z-0 h-52 w-52 -translate-y-1/2 rounded-full bg-[#8B67CE] blur-[95px] sm:h-72 sm:w-72"
      />
      <motion.div
        aria-hidden="true"
        animate={
          reduce
            ? undefined
            : {
                scale: [1.05, 0.95, 1.05],
                opacity: isDark ? [0.24, 0.4, 0.24] : [0.14, 0.22, 0.14],
              }
        }
        transition={{ duration: 6.0, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        className="pointer-events-none absolute right-[8%] top-[56%] z-0 h-44 w-44 -translate-y-1/2 rounded-full bg-[#FC636B] blur-[92px] sm:h-56 sm:w-56"
      />
      <motion.div
        aria-hidden="true"
        animate={
          reduce
            ? undefined
            : {
                scale: [0.95, 1.08, 0.95],
                opacity: isDark ? [0.18, 0.34, 0.18] : [0.14, 0.22, 0.14],
              }
        }
        transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 1.3 }}
        className="pointer-events-none absolute bottom-[12%] right-[14%] z-0 h-32 w-32 rounded-full bg-[#FBBC05] blur-[80px]"
      />

      {/* 3D Perspective Stage */}
      <div
        style={{ perspective: "1250px" }}
        className="relative z-10 flex w-full items-center justify-center px-2 py-8 sm:px-4"
      >
        <motion.div
          style={
            reduce
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -9, 0, 5, 0],
                }
          }
          transition={{
            duration: 7.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-full max-w-[620px] will-change-transform"
        >
          {/* BACK PARALLAX PLANE: Counter-Rotating Kinetic Orbits & Jewel Nodes */}
          <motion.div
            aria-hidden="true"
            style={
              reduce
                ? undefined
                : {
                    x: backShiftX,
                    y: backShiftY,
                    transform: "translateZ(-36px)",
                  }
            }
            className="pointer-events-none absolute -inset-x-4 -inset-y-12 sm:-inset-x-10 sm:-inset-y-20"
          >
            <svg viewBox="0 0 960 460" fill="none" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id={`orbit-g1-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B67CE" stopOpacity="0.68" />
                  <stop offset="50%" stopColor="#FC636B" stopOpacity="0.44" />
                  <stop offset="100%" stopColor="#FBBC05" stopOpacity="0.68" />
                </linearGradient>
                <linearGradient id={`orbit-g2-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#6A67CE" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#8B67CE" stopOpacity="0.08" />
                </linearGradient>
              </defs>

              {/* Outer tilted sweeping elliptical orbit */}
              <motion.g
                style={{ originX: "480px", originY: "230px", transformBox: "view-box" }}
                animate={reduce ? undefined : { rotate: [0, 360] }}
                transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
              >
                <ellipse
                  cx="480"
                  cy="230"
                  rx="438"
                  ry="168"
                  transform="rotate(-9 480 230)"
                  stroke={`url(#orbit-g1-${uid})`}
                  strokeWidth="1.3"
                  strokeDasharray="10 14"
                  className="opacity-40 transition-opacity duration-500 group-hover/logo-stage:opacity-75 dark:opacity-55 dark:group-hover/logo-stage:opacity-90"
                />
                <circle cx="914" cy="198" r="5" fill="#FC636B" opacity="0.92" />
                <circle cx="914" cy="198" r="12" fill="#FC636B" opacity="0.22" />
                <circle cx="46" cy="262" r="4.5" fill="#FBBC05" opacity="0.92" />
                <circle cx="46" cy="262" r="11" fill="#FBBC05" opacity="0.22" />
              </motion.g>

              {/* Counter-rotating inner orbital energy arc */}
              <motion.g
                style={{ originX: "480px", originY: "230px", transformBox: "view-box" }}
                animate={reduce ? undefined : { rotate: [360, 0] }}
                transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
              >
                <ellipse
                  cx="480"
                  cy="230"
                  rx="368"
                  ry="130"
                  transform="rotate(8 480 230)"
                  stroke={`url(#orbit-g2-${uid})`}
                  strokeWidth="1.25"
                  strokeDasharray="130 44 26 44"
                  className="opacity-35 transition-opacity duration-500 group-hover/logo-stage:opacity-65 dark:opacity-50 dark:group-hover/logo-stage:opacity-80"
                />
                <circle cx="480" cy="100" r="5" fill="#8B67CE" opacity="0.95" />
                <circle cx="480" cy="100" r="12" fill="#8B67CE" opacity="0.26" />
              </motion.g>

              {/* Delicate motion-reel corner registration marks */}
              <g
                strokeWidth="1.25"
                strokeLinecap="round"
                className="stroke-ink/15 dark:stroke-white/18"
              >
                <path d="M 56 64 H 74 M 56 64 V 82" />
                <path d="M 904 64 H 886 M 904 64 V 82" />
                <path d="M 56 396 H 74 M 56 396 V 378" />
                <path d="M 904 396 H 886 M 904 396 V 378" />
              </g>
            </svg>
          </motion.div>

          {/* HERO FOCAL LOGO SVG (Exact GOGO Digital Labs Geometry + Multi-Act Motion) */}
          <motion.div
            ref={scope}
            style={
              reduce
                ? undefined
                : {
                    x: midShiftX,
                    y: midShiftY,
                    transform: "translateZ(20px)",
                  }
            }
            whileTap={reduce ? undefined : { scale: 0.975 }}
            transition={{ duration: 0.25, ease: EASE_WEIGHTED }}
            className="relative z-10 w-full"
          >
            <svg
              viewBox="-24 -24 892 356"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full overflow-visible drop-shadow-[0_24px_56px_rgba(139,103,206,0.3)]"
            >
              <defs>
                {/* Speech-bubble silhouette clip for diagonal luminous sheen sweep */}
                <clipPath id={`bubble-clip-${uid}`}>
                  <path d={BUBBLE_PATH} />
                </clipPath>

                {/* Baseline rise clip for "Digital Labs" */}
                <clipPath id={`dl-clip-${uid}`}>
                  <rect x="448" y="232" width="320" height="78" />
                </clipPath>

                {/* Moving spotlight mask for luminous sweep across "Digital Labs" */}
                <clipPath id={`dl-shimmer-clip-${uid}`}>
                  <motion.rect
                    key={`dl-sweep-${pulseBeat}`}
                    y="232"
                    width="115"
                    height="78"
                    initial={{ x: 330 }}
                    animate={{ x: 800 }}
                    transition={{
                      duration: 1.05,
                      delay: pulseBeat === 0 ? 1.15 : 0.45,
                      ease: EASE_WEIGHTED,
                    }}
                  />
                </clipPath>

                {/* Diagonal glossy sheen gliding across the purple bubble */}
                <linearGradient id={`sheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.36" />
                  <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>

                {/* Subtle dimensional highlight across the purple pill */}
                <linearGradient id={`bubble-rim-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D4BEFF" stopOpacity="0.58" />
                  <stop offset="45%" stopColor="#8B67CE" stopOpacity="0" />
                  <stop offset="100%" stopColor="#583799" stopOpacity="0.32" />
                </linearGradient>

                {/* Brand Spectrum Comet Gradient racing around G-O-G-O contours */}
                <linearGradient id={`comet-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B67CE" />
                  <stop offset="50%" stopColor="#FC636B" />
                  <stop offset="100%" stopColor="#FBBC05" />
                </linearGradient>

                {/* Luminous neon glow filter for comet streaks & orbital rim */}
                <filter id={`soft-glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="5.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* =================================================================
                  ACT 1: SPEECH BUBBLE BROADCAST ECHO RIPPLES (fires on every beat)
                 ================================================================= */}
              {!reduce && (
                <g key={`echo-${pulseBeat}`}>
                  <motion.path
                    d={BUBBLE_PATH}
                    stroke="#8B67CE"
                    strokeWidth="2.6"
                    fill="none"
                    style={{ originX: "212px", originY: "118px", transformBox: "view-box" }}
                    initial={{ scale: 1, opacity: 0.68 }}
                    animate={{ scale: 1.16, opacity: 0 }}
                    transition={{ duration: 1.45, ease: EASE_WEIGHTED }}
                  />
                  <motion.path
                    d={BUBBLE_PATH}
                    stroke="#6A67CE"
                    strokeWidth="1.6"
                    fill="none"
                    style={{ originX: "212px", originY: "118px", transformBox: "view-box" }}
                    initial={{ scale: 1, opacity: 0.45 }}
                    animate={{ scale: 1.26, opacity: 0 }}
                    transition={{ duration: 1.85, delay: 0.16, ease: EASE_WEIGHTED }}
                  />
                </g>
              )}

              {/* =================================================================
                  ACT 2: PURPLE SPEECH BUBBLE + ELASTIC POP + SHEEN + LEFT "GO"
                 ================================================================= */}
              <motion.g
                style={{ originX: "212px", originY: "118px", transformBox: "view-box" }}
                initial={reduce ? false : { scale: 0.72, opacity: 0, rotate: -4 }}
                animate={
                  reduce
                    ? { scale: 1, opacity: 1, rotate: 0 }
                    : {
                        scale: isHovered ? 1.028 : 1,
                        opacity: 1,
                        rotate: 0,
                      }
                }
                transition={{
                  scale: { type: "spring", stiffness: 240, damping: 17, mass: 0.85 },
                  opacity: { duration: 0.45, ease: EASE_WEIGHTED },
                  rotate: { type: "spring", stiffness: 200, damping: 18 },
                }}
              >
                <g
                  data-actor="bubble"
                  style={{ transformOrigin: "212px 118px", transformBox: "view-box" }}
                >
                  {/* Solid Brand Purple Speech Bubble */}
                  <path d={BUBBLE_PATH} fill="#8B67CE" />

                  {/* Dimensional glass sheen rim */}
                  <path d={BUBBLE_PATH} fill={`url(#bubble-rim-${uid})`} opacity="0.52" />

                  {/* Continuous luminous orbiting spark along the speech-bubble outline */}
                  {!reduce && (
                    <motion.path
                      d={BUBBLE_PATH}
                      stroke="#E9DCFF"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      fill="none"
                      filter={`url(#soft-glow-${uid})`}
                      initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0.8 }}
                      animate={{ pathOffset: [0, 1] }}
                      transition={{ duration: 6.4, repeat: Infinity, ease: "linear" }}
                    />
                  )}

                  {/* Diagonal specular light sheen sweeping smoothly across the purple pill */}
                  {!reduce && (
                    <g clipPath={`url(#bubble-clip-${uid})`}>
                      <motion.rect
                        key={`sheen-sweep-${pulseBeat}`}
                        x="0"
                        y="-40"
                        width="280"
                        height="340"
                        fill={`url(#sheen-${uid})`}
                        initial={{ x: -280 }}
                        animate={{ x: 520 }}
                        transition={{
                          duration: 1.3,
                          delay: pulseBeat === 0 ? 0.6 : 0.04,
                          ease: EASE_WEIGHTED,
                        }}
                      />
                    </g>
                  )}

                  {/* LEFT "G" inside purple bubble */}
                  <g
                    data-actor="left-g"
                    style={{ transformOrigin: "114px 116px", transformBox: "view-box" }}
                  >
                    <motion.path
                      d={LEFT_G_PATH}
                      strokeWidth="21"
                      strokeLinecap="butt"
                      strokeLinejoin="miter"
                      strokeMiterlimit={4}
                      fill="none"
                      className="stroke-white dark:stroke-[#181818]"
                      initial={reduce ? false : { pathLength: 0, opacity: 0.15 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        pathLength: { duration: 0.85, delay: 0.22, ease: EASE_WEIGHTED },
                        opacity: { duration: 0.3, delay: 0.2 },
                      }}
                    />
                    {!reduce && (
                      <motion.path
                        key={`lg-comet-${pulseBeat}`}
                        d={LEFT_G_PATH}
                        stroke="#FFFFFF"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        filter={`url(#soft-glow-${uid})`}
                        initial={{ pathLength: 0.18, pathOffset: 0, opacity: 0 }}
                        animate={{
                          pathOffset: [0, 0.86],
                          opacity: [0, 0.72, 0.72, 0],
                        }}
                        transition={{
                          duration: 0.9,
                          delay: pulseBeat === 0 ? 0.3 : 0.1,
                          ease: EASE_WEIGHTED,
                        }}
                      />
                    )}
                  </g>

                  {/* LEFT "O" inside purple bubble */}
                  <g
                    data-actor="left-o"
                    style={{ transformOrigin: "313px 116px", transformBox: "view-box" }}
                  >
                    <motion.path
                      d={LEFT_O_PATH}
                      strokeWidth="21"
                      strokeLinecap="butt"
                      fill="none"
                      className="stroke-white dark:stroke-[#181818]"
                      initial={reduce ? false : { pathLength: 0, opacity: 0.15 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        pathLength: { duration: 0.8, delay: 0.35, ease: EASE_WEIGHTED },
                        opacity: { duration: 0.3, delay: 0.33 },
                      }}
                    />
                    {!reduce && (
                      <motion.path
                        key={`lo-comet-${pulseBeat}`}
                        d={LEFT_O_PATH}
                        stroke="#FFFFFF"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        fill="none"
                        filter={`url(#soft-glow-${uid})`}
                        initial={{ pathLength: 0.2, pathOffset: 0, opacity: 0 }}
                        animate={{
                          pathOffset: [0, 0.86],
                          opacity: [0, 0.72, 0.72, 0],
                        }}
                        transition={{
                          duration: 0.9,
                          delay: pulseBeat === 0 ? 0.44 : 0.2,
                          ease: EASE_WEIGHTED,
                        }}
                      />
                    )}
                  </g>
                </g>
              </motion.g>

              {/* =================================================================
                  ACT 3: RIGHT "G" & "O" — Solid Stroke Draw + Spectrum Comet Trace
                 ================================================================= */}
              {/* RIGHT "G" */}
              <g
                data-actor="right-g"
                style={{ transformOrigin: "538px 116px", transformBox: "view-box" }}
              >
                <motion.path
                  d={RIGHT_G_PATH}
                  strokeWidth="23"
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  strokeMiterlimit={4}
                  fill="none"
                  className="stroke-[#1B1B1B] dark:stroke-white"
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    pathLength: { duration: 0.9, delay: 0.44, ease: EASE_WEIGHTED },
                    opacity: { duration: 0.25, delay: 0.44 },
                  }}
                />
                {!reduce && (
                  <motion.path
                    key={`rg-comet-${pulseBeat}`}
                    d={RIGHT_G_PATH}
                    stroke={`url(#comet-grad-${uid})`}
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    filter={`url(#soft-glow-${uid})`}
                    initial={{ pathLength: 0.22, pathOffset: 0, opacity: 0 }}
                    animate={{
                      pathLength: [0.16, 0.28, 0.14],
                      pathOffset: [0, 0.86],
                      opacity: [0, 0.96, 0.96, 0],
                    }}
                    transition={{
                      duration: 1.0,
                      delay: pulseBeat === 0 ? 0.56 : 0.3,
                      ease: EASE_WEIGHTED,
                    }}
                  />
                )}
              </g>

              {/* RIGHT "O" */}
              <g
                data-actor="right-o"
                style={{ transformOrigin: "746px 116px", transformBox: "view-box" }}
              >
                <motion.path
                  d={RIGHT_O_PATH}
                  strokeWidth="23"
                  strokeLinecap="butt"
                  fill="none"
                  className="stroke-[#1B1B1B] dark:stroke-white"
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    pathLength: { duration: 0.88, delay: 0.58, ease: EASE_WEIGHTED },
                    opacity: { duration: 0.25, delay: 0.58 },
                  }}
                />
                {!reduce && (
                  <motion.path
                    key={`ro-comet-${pulseBeat}`}
                    d={RIGHT_O_PATH}
                    stroke={`url(#comet-grad-${uid})`}
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    fill="none"
                    filter={`url(#soft-glow-${uid})`}
                    initial={{ pathLength: 0.24, pathOffset: 0, opacity: 0 }}
                    animate={{
                      pathLength: [0.18, 0.32, 0.14],
                      pathOffset: [0, 0.86],
                      opacity: [0, 0.96, 0.96, 0],
                    }}
                    transition={{
                      duration: 1.0,
                      delay: pulseBeat === 0 ? 0.7 : 0.42,
                      ease: EASE_WEIGHTED,
                    }}
                  />
                )}
              </g>

              {/* =================================================================
                  ACT 4: "Digital Labs" BASELINE REVEAL + SPECTRUM LIGHT SWEEP
                 ================================================================= */}
              <g clipPath={`url(#dl-clip-${uid})`}>
                <g
                  data-actor="subtitle"
                  style={{ transformOrigin: "602px 270px", transformBox: "view-box" }}
                >
                  <motion.text
                    x="458"
                    y="286"
                    fontSize="50"
                    fontWeight="500"
                    letterSpacing="-0.01em"
                    className="fill-[#1B1B1B] dark:fill-white"
                    style={{ fontFamily: "var(--font-display), var(--font-sans), sans-serif" }}
                    initial={reduce ? false : { y: 48, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.65, delay: 0.72, ease: EASE_WEIGHTED }}
                  >
                    Digital Labs
                  </motion.text>

                  {/* Luminous Brand-Spectrum Sweep gliding across "Digital Labs" */}
                  {!reduce && (
                    <g clipPath={`url(#dl-shimmer-clip-${uid})`}>
                      <text
                        x="458"
                        y="286"
                        fill={`url(#comet-grad-${uid})`}
                        fontSize="50"
                        fontWeight="500"
                        letterSpacing="-0.01em"
                        style={{ fontFamily: "var(--font-display), var(--font-sans), sans-serif" }}
                      >
                        Digital Labs
                      </text>
                    </g>
                  )}
                </g>
              </g>

              {/* Kinetic energy spark racing along the baseline into the Tri-Dots */}
              {!reduce && (
                <motion.path
                  key={`baseline-spark-${pulseBeat}`}
                  d="M 458 302 H 768"
                  stroke={`url(#comet-grad-${uid})`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  filter={`url(#soft-glow-${uid})`}
                  initial={{ pathLength: 0.2, pathOffset: 0, opacity: 0 }}
                  animate={{
                    pathOffset: [0, 0.85],
                    opacity: [0, 0.9, 0.9, 0],
                  }}
                  transition={{
                    duration: 0.75,
                    delay: pulseBeat === 0 ? 0.82 : 0.42,
                    ease: EASE_WEIGHTED,
                  }}
                />
              )}

              {/* =================================================================
                  ACT 5: ICONIC TRI-DOTS (Purple over Coral over Solar Gold)
                  Elastic fan-out entrance + choreographed juggle & halo rings
                 ================================================================= */}
              <g>
                {!reduce && pulseBeat > 0 && (
                  <g key={`dot-halos-${pulseBeat}`}>
                    <motion.circle
                      cx="781"
                      cy="269"
                      r="14.5"
                      strokeWidth="2.2"
                      fill="none"
                      className="stroke-[#6A67CE] dark:stroke-[#8B67CE]"
                      style={{ originX: "781px", originY: "269px", transformBox: "view-box" }}
                      initial={{ scale: 1, opacity: 0.78 }}
                      animate={{ scale: 2.5, opacity: 0 }}
                      transition={{ duration: 0.85, delay: 0.58, ease: EASE_WEIGHTED }}
                    />
                    <motion.circle
                      cx="796.5"
                      cy="269"
                      r="14.5"
                      stroke="#FC636B"
                      strokeWidth="2.2"
                      fill="none"
                      style={{ originX: "796.5px", originY: "269px", transformBox: "view-box" }}
                      initial={{ scale: 1, opacity: 0.78 }}
                      animate={{ scale: 2.5, opacity: 0 }}
                      transition={{ duration: 0.85, delay: 0.68, ease: EASE_WEIGHTED }}
                    />
                    <motion.circle
                      cx="812"
                      cy="269"
                      r="14.5"
                      stroke="#FBBC05"
                      strokeWidth="2.2"
                      fill="none"
                      style={{ originX: "812px", originY: "269px", transformBox: "view-box" }}
                      initial={{ scale: 1, opacity: 0.78 }}
                      animate={{ scale: 2.5, opacity: 0 }}
                      transition={{ duration: 0.85, delay: 0.78, ease: EASE_WEIGHTED }}
                    />
                  </g>
                )}

                {/* Exact Tri-Dots anchor group for scroll-linked journey handoff */}
                <g data-tridot-anchor="hero">
                  {/* Static exact bounds of the 3 circles (766.5..826.5 × 254.5..283.5) so measurements are exact from t=0 */}
                  <rect x="766.5" y="254.5" width="60" height="29" fill="transparent" />
                  {/* Dot 3 (Rightmost / Back Layer): Solar Gold #FBBC05 */}
                  <motion.g
                    style={{ originX: "812px", originY: "269px", transformBox: "view-box" }}
                    initial={reduce ? false : { x: -31, scale: 0, opacity: 0 }}
                    animate={{ x: 0, scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 16, delay: 0.96 }}
                  >
                    <g
                      data-actor="dot-gold"
                      style={{ transformOrigin: "812px 269px", transformBox: "view-box" }}
                    >
                      <circle cx="812" cy="269" r="14.5" fill="#FBBC05" />
                    </g>
                  </motion.g>

                  {/* Dot 2 (Middle Layer): Electric Coral #FC636B */}
                  <motion.g
                    style={{ originX: "796.5px", originY: "269px", transformBox: "view-box" }}
                    initial={reduce ? false : { x: -15.5, scale: 0, opacity: 0 }}
                    animate={{ x: 0, scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 290, damping: 16, delay: 0.88 }}
                  >
                    <g
                      data-actor="dot-coral"
                      style={{ transformOrigin: "796.5px 269px", transformBox: "view-box" }}
                    >
                      <circle cx="796.5" cy="269" r="14.5" fill="#FC636B" />
                    </g>
                  </motion.g>

                  {/* Dot 1 (Leftmost / Front Layer): Brand Purple #8B67CE */}
                  <motion.g
                    style={{ originX: "781px", originY: "269px", transformBox: "view-box" }}
                    initial={reduce ? false : { x: 0, scale: 0, opacity: 0 }}
                    animate={{ x: 0, scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.8 }}
                  >
                    <g
                      data-actor="dot-purple"
                      style={{ transformOrigin: "781px 269px", transformBox: "view-box" }}
                    >
                      <circle
                        cx="781"
                        cy="269"
                        r="14.5"
                        className="fill-[#6A67CE] dark:fill-[#8B67CE]"
                      />
                    </g>
                  </motion.g>
                </g>
              </g>
            </svg>
          </motion.div>

          {/* Subtle breathing ground shadow synced to the levitation float */}
          <motion.div
            aria-hidden="true"
            animate={
              reduce
                ? undefined
                : {
                    scaleX: [1, 0.9, 1, 1.05, 1],
                    opacity: isDark ? [0.38, 0.24, 0.38, 0.44, 0.38] : [0.16, 0.1, 0.16, 0.2, 0.16],
                  }
            }
            transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none mx-auto mt-3 h-5 w-[68%] rounded-full bg-[#8B67CE]/50 blur-xl dark:bg-[#8B67CE]/45"
          />

          {/* FOREGROUND PARALLAX ACCENTS: Floating Brand Jewel Motes */}
          {!reduce && (
            <motion.div
              aria-hidden="true"
              style={{
                x: frontShiftX,
                y: frontShiftY,
                transform: "translateZ(46px)",
              }}
              className="pointer-events-none absolute inset-0 z-20"
            >
              <motion.span
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 90, 180],
                  scale: [1, 1.18, 1],
                }}
                transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-[4%] top-[6%] h-2.5 w-2.5 rounded-[3px] bg-[#8B67CE] shadow-[0_0_16px_rgba(139,103,206,0.9)]"
              />
              <motion.span
                animate={{
                  y: [0, 9, 0],
                  x: [0, -6, 0],
                  scale: [1, 1.22, 1],
                }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="absolute right-[8%] top-[10%] h-2 w-2 rounded-full bg-[#FC636B] shadow-[0_0_16px_rgba(252,99,107,0.9)]"
              />
              <motion.span
                animate={{
                  y: [0, -8, 0],
                  x: [0, 7, 0],
                  opacity: [0.65, 1, 0.65],
                }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                className="absolute bottom-[10%] left-[12%] h-2 w-2 rounded-full bg-[#FBBC05] shadow-[0_0_14px_rgba(251,188,5,0.9)]"
              />
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
