"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import NextImage from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Box,
  Briefcase,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Code2,
  GitBranch,
  LayoutGrid,
  Lock,
  Palette,
  Play,
  Receipt,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "@/components/ui/icons";
import type { WorkCaseId } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Interactive project covers for the "Our work" cards.
 *
 * Each cover is a coded miniature of the real product, drawn from its poster in
 * /Projects. Everything is sized in container units (cqw) against the cover
 * itself, so a cover keeps its exact composition at any card width, from a
 * 320px phone to a wide tablet column.
 *
 * Interaction, the same on every cover:
 *  - It plays on its own while on screen (paused off screen and for reduced motion).
 *  - Mouse: layers drift with the pointer; hovering a control (nav item, dot,
 *    step) jumps to that state.
 *  - Tap or click anywhere on the cover: next state.
 * Covers are decorative (aria-hidden): the card's text carries the content.
 */

/* Shared engine ----------------------------------------------------------- */

type Cycle = {
  index: number;
  select: (i: number) => void;
  next: () => void;
  reduce: boolean;
  /** On screen and motion allowed. */
  playing: boolean;
};

function useCoverCycle(
  length: number,
  ms: number
): [React.RefObject<HTMLDivElement | null>, Cycle] {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = !!useReducedMotion();
  const [index, setIndex] = useState(0);
  // Bumped on manual input so the auto-advance timer restarts from zero.
  const [nudge, setNudge] = useState(0);
  const playing = inView && !reduce;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [playing, length, ms, nudge]);

  const select = useCallback((i: number) => {
    setIndex(i);
    setNudge((n) => n + 1);
  }, []);
  const next = useCallback(() => {
    setIndex((i) => (i + 1) % length);
    setNudge((n) => n + 1);
  }, [length]);

  return [ref, { index, select, next, reduce, playing }];
}

/** Parallax layer: moves with the pointer by `depth` cqw at the cover's edge. */
const drift = (depth: number): React.CSSProperties => ({
  transform: `translate3d(calc(var(--px, 0) * ${depth}cqw), calc(var(--py, 0) * ${depth}cqw), 0)`,
});
const driftClass = "transition-transform duration-500 ease-out will-change-transform";

function CoverStage({
  stageRef,
  cycle,
  className,
  children,
}: {
  stageRef: React.RefObject<HTMLDivElement | null>;
  cycle: Cycle;
  className?: string;
  children: React.ReactNode;
}) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (cycle.reduce || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--px", (x * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (y * 2 - 1).toFixed(3));
    el.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
  };
  const onLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={cycle.next}
      className={cn("@container relative h-full w-full cursor-pointer select-none overflow-hidden", className)}
    >
      {children}
    </div>
  );
}

/** The hand-drawn curve in the bottom-right corner of every project poster. */
function PosterSwoosh({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("pointer-events-none absolute -bottom-[4cqw] -right-[3cqw] h-[30cqw] w-[22cqw]", driftClass)}
      style={drift(-0.8)}
      fill="none"
    >
      <path d="M92 100 C 70 70, 74 30, 96 8" stroke={color} strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

/** Small floating badge that overlaps the top edge of the app window. */
function FloatChip({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "absolute right-[4cqw] top-[3cqw] z-20 inline-flex items-center gap-[0.8cqw] rounded-full px-[1.8cqw] py-[0.9cqw] text-[1.8cqw] font-bold shadow-[0_1cqw_3cqw_rgba(0,0,0,0.22)]",
        driftClass,
        className
      )}
      style={drift(1.6)}
    >
      {children}
    </div>
  );
}

const windowClass =
  "absolute left-[6cqw] right-[6cqw] top-[7cqw] h-[62cqw] overflow-hidden rounded-[2.4cqw] shadow-[0_2cqw_5cqw_rgba(0,0,0,0.2)]";

const fade = (reduce: boolean) => ({
  initial: reduce ? false : { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
});

/* 1. GoGo Studio: studio operations SaaS (yellow poster) ------------------ */

const studioNav = [
  { label: "Overview", icon: LayoutGrid, view: 0 },
  { label: "Projects", icon: Briefcase, view: null },
  { label: "Calendar", icon: Calendar, view: 1 },
  { label: "Equipment", icon: Camera, view: 2 },
  { label: "Invoices", icon: Receipt, view: 3 },
  { label: "Clients", icon: Users, view: null },
] as const;
const studioTitles = ["Dashboard", "Calendar", "Equipment", "Invoices"];

function StudioCover() {
  const [stageRef, cycle] = useCoverCycle(4, 2600);
  const navId = useId();
  const view = cycle.index;

  return (
    <CoverStage stageRef={stageRef} cycle={cycle} className="bg-[#F3EC1A]">
      <PosterSwoosh color="#111111" />
      <FloatChip className="bg-[#111] text-white">
        <ShieldCheck className="h-[2.2cqw] w-[2.2cqw] text-[#F3EC1A]" />
        Multi-tenant · RBAC
      </FloatChip>

      <div className={cn(windowClass, "flex bg-white text-[#111]", driftClass)} style={drift(0.7)}>
        {/* Sidebar */}
        <div className="w-[21cqw] shrink-0 border-r border-[#EEEEEA] bg-[#FAFAF6] px-[1.4cqw] py-[2cqw]">
          <div className="flex items-center gap-[0.8cqw] px-[0.6cqw]">
            <span className="h-[2.4cqw] w-[2.4cqw] rounded-[0.6cqw] bg-[#111]" />
            <span className="text-[2.1cqw] font-extrabold tracking-tight">GoGo Studio</span>
          </div>
          <ul className="mt-[2.4cqw] space-y-[0.5cqw]">
            {studioNav.map((item) => {
              const Icon = item.icon;
              const active = item.view === view;
              return (
                <li
                  key={item.label}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse" && item.view !== null) cycle.select(item.view);
                  }}
                  className={cn(
                    "relative flex items-center gap-[0.9cqw] rounded-[0.9cqw] px-[1cqw] py-[0.8cqw] text-[1.7cqw] font-medium",
                    active ? "text-white" : "text-[#55554F]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`studio-nav-${navId}`}
                      className="absolute inset-0 rounded-[0.9cqw] bg-[#111]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Icon className="relative h-[2cqw] w-[2cqw]" />
                  <span className="relative">{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Main */}
        <div className="min-w-0 flex-1">
          <div className="flex h-[5cqw] items-center justify-end gap-[1.4cqw] border-b border-[#EEEEEA] px-[2cqw]">
            <Bell className="h-[2cqw] w-[2cqw] text-[#77776F]" />
            <span className="flex items-center gap-[0.7cqw] text-[1.5cqw] text-[#55554F]">
              <span className="h-[2.2cqw] w-[2.2cqw] rounded-full bg-[#F3EC1A] ring-1 ring-black/10" />
              Owner
            </span>
          </div>
          <div className="px-[2.4cqw] pt-[2cqw]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={view} {...fade(cycle.reduce)}>
                <p className="text-[3cqw] font-extrabold tracking-tight">{studioTitles[view]}</p>
                <p className="text-[1.5cqw] text-[#8A8A82]">Welcome back to your workspace.</p>
                <div className="mt-[1.8cqw]">
                  {view === 0 && <StudioOverview />}
                  {view === 1 && <StudioCalendar />}
                  {view === 2 && <StudioEquipment />}
                  {view === 3 && <StudioInvoices />}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </CoverStage>
  );
}

const studioCard = "rounded-[1.3cqw] border border-[#EDEDE8] bg-white p-[1.4cqw]";

function StudioOverview() {
  return (
    <div className="space-y-[1.4cqw]">
      <div className="grid grid-cols-3 gap-[1.2cqw]">
        {[
          ["Active projects", "12", "+2 this month"],
          ["Staff", "5", "2 on shoots"],
          ["Pending", "$1,250", "3 invoices"],
        ].map(([label, value, note]) => (
          <div key={label} className={studioCard}>
            <p className="text-[1.4cqw] text-[#77776F]">{label}</p>
            <p className="mt-[0.4cqw] text-[3cqw] font-extrabold leading-none tracking-tight">{value}</p>
            <p className="mt-[0.6cqw] text-[1.2cqw] text-[#9A9A92]">{note}</p>
          </div>
        ))}
      </div>
      <div className={cn(studioCard, "flex items-center justify-between")}>
        <div className="flex items-center gap-[1.2cqw]">
          <span className="flex h-[4cqw] w-[4cqw] items-center justify-center rounded-[1cqw] bg-[#F3EC1A]">
            <Camera className="h-[2.2cqw] w-[2.2cqw] text-[#111]" />
          </span>
          <div>
            <p className="text-[1.3cqw] text-[#77776F]">Next shoot · Sat 9:00</p>
            <p className="text-[1.9cqw] font-bold">Perera Wedding</p>
          </div>
        </div>
        <span className="rounded-full bg-[#E5F7EA] px-[1.2cqw] py-[0.4cqw] text-[1.3cqw] font-bold text-[#1F8A43]">
          CONFIRMED
        </span>
      </div>
    </div>
  );
}

function StudioCalendar() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const events: Record<number, { label: string; tone: string; top: number; h: number }[]> = {
    0: [{ label: "Portraits", tone: "bg-[#F3EC1A] text-[#111]", top: 0, h: 7 }],
    2: [{ label: "Perera Wedding", tone: "bg-[#111] text-white", top: 3, h: 12 }],
    3: [{ label: "Product shoot", tone: "bg-[#E9E9E3] text-[#111]", top: 1, h: 7 }],
    4: [{ label: "Gear return", tone: "bg-[#DDEBFF] text-[#1D4ED8]", top: 9, h: 5 }],
  };
  return (
    <div className="grid grid-cols-5 gap-[0.8cqw]">
      {days.map((d, i) => (
        <div key={d}>
          <p className="text-center text-[1.3cqw] font-semibold text-[#77776F]">{d}</p>
          <div className="relative mt-[0.6cqw] h-[17cqw] rounded-[1cqw] bg-[#F6F6F1]">
            {(events[i] ?? []).map((ev) => (
              <div
                key={ev.label}
                className={cn("absolute inset-x-[0.5cqw] rounded-[0.7cqw] p-[0.6cqw] text-[1.25cqw] font-bold leading-tight", ev.tone)}
                style={{ top: `${ev.top}cqw`, height: `${ev.h}cqw` }}
              >
                {ev.label}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function StudioEquipment() {
  const kit = [
    { name: "Sony A7 IV", type: "Camera", status: "Available", tone: "bg-[#E5F7EA] text-[#1F8A43]" },
    { name: "85mm f/1.4", type: "Lens", status: "In use", tone: "bg-[#DDEBFF] text-[#1D4ED8]" },
    { name: "Godox AD600", type: "Lighting", status: "Service", tone: "bg-[#FFF1D6] text-[#A15C00]" },
  ];
  return (
    <div className="grid grid-cols-3 gap-[1.2cqw]">
      {kit.map((k) => (
        <div key={k.name} className={cn(studioCard, "p-[1cqw]")}>
          <div className="relative flex h-[8cqw] items-center justify-center rounded-[0.9cqw] bg-[#F6F6F1]">
            <Camera className="h-[3cqw] w-[3cqw] text-[#B5B5AC]" />
            <span className={cn("absolute right-[0.6cqw] top-[0.6cqw] rounded-full px-[0.8cqw] py-[0.2cqw] text-[1.1cqw] font-bold", k.tone)}>
              {k.status}
            </span>
          </div>
          <p className="mt-[0.8cqw] text-[1.6cqw] font-bold">{k.name}</p>
          <p className="text-[1.2cqw] text-[#8A8A82]">{k.type}</p>
        </div>
      ))}
    </div>
  );
}

function StudioInvoices() {
  const rows = [
    { id: "INV-1042", who: "Perera Wedding", amount: "$850", status: "Paid", tone: "text-[#1F8A43] bg-[#E5F7EA]" },
    { id: "INV-1043", who: "Lanka Foods", amount: "$400", status: "Overdue", tone: "text-[#C8261E] bg-[#FDE7E6]" },
    { id: "INV-1044", who: "Studio portraits", amount: "$120", status: "Draft", tone: "text-[#55554F] bg-[#EFEFEA]" },
  ];
  return (
    <div className={cn(studioCard, "space-y-[1cqw]")}>
      {rows.map((r) => (
        <div key={r.id} className="flex items-center justify-between text-[1.5cqw]">
          <span className="font-mono text-[1.3cqw] text-[#9A9A92]">{r.id}</span>
          <span className="flex-1 px-[1.2cqw] font-semibold">{r.who}</span>
          <span className="w-[7cqw] text-right font-bold">{r.amount}</span>
          <span className={cn("ml-[1.2cqw] w-[8cqw] rounded-full py-[0.3cqw] text-center text-[1.2cqw] font-bold", r.tone)}>
            {r.status}
          </span>
        </div>
      ))}
      <div className="pt-[0.4cqw]">
        <div className="flex justify-between text-[1.3cqw] text-[#77776F]">
          <span>Collected this month</span>
          <span className="font-bold text-[#111]">68%</span>
        </div>
        <div className="mt-[0.5cqw] h-[0.9cqw] overflow-hidden rounded-full bg-[#EFEFEA]">
          <motion.div
            className="h-full rounded-full bg-[#111]"
            initial={{ width: "0%" }}
            animate={{ width: "68%" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </div>
  );
}

/* 2. Edu Stream: microservices course platform (blue poster) -------------- */

const eduCourses = [
  { title: "React Development Bootcamp", meta: "4.8 · 40h", icon: Code2, thumb: "from-[#0F172A] to-[#1E3A8A]" },
  { title: "UI/UX Design Complete Course", meta: "4.8 · 30h", icon: Palette, thumb: "from-[#F59E0B] to-[#EC4899]" },
  { title: "Agentic AI Master Class", meta: "4.9 · 32h", icon: Sparkles, thumb: "from-[#06B6D4] to-[#2563EB]" },
];

function EduCover() {
  const [stageRef, cycle] = useCoverCycle(eduCourses.length, 2400);

  return (
    <CoverStage stageRef={stageRef} cycle={cycle} className="bg-[#3DB5F2] [--spread:1] group-hover/case:[--spread:1.7]">
      <PosterSwoosh color="#111111" />
      <FloatChip className="bg-white text-[#1D4ED8]">
        <Users className="h-[2.2cqw] w-[2.2cqw]" />
        50K+ students
      </FloatChip>

      <div className={cn(windowClass, "bg-[#F5F8FD]", driftClass)} style={drift(0.7)}>
        <div className="flex h-[5.4cqw] items-center justify-between bg-white px-[3cqw]">
          <span className="flex items-center gap-[0.8cqw] text-[2cqw] font-bold text-[#2F80ED]">
            <span className="h-[2.6cqw] w-[2.6cqw] rounded-full border-[0.5cqw] border-[#2F80ED]" />
            EduStream
          </span>
          <span className="flex items-center gap-[2cqw] text-[1.45cqw] font-medium text-[#475569]">
            <span>Home</span>
            <span>Courses</span>
            <span>My courses</span>
            <span className="flex h-[2.4cqw] w-[2.4cqw] items-center justify-center rounded-full bg-[#CBD5E1] text-[1.2cqw] font-bold text-white">
              K
            </span>
          </span>
        </div>

        <div className="p-[2cqw]">
          <div className="relative h-[40cqw] overflow-hidden rounded-[3cqw] bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#1E3FD0] p-[3cqw] text-white">
            <div className="pointer-events-none absolute -right-[8cqw] -top-[10cqw] h-[30cqw] w-[30cqw] rounded-full bg-white/10" />
            <p className="relative max-w-[40cqw] text-[4.1cqw] font-extrabold leading-[1.05] tracking-tight">
              Experience the magic of <span className="text-[#D7F75B]">Learning!</span>
            </p>
            <p className="relative mt-[1.4cqw] max-w-[34cqw] text-[1.5cqw] leading-snug text-white/80">
              From beginner to expert, at your own pace.
            </p>
            <div className="relative mt-[2cqw] flex gap-[1cqw]">
              <span className="rounded-full bg-white px-[2cqw] py-[1cqw] text-[1.5cqw] font-bold text-[#1D4ED8]">
                Start your journey
              </span>
              <span className="rounded-full border border-white/50 px-[2cqw] py-[1cqw] text-[1.5cqw] font-bold">
                Learn more
              </span>
            </div>

            {/* Microservices, each running on its own */}
            <div className="absolute bottom-[2.4cqw] left-[3cqw] flex gap-[0.8cqw]">
              {["Auth", "Courses", "Payments"].map((svc, i) => (
                <span
                  key={svc}
                  className="flex items-center gap-[0.6cqw] rounded-full bg-white/12 px-[1.2cqw] py-[0.5cqw] font-mono text-[1.2cqw] text-white/90 ring-1 ring-white/20"
                >
                  <span
                    className="h-[0.9cqw] w-[0.9cqw] rounded-full bg-[#4ADE80] motion-safe:animate-pulse"
                    style={{ animationDelay: `${i * 0.4}s` }}
                  />
                  {svc} svc
                </span>
              ))}
            </div>

            {/* Course card deck: front card cycles; spreads on hover */}
            {/* Floating stat, as on the real hero */}
            <span className="absolute bottom-[7cqw] left-[36cqw] flex h-[9cqw] w-[9cqw] flex-col items-center justify-center rounded-full bg-white/12 ring-1 ring-white/25 backdrop-blur-sm">
              <span className="text-[1.9cqw] font-extrabold leading-none">1000+</span>
              <span className="mt-[0.3cqw] text-[1.1cqw] text-white/75">Courses</span>
            </span>

            <div className="absolute right-[11cqw] top-[4.5cqw] h-[28cqw] w-[23cqw]">
              {eduCourses.map((course, i) => {
                const slot = (i - cycle.index + eduCourses.length) % eduCourses.length;
                const Icon = course.icon;
                return (
                  <div
                    key={course.title}
                    className="absolute inset-0 origin-bottom-left rounded-[1.8cqw] bg-white p-[1cqw] text-[#0F172A] shadow-[0_1.5cqw_3cqw_rgba(15,23,42,0.28)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      zIndex: 3 - slot,
                      opacity: slot === 0 ? 1 : 0.92,
                      transform: `translate(calc(${slot} * 2.6cqw * var(--spread)), calc(${slot} * -0.6cqw * var(--spread))) rotate(calc(${slot} * 4deg * var(--spread))) scale(${1 - slot * 0.05})`,
                    }}
                  >
                    <div className={cn("relative flex h-[13cqw] items-center justify-center rounded-[1.2cqw] bg-gradient-to-br", course.thumb)}>
                      <Icon className="h-[4.5cqw] w-[4.5cqw] text-white/85" />
                      <span className="absolute flex h-[4.4cqw] w-[4.4cqw] items-center justify-center rounded-full bg-white/90 shadow-lg">
                        <Play className="ml-[0.3cqw] h-[2cqw] w-[2cqw] text-[#2563EB]" />
                      </span>
                    </div>
                    <p className="mt-[1cqw] text-[1.55cqw] font-bold leading-tight">{course.title}</p>
                    <p className="mt-[0.5cqw] flex items-center gap-[0.4cqw] text-[1.25cqw] text-[#64748B]">
                      <Star className="h-[1.4cqw] w-[1.4cqw] text-[#F59E0B]" />
                      {course.meta}
                    </p>
                    <div className="mt-[1cqw] h-[0.8cqw] overflow-hidden rounded-full bg-[#E2E8F0]">
                      <div
                        className="h-full rounded-full bg-[#2563EB] transition-[width] ease-linear"
                        style={{
                          width: slot === 0 && cycle.playing ? "100%" : slot === 0 ? "40%" : "0%",
                          transitionDuration: slot === 0 && cycle.playing ? "2400ms" : "0ms",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </CoverStage>
  );
}

/* 3. Code Shield: AI vulnerability detector and fixer (orange poster) ----- */

const shieldCode: { n: number; text: string; fix?: string }[] = [
  { n: 14, text: 'router.post("/courses", async (req) => {' },
  { n: 15, text: "  const { materials, tags } = req.body;" },
  { n: 16, text: "  const course = {" },
  { n: 17, text: "    materials: JSON.parse(materials),", fix: "    materials: parse(Materials, materials)," },
  { n: 18, text: "    tags: JSON.parse(tags),", fix: "    tags: parse(Tags, tags)," },
  { n: 19, text: "  };" },
  { n: 20, text: "  return Course.create(course);" },
  { n: 21, text: "});" },
];
const shieldSteps = ["Scan", "Detect", "Fix"];

function ShieldCover() {
  const [stageRef, cycle] = useCoverCycle(3, 2600);
  const phase = cycle.index;

  return (
    <CoverStage stageRef={stageRef} cycle={cycle} className="bg-[#FFF6EA]">
      <PosterSwoosh color="#F26B21" />
      <FloatChip className="bg-gradient-to-r from-[#F26B21] to-[#F59E58] text-white">
        <Shield className="h-[2.2cqw] w-[2.2cqw]" />
        OWASP Top 10
      </FloatChip>

      <div className={cn(windowClass, "bg-[#0A0E17] text-white ring-1 ring-white/5", driftClass)} style={drift(0.7)}>
        <div className="flex h-[5.2cqw] items-center justify-between border-b border-white/8 px-[2.4cqw]">
          <span className="flex items-center gap-[0.9cqw] text-[1.9cqw] font-bold">
            <span className="flex h-[2.8cqw] w-[2.8cqw] items-center justify-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#14B8A6]">
              <Shield className="h-[1.6cqw] w-[1.6cqw]" />
            </span>
            CodeShield
          </span>
          <span className="flex items-center gap-[0.6cqw] rounded-full bg-white/6 px-[1.2cqw] py-[0.5cqw] font-mono text-[1.25cqw] text-white/60 ring-1 ring-white/10">
            <GitBranch className="h-[1.4cqw] w-[1.4cqw]" />
            RAG · edu-stream/main
          </span>
        </div>

        <div className="flex gap-[1.6cqw] p-[2cqw]">
          {/* Editor */}
          <div className="relative min-w-0 flex-[1.45] overflow-hidden rounded-[1.4cqw] bg-[#0F1522] ring-1 ring-white/8">
            <div className="flex items-center gap-[0.6cqw] border-b border-white/8 px-[1.4cqw] py-[0.8cqw] font-mono text-[1.25cqw] text-white/55">
              <Code2 className="h-[1.4cqw] w-[1.4cqw] text-[#60A5FA]" />
              course.routes.ts
            </div>
            <div className="relative py-[1.2cqw] font-mono text-[1.5cqw] leading-[3.1cqw]">
              {shieldCode.map((line) => {
                const flagged = !!line.fix && phase === 1;
                const fixed = !!line.fix && phase === 2;
                return (
                  <div
                    key={line.n}
                    className={cn(
                      "flex whitespace-pre transition-colors duration-300",
                      flagged && "bg-[#EF4444]/18",
                      fixed && "bg-[#22C55E]/15"
                    )}
                  >
                    <span
                      className={cn(
                        "w-[4.4cqw] shrink-0 pr-[1cqw] text-right text-white/25",
                        flagged && "text-[#F87171]",
                        fixed && "text-[#4ADE80]"
                      )}
                    >
                      {flagged ? "!" : fixed ? "+" : line.n}
                    </span>
                    <span className={cn("text-[#CBD5E1]", flagged && "text-[#FCA5A5]", fixed && "text-[#BBF7D0]")}>
                      {fixed ? line.fix : line.text}
                    </span>
                  </div>
                );
              })}

              {/* Scan beam */}
              {phase === 0 && (
                <motion.div
                  className="pointer-events-none absolute inset-x-0 h-[4cqw] bg-gradient-to-b from-transparent via-[#F26B21]/35 to-transparent"
                  initial={{ top: "-10%" }}
                  animate={cycle.reduce ? { top: "40%" } : { top: ["-10%", "95%"] }}
                  transition={cycle.reduce ? { duration: 0 } : { duration: 1.25, ease: "linear", repeat: Infinity }}
                />
              )}
            </div>
          </div>

          {/* Findings panel */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="relative h-[32cqw] rounded-[1.4cqw] bg-[#111827] p-[1.6cqw] ring-1 ring-white/8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={phase} {...fade(cycle.reduce)}>
                  {phase === 0 && (
                    <>
                      <Search className="h-[3cqw] w-[3cqw] text-[#F59E58]" />
                      <p className="mt-[1cqw] text-[2cqw] font-bold leading-tight">Scanning repository</p>
                      <p className="mt-[0.6cqw] text-[1.35cqw] text-white/55">142 files · Python, JS, Java</p>
                      <div className="mt-[1.6cqw] h-[0.8cqw] overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#F26B21] to-[#FBBF24]"
                          initial={{ width: "8%" }}
                          animate={{ width: "92%" }}
                          transition={{ duration: cycle.reduce ? 0 : 2.3, ease: "easeInOut" }}
                        />
                      </div>
                      <p className="mt-[1cqw] font-mono text-[1.2cqw] text-white/45">Semgrep + repo context</p>
                    </>
                  )}
                  {phase === 1 && (
                    <>
                      <AlertTriangle className="h-[3cqw] w-[3cqw] text-[#F87171]" />
                      <p className="mt-[1cqw] text-[2cqw] font-bold leading-tight">Insecure JSON parsing</p>
                      <span className="mt-[0.8cqw] inline-block rounded-full bg-[#EF4444]/20 px-[1cqw] py-[0.3cqw] text-[1.2cqw] font-bold text-[#FCA5A5]">
                        High risk · lines 17–18
                      </span>
                      <p className="mt-[1cqw] text-[1.3cqw] leading-snug text-white/60">
                        Unvalidated input can crash the API or inject data.
                      </p>
                    </>
                  )}
                  {phase === 2 && (
                    <>
                      <CheckCircle2 className="h-[3cqw] w-[3cqw] text-[#4ADE80]" />
                      <p className="mt-[1cqw] text-[2cqw] font-bold leading-tight">Fix verified</p>
                      <p className="mt-[0.6cqw] text-[1.3cqw] leading-snug text-white/60">Schema-validated parsing.</p>
                      <div className="mt-[1.2cqw] space-y-[0.6cqw]">
                        {["ESLint", "Semgrep"].map((tool) => (
                          <p key={tool} className="flex items-center gap-[0.6cqw] font-mono text-[1.3cqw] text-[#BBF7D0]">
                            <Check className="h-[1.4cqw] w-[1.4cqw]" />
                            {tool} passed
                          </p>
                        ))}
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Step control */}
            <div className="mt-[1.2cqw] flex gap-[0.6cqw]">
              {shieldSteps.map((step, i) => (
                <span
                  key={step}
                  onPointerEnter={(e) => e.pointerType === "mouse" && cycle.select(i)}
                  className={cn(
                    "flex-1 rounded-full py-[0.6cqw] text-center text-[1.25cqw] font-bold transition-colors",
                    i === phase ? "bg-[#F26B21] text-white" : "bg-white/6 text-white/50"
                  )}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </CoverStage>
  );
}

/* 4. JK Photography: portfolio and marketplace (purple poster) ------------ */

const jkSlides = [
  { src: "/work/jk-photography/hall.webp", label: "Convocations", position: "30% 50%" },
  { src: "/work/jk-photography/awards-2024.webp", label: "Awards 2024", position: "50% 12%" },
  { src: "/work/jk-photography/diamond.webp", label: "Cultural events", position: "50% 45%" },
  { src: "/work/jk-photography/ceremony.webp", label: "Ceremonies", position: "50% 35%" },
  { src: "/work/jk-photography/birthday.webp", label: "Celebrations", position: "50% 40%" },
];

function JkCover() {
  const [stageRef, cycle] = useCoverCycle(jkSlides.length, 3200);

  return (
    <CoverStage stageRef={stageRef} cycle={cycle} className="bg-[#F3ECFF] [--mx:50%] [--my:50%]">
      <PosterSwoosh color="#9B4DFF" />
      <FloatChip className="bg-gradient-to-r from-[#9B4DFF] to-[#C084FC] text-white">
        <Camera className="h-[2.2cqw] w-[2.2cqw]" />
        Gallery · Shop · CMS
      </FloatChip>

      <div className={cn(windowClass, "bg-[#0A0A0A] text-white", driftClass)} style={drift(0.7)}>
        {/* Slides */}
        {jkSlides.map((slide, i) => {
          const active = i === cycle.index;
          return (
            <div
              key={slide.src}
              className="absolute inset-0"
              style={{
                opacity: active ? 1 : 0,
                transform: active && cycle.playing ? "scale(1.08)" : "scale(1)",
                transition: cycle.reduce ? "none" : "opacity 900ms ease, transform 6s ease-out",
              }}
            >
              <NextImage
                src={slide.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: slide.position }}
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/5" />
        <div className="absolute inset-x-0 top-0 h-[10cqw] bg-gradient-to-b from-black/60 to-transparent" />

        {/* Viewfinder: follows the mouse, everything outside the frame dims */}
        <div
          className="pointer-events-none absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover/case:opacity-100"
          style={{
            maskImage: "radial-gradient(circle 13cqw at var(--mx) var(--my), transparent 60%, black 100%)",
            WebkitMaskImage: "radial-gradient(circle 13cqw at var(--mx) var(--my), transparent 60%, black 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute h-[14cqw] w-[20cqw] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover/case:opacity-100"
          style={{ left: "var(--mx)", top: "var(--my)" }}
        >
          {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "left-0 bottom-0 border-b-2 border-l-2", "right-0 bottom-0 border-b-2 border-r-2"].map((corner) => (
            <span key={corner} className={cn("absolute h-[2.4cqw] w-[2.4cqw] border-white", corner)} />
          ))}
          <span className="absolute left-1/2 top-1/2 h-[1cqw] w-[1cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C084FC]" />
          <span className="absolute -bottom-[2.6cqw] left-0 whitespace-nowrap font-mono text-[1.2cqw] text-white/85">
            f/2.8 · 1/250s · ISO 400
          </span>
        </div>

        {/* Site nav */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-[3cqw] py-[1.8cqw]">
          <span className="flex items-center gap-[2.2cqw]">
            <span className="text-[2.6cqw] font-extrabold tracking-tight">JK</span>
            <span className="text-[1.45cqw] text-white/85">Gallery</span>
            <span className="text-[1.45cqw] text-white/55">Marketplace</span>
          </span>
          <span className="rounded-full border border-white/40 px-[1.4cqw] py-[0.5cqw] text-[1.35cqw]">Let&apos;s talk</span>
        </div>

        {/* Hero copy */}
        <div className="absolute bottom-[10cqw] left-[3cqw]">
          <p className="text-[1.25cqw] tracking-[0.3em] text-white/70">PROFESSIONAL PHOTOGRAPHER · SRI LANKA</p>
          <p className="mt-[1cqw] text-[6.4cqw] font-extrabold leading-[0.92] tracking-[-0.02em]">
            CAPTURING
            <br />
            <span className="bg-gradient-to-r from-white via-white/80 to-white/40 bg-clip-text text-transparent">MOMENTS</span>
          </p>
          <span className="mt-[2cqw] inline-flex items-center gap-[0.8cqw] rounded-full bg-white px-[1.8cqw] py-[0.9cqw] text-[1.45cqw] font-semibold text-[#111]">
            View my portfolio <ArrowRight className="h-[1.5cqw] w-[1.5cqw]" />
          </span>
        </div>

        {/* Collection label + slide control */}
        <div className="absolute bottom-[10cqw] right-[3cqw] text-right">
          <p className="text-[1.1cqw] tracking-[0.2em] text-white/55">CURRENT COLLECTION</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={cycle.index} {...fade(cycle.reduce)} className="text-[1.8cqw] font-semibold">
              {jkSlides[cycle.index].label}
            </motion.p>
          </AnimatePresence>
          <div className="mt-[1cqw] flex justify-end gap-[0.6cqw]">
            {jkSlides.map((slide, i) => (
              <span
                key={slide.src}
                onPointerEnter={(e) => e.pointerType === "mouse" && cycle.select(i)}
                className="flex h-[2cqw] items-center"
              >
                <span
                  className={cn(
                    "block h-[0.4cqw] rounded-full transition-all duration-300",
                    i === cycle.index ? "w-[4cqw] bg-[#C084FC]" : "w-[2cqw] bg-white/40"
                  )}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </CoverStage>
  );
}

/* 5. Aura Chain: anonymous civic reporting on-chain (violet poster) ------- */

const auraChecks = ["Safety classifier", "Spam classifier", "Civic relevance"];

function AuraCover() {
  // 0 submitted, 1–3 AI oracle checks, 4 accepted on-chain.
  const [stageRef, cycle] = useCoverCycle(5, 1300);
  const step = cycle.index;
  const confirmed = step === 4;

  return (
    <CoverStage stageRef={stageRef} cycle={cycle} className="bg-[#5B2DB0]">
      <div className="pointer-events-none absolute -left-[10cqw] -top-[16cqw] h-[50cqw] w-[50cqw] rounded-full bg-[#8B5CF6]/40 blur-[6cqw]" />
      <PosterSwoosh color="#FFFFFF" />

      {/* Phone */}
      <div
        className={cn(
          "absolute left-[6cqw] top-[6cqw] h-[64cqw] w-[30cqw] overflow-hidden rounded-[4cqw] border-[0.7cqw] border-[#1A1033] bg-[#F7F7FB] text-[#14112B] shadow-[0_2cqw_5cqw_rgba(0,0,0,0.35)]",
          driftClass
        )}
        style={drift(1.2)}
      >
        <div className="flex items-center justify-between px-[2cqw] pt-[2.2cqw]">
          <span className="flex items-center gap-[0.6cqw] text-[1.7cqw] font-extrabold tracking-tight">
            <Shield className="h-[1.9cqw] w-[1.9cqw] text-[#5B2DB0]" />
            AURACHAIN
          </span>
          <span className="relative">
            <Bell className="h-[2cqw] w-[2cqw] text-[#4B4763]" />
            <span className="absolute -right-[0.6cqw] -top-[0.6cqw] flex h-[1.6cqw] w-[1.6cqw] items-center justify-center rounded-full bg-[#2563EB] text-[1cqw] font-bold text-white">
              5
            </span>
          </span>
        </div>

        <div className="mx-[1.6cqw] mt-[1.8cqw] rounded-[2cqw] bg-gradient-to-br from-[#7C4DDB] to-[#4C1D95] p-[1.8cqw] text-white">
          <p className="text-[1cqw] font-bold tracking-[0.2em] text-white/70">CIVIC ACTION</p>
          <p className="mt-[0.6cqw] text-[2cqw] font-extrabold leading-[1.1]">See a problem? Report to the community</p>
          <span
            className={cn(
              "mt-[1.2cqw] inline-flex items-center gap-[0.6cqw] rounded-full bg-[#0F0B1E] px-[1.4cqw] py-[0.7cqw] text-[1.2cqw] font-bold transition-transform duration-200",
              step === 0 && "scale-95 ring-[0.4cqw] ring-white/40"
            )}
          >
            Report an issue <ArrowRight className="h-[1.3cqw] w-[1.3cqw]" />
          </span>
        </div>

        <div className="mx-[1.6cqw] mt-[1.6cqw] flex gap-[0.4cqw] rounded-full bg-white p-[0.4cqw] text-[1.15cqw] font-semibold shadow-sm">
          <span className="flex-1 rounded-full bg-[#EFEAFB] py-[0.4cqw] text-center">Reports</span>
          <span className="flex-1 py-[0.4cqw] text-center text-[#8C88A3]">Polls</span>
          <span className="flex-1 py-[0.4cqw] text-center text-[#8C88A3]">Emergency</span>
        </div>

        <div className="mx-[1.6cqw] mt-[1.4cqw] overflow-hidden rounded-[1.6cqw] bg-white shadow-sm">
          <div className="relative h-[11cqw]">
            <NextImage
              src="/work/aura-chain/pothole.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 120px, 30vw"
              className="object-cover"
            />
            <span
              className={cn(
                "absolute left-[1cqw] top-[1cqw] rounded-full px-[0.9cqw] py-[0.2cqw] text-[1cqw] font-bold",
                confirmed ? "bg-[#DCFCE7] text-[#15803D]" : "bg-[#DBEAFE] text-[#1D4ED8]"
              )}
            >
              {confirmed ? "ON-CHAIN" : step === 0 ? "SUBMITTING" : "AI REVIEW"}
            </span>
          </div>
          <p className="px-[1.2cqw] py-[1cqw] text-[1.3cqw] font-bold">Road damage · Ward 12</p>
        </div>
      </div>

      {/* Pipeline */}
      <div
        className={cn("absolute left-[42cqw] right-[6cqw] top-[7cqw] text-white", driftClass)}
        style={drift(0.6)}
      >
        <div className="flex items-center gap-[1.2cqw] rounded-[1.6cqw] bg-white/10 p-[1.4cqw] ring-1 ring-white/20 backdrop-blur-sm">
          <span className="flex h-[4.4cqw] w-[4.4cqw] shrink-0 items-center justify-center rounded-[1.1cqw] bg-white text-[#5B2DB0]">
            <Lock className="h-[2.4cqw] w-[2.4cqw]" />
          </span>
          <div className="min-w-0">
            <p className="text-[1.75cqw] font-bold">Report #2048 · Anonymous</p>
            <p className="font-mono text-[1.25cqw] text-white/65">ZK identity proof ✓ · Gasless</p>
          </div>
        </div>

        <p className="mt-[2cqw] flex items-center gap-[0.6cqw] text-[1.2cqw] font-bold tracking-[0.18em] text-white/60">
          <Sparkles className="h-[1.5cqw] w-[1.5cqw]" /> AI ORACLE
        </p>
        <div className="mt-[0.8cqw] space-y-[0.8cqw]">
          {auraChecks.map((label, i) => {
            const done = step > i;
            const running = step === i;
            return (
              <div
                key={label}
                onPointerEnter={(e) => e.pointerType === "mouse" && cycle.select(i + 1)}
                className={cn(
                  "flex items-center justify-between rounded-[1.2cqw] px-[1.4cqw] py-[1cqw] text-[1.55cqw] font-semibold ring-1 transition-colors duration-300",
                  done ? "bg-[#22C55E]/18 ring-[#4ADE80]/50" : "bg-white/6 ring-white/12"
                )}
              >
                {label}
                {done ? (
                  <Check className="h-[1.8cqw] w-[1.8cqw] text-[#4ADE80]" />
                ) : (
                  <span
                    className={cn(
                      "h-[1.6cqw] w-[1.6cqw] rounded-full border-[0.3cqw] border-white/25",
                      running && "border-t-white motion-safe:animate-spin"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div
          onPointerEnter={(e) => e.pointerType === "mouse" && cycle.select(4)}
          className={cn(
            "mt-[2cqw] flex items-center gap-[1.2cqw] rounded-[1.6cqw] p-[1.4cqw] ring-1 transition-all duration-500",
            confirmed
              ? "bg-white text-[#2E1065] shadow-[0_0_4cqw_rgba(196,181,253,0.55)] ring-white"
              : "bg-white/6 text-white/70 ring-white/15"
          )}
        >
          <span
            className={cn(
              "flex h-[4.4cqw] w-[4.4cqw] shrink-0 items-center justify-center rounded-[1.1cqw] transition-colors duration-500",
              confirmed ? "bg-[#5B2DB0] text-white" : "bg-white/10"
            )}
          >
            <Box className="h-[2.4cqw] w-[2.4cqw]" />
          </span>
          <div className="min-w-0">
            <p className="text-[1.75cqw] font-bold">{confirmed ? "Accepted · Block #18,204" : "Waiting for oracle…"}</p>
            <p className="truncate font-mono text-[1.25cqw] opacity-70">0x7f3a…c21e · IPFS pinned</p>
          </div>
        </div>
      </div>
    </CoverStage>
  );
}

/* Registry ---------------------------------------------------------------- */

export function WorkCover({ id }: { id: WorkCaseId }) {
  switch (id) {
    case "gogo-studio":
      return <StudioCover />;
    case "edu-stream":
      return <EduCover />;
    case "code-shield":
      return <ShieldCover />;
    case "jk-photography":
      return <JkCover />;
    case "aura-chain":
      return <AuraCover />;
  }
}
