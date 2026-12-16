"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "@/components/layout/theme-context";

const emptySubscribe = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

interface AnchorEntry {
  el: HTMLElement | SVGElement;
  sectionEl: Element;
  kind: "hero" | "section";
}

interface DotPoint {
  x: number;
  y: number;
  r: number;
}

interface TrailSample {
  x: number;
  y: number;
  r: number;
}

interface ArrivalRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

interface FlightState {
  fromIdx: number;
  toIdx: number;
  /** Snapshot of starting viewport positions at launch (smoothly retargetable mid-air) */
  startDots: [DotPoint, DotPoint, DotPoint];
  startTime: number;
  duration: number; // seconds
  bowSide: 1 | -1;
}

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 4);
const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

function cubicBezier(p0: number, p1: number, p2: number, p3: number, t: number) {
  const mt = 1 - t;
  return (
    mt * mt * mt * p0 +
    3 * mt * mt * t * p1 +
    3 * mt * t * t * p2 +
    t * t * t * p3
  );
}

/**
 * Exact viewport centers & radius for the 3 overlapping brand dots
 * (0: Purple leftmost, 1: Coral middle, 2: Gold rightmost).
 */
function measureAnchorDots(el: Element): [DotPoint, DotPoint, DotPoint] {
  const rect = el.getBoundingClientRect();
  const r = Math.max(3.5, rect.height / 2);
  const cy = rect.top + rect.height / 2;
  const leftCx = rect.left + r;
  const rightCx = Math.max(leftCx + r, rect.right - r);
  const midCx = (leftCx + rightCx) / 2;
  return [
    { x: leftCx, y: cy, r },
    { x: midCx, y: cy, r },
    { x: rightCx, y: cy, r },
  ];
}

/**
 * Checks whether at least 10% of `sectionEl` is currently visible in the viewport.
 * For extra-tall sections, caps the threshold at 15% of viewport height so the
 * transition stays crisp and responsive.
 */
function isSectionAtThreshold(sectionEl: Element, vh: number): boolean {
  const rect = sectionEl.getBoundingClientRect();
  if (rect.height <= 0) return false;
  const visibleTop = Math.max(0, rect.top);
  const visibleBot = Math.min(vh, rect.bottom);
  const visibleH = Math.max(0, visibleBot - visibleTop);
  const requiredH = Math.min(rect.height * 0.01, vh * 0.015);
  return visibleH >= requiredH;
}

/**
 * Stable, threshold-triggered Tri-Dots Journey:
 * - The 3 colored dots stay 100% fixed inside the current section's native DOM.
 * - Small scrolls do NOT nudge or detach them.
 * - The moment 30% of the next section enters the viewport, the 3 dots launch
 *   on a silky, time-based curved Bézier flight (with per-dot stagger & soft
 *   luminous trails) and lock cleanly into the next section's eyebrow dots.
 */
export function ScrollTriDotsJourney() {
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, getClientMounted, getServerMounted);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let anchors: AnchorEntry[] = [];
    let activeIdx = 0; // Currently docked (or target) anchor index
    let flight: FlightState | null = null;
    let lastScrollY = window.scrollY;

    const currentDots: [DotPoint, DotPoint, DotPoint] = [
      { x: 0, y: 0, r: 5 },
      { x: 0, y: 0, r: 5 },
      { x: 0, y: 0, r: 5 },
    ];
    const trails: [TrailSample[], TrailSample[], TrailSample[]] = [[], [], []];
    const rings: ArrivalRing[] = [];

    const setAnchorOpacity = (el: HTMLElement | SVGElement, val: string) => {
      if (el.style.opacity !== val) {
        el.style.opacity = val;
      }
    };

    const syncAnchorVisibilities = () => {
      for (let i = 0; i < anchors.length; i++) {
        if (flight) {
          // During flight: hide both departing origin (if hero) and arriving target
          // Keep previously visited sections (< toIdx) visible, upcoming (> toIdx) hidden
          if (i === flight.toIdx) {
            setAnchorOpacity(anchors[i].el, "0");
          } else if (i === 0) {
            setAnchorOpacity(anchors[i].el, "0");
          } else if (i < flight.toIdx) {
            setAnchorOpacity(anchors[i].el, "1");
          } else {
            setAnchorOpacity(anchors[i].el, "0");
          }
        } else {
          // Fixed & docked at activeIdx:
          // - Hero (0): visible only when docked at 0
          // - Visited sections (1..activeIdx): cleanly visible & fixed in their native DOM!
          // - Upcoming sections (> activeIdx): hidden, waiting for the 30% arrival trigger
          if (i === 0) {
            setAnchorOpacity(anchors[i].el, activeIdx === 0 ? "1" : "0");
          } else if (i <= activeIdx) {
            setAnchorOpacity(anchors[i].el, "1");
          } else {
            setAnchorOpacity(anchors[i].el, "0");
          }
        }
      }
    };

    const collectAnchors = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement | SVGElement>("[data-tridot-anchor]")
      );
      const scrollY = window.scrollY;
      const list: Array<AnchorEntry & { docY: number }> = [];

      for (const el of nodes) {
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 && rect.height <= 0) continue;
        const kind = el.getAttribute("data-tridot-anchor") === "hero" ? "hero" : "section";
        const sectionEl = el.closest("section, footer") ?? el;
        list.push({
          el,
          sectionEl,
          kind,
          docY: rect.top + scrollY + rect.height / 2,
        });
      }

      list.sort((a, b) => a.docY - b.docY);
      anchors = list.map(({ el, sectionEl, kind }) => ({ el, sectionEl, kind }));
      activeIdx = clamp(activeIdx, 0, Math.max(0, anchors.length - 1));
      syncAnchorVisibilities();
    };

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      collectAnchors();
    };

    resize();

    let raf = 0;
    let lastTime = performance.now();

    const startLoop = () => {
      if (!raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(renderFrame);
      }
    };

    const launchFlight = (toIdx: number) => {
      if (anchors.length < 2 || toIdx === activeIdx) return;

      const startDots: [DotPoint, DotPoint, DotPoint] = flight
        ? [{ ...currentDots[0] }, { ...currentDots[1] }, { ...currentDots[2] }]
        : measureAnchorDots(anchors[activeIdx].el);

      const fromIdx = activeIdx;
      activeIdx = toIdx;

      for (let d = 0; d < 3; d++) {
        currentDots[d] = { ...startDots[d] };
        trails[d].length = 0;
      }

      flight = {
        fromIdx,
        toIdx,
        startDots,
        startTime: performance.now(),
        duration: 0.86, // silky ~860ms curved flight
        bowSide: toIdx % 2 === 1 ? 1 : -1,
      };

      syncAnchorVisibilities();
      startLoop();
    };

    /**
     * Strict 30% visibility check with directional hysteresis:
     * Never triggers on tiny scrolls — only fires once the next section
     * reaches >= 30% visibility in the viewport (or previous on scroll up).
     */
    const evaluateTargetSection = () => {
      if (anchors.length < 2) {
        collectAnchors();
        if (anchors.length < 2) return;
      }

      const scrollY = window.scrollY;
      const scrollingDown = scrollY >= lastScrollY;
      lastScrollY = scrollY;

      // Top of page always returns to Hero
      if (scrollY <= 24) {
        if (activeIdx !== 0) launchFlight(0);
        return;
      }

      // Bottom of page always lands cleanly in the final Footer anchor
      if (scrollY + vh >= document.documentElement.scrollHeight - 24) {
        const lastIdx = anchors.length - 1;
        if (activeIdx !== lastIdx) launchFlight(lastIdx);
        return;
      }

      if (scrollingDown) {
        // Check if any subsequent section has reached >= 10% viewport visibility
        let candidate = activeIdx;
        for (let i = activeIdx + 1; i < anchors.length; i++) {
          const rect = anchors[i].sectionEl.getBoundingClientRect();
          if (isSectionAtThreshold(anchors[i].sectionEl, vh) || rect.top < vh * 0.25) {
            candidate = i;
          }
        }
        if (candidate !== activeIdx) {
          launchFlight(candidate);
        }
      } else {
        // Scrolling UP: stay fixed in activeIdx until activeIdx drops below 10% visible
        // AND an earlier section has >= 10% visible
        const currentStillStrong = isSectionAtThreshold(anchors[activeIdx].sectionEl, vh);
        const currentRect = anchors[activeIdx].sectionEl.getBoundingClientRect();
        if (currentStillStrong && currentRect.top < vh * 0.72) {
          return;
        }

        let candidate = activeIdx;
        for (let i = activeIdx - 1; i >= 0; i--) {
          if (isSectionAtThreshold(anchors[i].sectionEl, vh)) {
            candidate = i;
            break;
          }
        }
        if (candidate !== activeIdx) {
          launchFlight(candidate);
        }
      }
    };

    const renderFrame = (now: number) => {
      raf = 0;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, vw, vh);

      const isDark = themeRef.current === "dark";
      const colors = [
        isDark ? "#8B67CE" : "#6A67CE", // 0: Purple (frontmost)
        "#FC636B", // 1: Coral (middle)
        "#FBBC05", // 2: Gold (backmost)
      ];

      if (flight) {
        const elapsed = (now - flight.startTime) / 1000;
        const rawP = clamp(elapsed / flight.duration, 0, 1);

        // Always read live viewport coordinates of the destination anchor
        // so the dots land with sub-pixel accuracy even if the user keeps scrolling
        const destDots = measureAnchorDots(anchors[flight.toIdx].el);
        const lateralBow = Math.min(vw * 0.22, 210);
        const side = flight.bowSide;

        for (let d = 0; d < 3; d++) {
          // Graceful staggered launch: Purple leads, Coral +6%, Gold +12%
          const stagger = d * 0.065;
          const u = clamp((rawP - stagger) / (1 - 0.13), 0, 1);
          const t = smootherstep(u);

          const p0 = flight.startDots[d];
          const p3 = destDots[d];

          const dx = p3.x - p0.x;
          const dy = p3.y - p0.y;

          // Sweeping non-linear S-curve control points + unique ribbon lane per dot
          const bow1 = lateralBow * side + (d - 1) * 28;
          const bow2 = -lateralBow * 0.4 * side - (d - 1) * 18;

          const c1x = p0.x + dx * 0.25 + bow1;
          const c1y = p0.y + dy * 0.22 + (dy >= 0 ? 50 : -50);
          const c2x = p0.x + dx * 0.75 + bow2;
          const c2y = p0.y + dy * 0.78 + (dy >= 0 ? -36 : 36);

          const bx = cubicBezier(p0.x, c1x, c2x, p3.x, t);
          const by = cubicBezier(p0.y, c1y, c2y, p3.y, t);

          // Delicate harmonic wing-spread mid-flight (strictly 0 at takeoff and landing)
          const arch = Math.sin(Math.PI * t);
          const waveX = Math.sin(t * Math.PI * 2 + d * 1.4) * 11 * arch;
          const waveY = Math.cos(t * Math.PI * 2 + d * 1.1) * 7 * arch;

          const r = lerp(p0.r, p3.r, easeOutQuint(u)) + 1.8 * arch;

          currentDots[d] = { x: bx + waveX, y: by + waveY, r };

          // Record luminous trail point while moving
          if (u > 0.01 && u < 0.99) {
            trails[d].push({ x: currentDots[d].x, y: currentDots[d].y, r });
            if (trails[d].length > 15) trails[d].shift();
          } else if (trails[d].length > 0) {
            trails[d].shift();
          }
        }

        // Draw back-to-front (Gold -> Coral -> Purple)
        for (let d = 2; d >= 0; d--) {
          const dot = currentDots[d];
          const color = colors[d];
          const trail = trails[d];

          if (trail.length > 2) {
            for (let j = 1; j < trail.length; j++) {
              const k = j / trail.length;
              const prev = trail[j - 1];
              const curr = trail[j];
              ctx.beginPath();
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(curr.x, curr.y);
              ctx.strokeStyle = color;
              ctx.lineWidth = curr.r * 1.4 * k;
              ctx.lineCap = "round";
              ctx.globalAlpha = k * k * (isDark ? 0.34 : 0.24);
              ctx.stroke();
            }
          }

          // Soft airborne glow
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r * 2.35, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.globalAlpha = isDark ? 0.22 : 0.14;
          ctx.fill();

          // Crisp brand dot
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.globalAlpha = 1;
          ctx.fill();
        }

        // Landing complete -> dock cleanly into native DOM and fire soft arrival bloom!
        if (rawP >= 1) {
          const landed = destDots[1];
          if (landed.y > -40 && landed.y < vh + 40) {
            rings.push({
              x: landed.x,
              y: landed.y,
              r: landed.r * 1.4,
              maxR: landed.r * 5.2,
              alpha: 0.45,
              color: "#8B67CE",
            });
            rings.push({
              x: landed.x,
              y: landed.y,
              r: landed.r * 1.1,
              maxR: landed.r * 3.8,
              alpha: 0.34,
              color: "#FC636B",
            });
          }

          flight = null;
          trails[0].length = 0;
          trails[1].length = 0;
          trails[2].length = 0;
          syncAnchorVisibilities();
        }
      }

      // Render expanding arrival bloom rings even after dots hand off to native DOM
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += (ring.maxR - ring.r) * Math.min(1, dt * 5.4) + dt * 10;
        ring.alpha *= Math.pow(0.05, dt);
        if (ring.alpha < 0.01 || ring.r >= ring.maxR) {
          rings.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1.4;
        ctx.globalAlpha = ring.alpha;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      if (flight !== null || rings.length > 0) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    // Throttle scroll checks through requestAnimationFrame (zero unthrottled scroll work)
    let scrollQueued = false;
    const onScroll = () => {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        evaluateTargetSection();
      });
    };

    const onResize = () => {
      resize();
      evaluateTargetSection();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Initial check after layout/fonts settle (handles reload mid-page cleanly)
    const settleTimer = window.setTimeout(() => {
      collectAnchors();
      // Sync immediately without flight if page loaded mid-scroll
      if (window.scrollY > 40 && anchors.length > 1) {
        for (let i = anchors.length - 1; i >= 0; i--) {
          if (isSectionAtThreshold(anchors[i].sectionEl, vh)) {
            activeIdx = i;
            break;
          }
        }
        syncAnchorVisibilities();
      }
    }, 300);

    const lateTimer = window.setTimeout(() => {
      collectAnchors();
    }, 1200);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(settleTimer);
      window.clearTimeout(lateTimer);
      if (raf) cancelAnimationFrame(raf);
      for (const a of anchors) {
        a.el.style.opacity = "";
      }
    };
  }, [reduce, mounted]);

  if (reduce || !mounted) return null;

  return createPortal(
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[42] h-full w-full"
    />,
    document.body
  );
}
