"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Check,
  CheckCircle2,
  CodeXml,
  FileText,
  Globe,
  LayoutDashboard,
  LoaderCircle,
  Megaphone,
  MessageCircle,
  Palette,
  Play,
  ShoppingCart,
  UserCheck,
  Workflow,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { POST_STYLE, SAMPLE_WEEK } from "@/components/ui/post-type";
import { Reveal, SpotlightCard } from "@/components/ui/brand-primitives";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import type { ServiceKey } from "@/lib/i18n";
import { serviceTone, tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";
const subSurface = "rounded-2xl border border-line bg-surface-sunken/65 p-4 dark:bg-white/[0.03]";

/* --- Compact spring pill tabs inside Bento modules --------------------------- */

function BentoTabs<K extends string>({
  layoutKey,
  label,
  items,
  value,
  onChange,
}: {
  layoutKey: string;
  label: string;
  items: { key: K; label: string; icon: React.ComponentType<{ className?: string }> }[];
  value: K;
  onChange: (k: K) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-line bg-surface-sunken/80 p-1"
    >
      {items.map(({ key, label: text, icon: Icon }) => {
        const on = value === key;
        return (
          <button
            suppressHydrationWarning
            key={key}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(key)}
            className={cn(
              "relative inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors",
              focusRing,
              on ? "text-white dark:text-[#1B1B1B]" : "text-ink-muted hover:text-ink"
            )}
          >
            {on && (
              <motion.span
                layoutId={layoutKey}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#1B1B1B] dark:bg-white"
              />
            )}
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {text}
          </button>
        );
      })}
    </div>
  );
}

function useSequence(count: number, stepMs: number) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const run = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (reduce) {
      setStep(count);
      return;
    }
    setStep(0);
    for (let i = 1; i <= count; i++) timers.current.push(setTimeout(() => setStep(i), i * stepMs));
  };
  return { step, run, done: step >= count };
}

/* --- 01. AI & Automation Playground (Wide Bento) ------------------------------ */

function AiPlayground() {
  const { t, formatAmount } = useLocaleCurrency();
  const a = t.whatWeFix.ai;
  const c = a.chat;
  const d = a.documents;
  const w = a.workflows;
  const reduce = useReducedMotion();

  const [tab, setTab] = useState<"support" | "documents" | "workflows">("support");
  const [activeQ, setActiveQ] = useState(0);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const docSeq = useSequence(d.fields.length + 1, 380);
  const flowSeq = useSequence(w.steps.length, 420);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const ask = (i: number) => {
    setActiveQ(i);
    if (timer.current) clearTimeout(timer.current);
    if (reduce) {
      setTyping(false);
      return;
    }
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), 550);
  };

  const sample = c.samples[activeQ];

  return (
    <div className="space-y-3.5">
      <BentoTabs
        layoutKey="bento-ai-tab"
        label={a.tabsAria}
        value={tab}
        onChange={setTab}
        items={[
          { key: "support", label: a.tabs.support, icon: MessageCircle },
          { key: "documents", label: a.tabs.documents, icon: FileText },
          { key: "workflows", label: a.tabs.workflows, icon: Workflow },
        ]}
      />

      <div className="min-h-[210px]">
        <AnimatePresence mode="wait" initial={false}>
          {tab === "support" && (
            <motion.div
              key="ai-support"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="space-y-3"
            >
              <div className="flex flex-wrap gap-1.5">
                {c.samples.map((s, i) => (
                  <button
                    suppressHydrationWarning
                    key={s.q}
                    type="button"
                    lang={s.lang}
                    aria-pressed={activeQ === i}
                    onClick={() => ask(i)}
                    className={cn(
                      "min-h-9 cursor-pointer rounded-full px-3 py-1.5 text-left text-xs font-semibold transition-all",
                      focusRing,
                      activeQ === i
                        ? "bg-[#8B67CE] text-white shadow-[0_6px_18px_rgba(139,103,206,0.35)]"
                        : "border border-line bg-surface-raised text-ink-muted hover:text-ink"
                    )}
                  >
                    {s.q}
                  </button>
                ))}
              </div>

              <div aria-live="polite" className="space-y-2.5 rounded-2xl bg-[#13101F] p-4 text-white">
                <div className="flex justify-end">
                  <p lang={sample.lang} className="max-w-[85%] rounded-2xl rounded-tr-sm bg-white/12 px-3.5 py-2 text-[13.5px]">
                    {sample.q}
                  </p>
                </div>
                {typing ? (
                  <p className="w-fit rounded-2xl rounded-tl-sm bg-[#8B67CE]/25 px-3.5 py-2 font-mono text-xs text-[#CBB6F8]">
                    {c.typing}
                  </p>
                ) : (
                  <motion.div
                    key={activeQ}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2"
                  >
                    <p
                      lang={sample.lang}
                      className="max-w-[88%] rounded-2xl rounded-tl-sm bg-gradient-to-r from-[#8B67CE] to-[#6A67CE] px-3.5 py-2 text-[13.5px] font-medium text-white"
                    >
                      {sample.a}
                    </p>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/65">
                      <UserCheck className="h-3.5 w-3.5 text-[#FBBC05]" />
                      {c.checkedByPerson}
                    </span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {tab === "documents" && (
            <motion.div
              key="ai-docs"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="space-y-3"
            >
              <div className={cn(subSurface, "flex items-center justify-between gap-3")}>
                <span className="inline-flex items-center gap-2.5 font-mono text-sm font-bold text-ink">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC636B]/15 text-[#FC636B]">
                    <FileText className="h-4 w-4" />
                  </span>
                  {d.file}
                </span>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={docSeq.run}
                  className={cn(
                    "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#8B67CE] px-4 text-xs font-bold text-white shadow-[0_6px_18px_rgba(139,103,206,0.35)]",
                    focusRing
                  )}
                >
                  <Play className="h-3.5 w-3.5" />
                  {d.run}
                </button>
              </div>

              {docSeq.step === 0 && (
                <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin text-[#8B67CE]" />
                  {d.reading}
                </p>
              )}

              <dl className="grid gap-2 sm:grid-cols-3">
                {d.fields.map((field, i) => (
                  <div
                    key={field.k}
                    className={cn(
                      "rounded-2xl border p-3 transition-all duration-300",
                      docSeq.step > i
                        ? "border-[#8B67CE]/35 bg-[#8B67CE]/[0.07]"
                        : "border-dashed border-line opacity-45"
                    )}
                  >
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">{field.k}</dt>
                    <dd className="mt-0.5 text-sm font-bold tabular-nums text-ink">
                      {docSeq.step > i ? field.v.replace("{amount}", formatAmount(245000)) : "—"}
                    </dd>
                  </div>
                ))}
              </dl>

              {docSeq.done && (
                <p className="inline-flex items-center gap-1.5 rounded-full bg-[#8B67CE]/14 px-3 py-1 text-xs font-bold text-brand-purple-text">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {d.status}
                </p>
              )}
            </motion.div>
          )}

          {tab === "workflows" && (
            <motion.div
              key="ai-workflows"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="space-y-3"
            >
              <div className={cn(subSurface, "flex items-center justify-between gap-3")}>
                <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
                  <ShoppingCart className="h-4 w-4 text-[#FBBC05]" />
                  {w.trigger}
                </span>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={flowSeq.run}
                  className={cn(
                    "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#8B67CE] px-4 text-xs font-bold text-white",
                    focusRing
                  )}
                >
                  <Play className="h-3.5 w-3.5" />
                  {w.run}
                </button>
              </div>
              <ol className="grid gap-2 sm:grid-cols-2">
                {w.steps.map((s, i) => {
                  const on = flowSeq.step > i || flowSeq.done;
                  return (
                    <li
                      key={s}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all",
                        on
                          ? "border-[#8B67CE]/35 bg-[#8B67CE]/10 text-ink"
                          : "border-line bg-surface-raised/50 text-ink-muted"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px]",
                          on ? "bg-[#8B67CE] text-white" : "border border-line"
                        )}
                      >
                        {on ? <Check className="h-3 w-3" /> : i + 1}
                      </span>
                      {s}
                    </li>
                  );
                })}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --- 02. Software & Web Playground ------------------------------------------- */

const BARS = [44, 62, 52, 78, 68, 94, 82];
const ORDERS = [11, 14, 12, 19, 16, 24, 21];

function SoftwarePlayground() {
  const { t, formatAmount } = useLocaleCurrency();
  const s = t.whatWeFix.software;
  const [tab, setTab] = useState<"dashboard" | "store" | "website">("dashboard");
  const [selectedDay, setSelectedDay] = useState(5);
  const [added, setAdded] = useState(false);

  return (
    <div className="space-y-3.5">
      <BentoTabs
        layoutKey="bento-sw-tab"
        label={s.tabsAria}
        value={tab}
        onChange={setTab}
        items={[
          { key: "dashboard", label: s.tabs.dashboard, icon: LayoutDashboard },
          { key: "store", label: s.tabs.store, icon: ShoppingCart },
          { key: "website", label: s.tabs.website, icon: Globe },
        ]}
      />

      <div className="min-h-[210px]">
        <AnimatePresence mode="wait" initial={false}>
          {tab === "dashboard" && (
            <motion.div
              key="sw-dash"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className={cn(subSurface, "space-y-4")}
            >
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">{s.dashboard.sales}</p>
                  <p className="font-display text-2xl font-extrabold tabular-nums text-ink">
                    {formatAmount(Math.round(180000 * (BARS[selectedDay] / 50)))}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">{s.dashboard.orders}</p>
                  <p className="font-display text-2xl font-extrabold tabular-nums text-[#6A67CE]">
                    {ORDERS[selectedDay]}
                  </p>
                </div>
              </div>

              <div className="flex h-24 items-end gap-2">
                {BARS.map((h, i) => {
                  const active = selectedDay === i;
                  return (
                    <button
                      suppressHydrationWarning
                      key={i}
                      type="button"
                      onClick={() => setSelectedDay(i)}
                      aria-label={`${s.dashboard.days[i]}: ${ORDERS[i]} ${s.dashboard.orders}`}
                      className="group/bar flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1 focus-visible:outline-none"
                    >
                      <motion.span
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.4, delay: i * 0.03 }}
                        className={cn(
                          "w-full rounded-t-lg transition-all",
                          active
                            ? "bg-gradient-to-t from-[#6A67CE] to-[#8B67CE] shadow-[0_6px_16px_rgba(106,103,206,0.4)]"
                            : "bg-[#6A67CE]/22 group-hover/bar:bg-[#6A67CE]/45"
                        )}
                      />
                      <span className={cn("font-mono text-[11px]", active ? "font-bold text-ink" : "text-ink-muted")}>
                        {s.dashboard.days[i]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {tab === "store" && (
            <motion.div
              key="sw-store"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="grid gap-3 sm:grid-cols-[0.9fr_1.1fr]"
            >
              <div
                className="flex min-h-[168px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#6A67CE]/20 via-[#8B67CE]/15 to-[#FBBC05]/20"
                aria-hidden="true"
              >
                <ShoppingCart className="h-10 w-10 text-[#6A67CE]" />
              </div>
              <div className={cn(subSurface, "flex flex-col justify-between gap-3")}>
                <div>
                  <span className="inline-block rounded-full bg-[#6A67CE]/14 px-2.5 py-0.5 font-mono text-[11px] font-bold text-brand-indigo-text">
                    {s.store.inStock}
                  </span>
                  <p className="mt-2 text-base font-bold text-ink">{s.store.product}</p>
                  <p className="font-display mt-0.5 text-xl font-extrabold tabular-nums text-ink">{formatAmount(18900)}</p>
                </div>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => setAdded((v) => !v)}
                  aria-pressed={added}
                  className={cn(
                    "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-xs font-bold transition-all",
                    focusRing,
                    added
                      ? "bg-[#FBBC05] text-[#1B1B1B]"
                      : "bg-[#6A67CE] text-white shadow-[0_8px_20px_rgba(106,103,206,0.35)]"
                  )}
                >
                  {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                  {added ? s.store.added : s.store.addToCart}
                </button>
              </div>
            </motion.div>
          )}

          {tab === "website" && (
            <motion.div
              key="sw-web"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden rounded-2xl border border-line bg-surface-raised"
            >
              <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#6A67CE]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FC636B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC05]" />
                <span className="ml-2 h-4 flex-1 rounded-full bg-surface-sunken" />
              </div>
              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-extrabold text-ink">{s.website.name}</span>
                  <span className="rounded-full bg-[#8B67CE]/14 px-2.5 py-0.5 font-mono text-[11px] font-bold text-brand-purple-text">
                    99 Lighthouse · {s.website.badge}
                  </span>
                </div>
                <p className="font-display text-lg font-extrabold leading-snug text-ink">{s.website.headline}</p>
                <span className="inline-flex min-h-8 items-center rounded-full bg-[#1B1B1B] px-4 text-xs font-bold text-white dark:bg-white dark:text-[#1B1B1B]">
                  {s.website.cta}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --- 03. Growth & Social Sequencer ------------------------------------------- */

function MarketingPlayground() {
  const { t } = useLocaleCurrency();
  const m = t.whatWeFix.marketing;
  const [day, setDay] = useState(SAMPLE_WEEK[0].day);
  const picked = SAMPLE_WEEK.find((p) => p.day === day) ?? SAMPLE_WEEK[0];
  const PickedIcon = POST_STYLE[picked.type].icon;

  return (
    <div className="space-y-3.5">
      <div className={subSurface}>
        <div className="grid grid-cols-7 gap-1.5">
          {m.days.map((d, i) => {
            const post = SAMPLE_WEEK.find((p) => p.day === i);
            const style = post ? POST_STYLE[post.type] : null;
            return (
              <div key={d} className="space-y-1.5 text-center">
                <p className="font-mono text-[11px] font-semibold text-ink-muted">{d}</p>
                {style && post ? (
                  <button
                    suppressHydrationWarning
                    type="button"
                    aria-pressed={day === i}
                    aria-label={`${d}: ${m.postTypes[post.type]}`}
                    onClick={() => setDay(i)}
                    className={cn(
                      "flex h-11 w-full cursor-pointer items-center justify-center rounded-xl transition-all",
                      focusRing,
                      style.cls,
                      day === i
                        ? "scale-105 ring-2 ring-ink ring-offset-2 ring-offset-surface-raised"
                        : "opacity-80 hover:-translate-y-0.5 hover:opacity-100"
                    )}
                  >
                    <style.icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="block h-11 rounded-xl bg-surface-raised/70 ring-1 ring-line" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <motion.div
        key={day}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface-raised p-3.5"
      >
        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", POST_STYLE[picked.type].cls)}>
          <PickedIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-brand-pink-text">
            {m.days[picked.day]} · {m.postTypes[picked.type]}
          </span>
          <span className="block truncate text-sm font-bold text-ink">{m.postTitles[picked.type]}</span>
        </div>
      </motion.div>
    </div>
  );
}

/* --- 04. Brand Identity Live Studio (Wide Bento) ----------------------------- */

const BRAND_THEMES = [
  { a: "#8B67CE", b: "#FBBC05", ink: "#FFFFFF", font: "font-display tracking-tight" },
  { a: "#FC636B", b: "#6A67CE", ink: "#1B1B1B", font: "font-display italic" },
  { a: "#1B1B1B", b: "#8B67CE", ink: "#FFFFFF", font: "font-mono tracking-widest uppercase" },
];

function BrandPlayground() {
  const { t } = useLocaleCurrency();
  const b = t.whatWeFix.brand;
  const [style, setStyle] = useState(0);
  const p = BRAND_THEMES[style];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        {b.styles.map((name, i) => (
          <button
            suppressHydrationWarning
            key={name}
            type="button"
            aria-pressed={style === i}
            onClick={() => setStyle(i)}
            className={cn(
              "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full px-3.5 text-xs font-bold transition-all",
              focusRing,
              style === i
                ? "bg-[#1B1B1B] text-white dark:bg-white dark:text-[#1B1B1B]"
                : "border border-line bg-surface-raised text-ink-muted hover:text-ink"
            )}
          >
            <span
              className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
              style={{ background: `linear-gradient(135deg, ${BRAND_THEMES[i].a} 50%, ${BRAND_THEMES[i].b} 50%)` }}
              aria-hidden="true"
            />
            {name}
          </button>
        ))}
      </div>

      <ul className={cn("grid grid-cols-3 gap-3", subSurface)} aria-hidden="true">
        {b.items.map((item, i) => (
          <li key={item} className="text-center">
            <motion.div
              key={`${style}-${i}`}
              initial={{ opacity: 0.5, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className={cn(
                "flex items-center justify-center p-3 text-sm font-extrabold shadow-sm",
                p.font,
                i === 0
                  ? "h-20 rounded-xl"
                  : i === 1
                    ? "mx-auto aspect-square h-20 rounded-2xl"
                    : "h-20 rounded-t-3xl rounded-b-xl"
              )}
              style={{
                backgroundColor: i === 1 ? p.b : p.a,
                color: i === 1 ? (p.b === "#FBBC05" ? "#1B1B1B" : "#FFFFFF") : p.ink,
              }}
            >
              {b.name}
            </motion.div>
            <p className="mt-2 font-mono text-[11px] font-semibold text-ink-muted">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --- Asymmetric Architectural Bento Grid ------------------------------------- */

const BENTO_LAYOUT: {
  key: ServiceKey;
  span: string;
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  Playground: React.ComponentType;
}[] = [
  { key: "ai", span: "lg:col-span-7", num: "01", icon: Bot, Playground: AiPlayground },
  { key: "software", span: "lg:col-span-5", num: "02", icon: CodeXml, Playground: SoftwarePlayground },
  { key: "marketing", span: "lg:col-span-5", num: "03", icon: Megaphone, Playground: MarketingPlayground },
  { key: "branding", span: "lg:col-span-7", num: "04", icon: Palette, Playground: BrandPlayground },
];

export function WhatWeDoSection() {
  const { t } = useLocaleCurrency();
  const copy = t.whatWeFix;

  return (
    <section id={sectionIds.whatWeFix} aria-labelledby="fix-title" className="relative py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="INTERACTIVE STUDIO LAB"
              headingId="fix-title"
              title={copy.title}
              description={copy.subtitle}
            />
            <FreeCheckButton variant="secondary" className="self-start sm:self-end" />
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {BENTO_LAYOUT.map(({ key, span, num, icon: Icon, Playground }, idx) => {
            const card = copy.cards[key];
            const tone = tones[serviceTone[key]];
            return (
              <Reveal key={key} delay={idx * 0.06} className={span}>
                <SpotlightCard
                  id={`service-${key}`}
                  accent={tone.glow}
                  className="flex h-full flex-col p-6 sm:p-7"
                >
                  {/* Clean Header: Index + Icon + Punchy Title */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-sm", tone.tile)}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-extrabold leading-snug tracking-[-0.025em] text-ink">
                          {card.title}
                        </h3>
                        <p className="mt-0.5 text-[14px] leading-snug text-ink-muted">{card.change}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-ink-muted/60">{num}</span>
                  </div>

                  {/* Compact Capability Pills (Top 4 crisp tags, zero wall of text) */}
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {card.capabilities.slice(0, 4).map((cap) => (
                      <li
                        key={cap}
                        className="rounded-full border border-line bg-surface-sunken/70 px-2.5 py-1 text-[11.5px] font-semibold text-ink-muted"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>

                  {/* Live Interactive Playground */}
                  <div className="mt-5 flex-1 border-t border-line pt-5">
                    <Playground />
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
