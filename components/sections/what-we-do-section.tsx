"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpenText,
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
  Sparkles,
  UserCheck,
  Workflow,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { POST_STYLE, SAMPLE_WEEK } from "@/components/ui/post-type";
import { FreeCheckButton } from "@/components/pages/free-check-button";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { sectionIds } from "@/lib/navigation";
import type { ServiceKey } from "@/lib/i18n";
import { serviceOrder, serviceTone, tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";
const panel = "rounded-2xl bg-surface-raised p-4 ring-1 ring-black/[0.04] dark:ring-white/[0.06]";

/* --- Small tabs used inside the cards ----------------------------------------- */

function DemoTabs<K extends string>({
  idPrefix,
  label,
  items,
  value,
  onChange,
}: {
  idPrefix: string;
  label: string;
  items: { key: K; label: string; icon: React.ComponentType<{ className?: string }> }[];
  value: K;
  onChange: (k: K) => void;
}) {
  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = items[(i + dir + items.length) % items.length].key;
    onChange(next);
    document.getElementById(`${idPrefix}-tab-${next}`)?.focus();
  };
  return (
    <div role="tablist" aria-label={label} className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
      {items.map(({ key, label: text, icon: Icon }, i) => {
        const on = value === key;
        return (
          <button
            suppressHydrationWarning
            key={key}
            id={`${idPrefix}-tab-${key}`}
            type="button"
            role="tab"
            aria-selected={on}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(key)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[14px] font-semibold transition-colors",
              focusRing,
              on
                ? "bg-[#18181B] text-white dark:bg-white dark:text-[#060609]"
                : "bg-surface-raised/80 text-ink ring-1 ring-black/[0.06] hover:bg-surface-raised dark:ring-white/10"
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {text}
          </button>
        );
      })}
    </div>
  );
}

function TabPanel({ idPrefix, active, children }: { idPrefix: string; active: string; children: React.ReactNode }) {
  return (
    <div
      id={`${idPrefix}-panel`}
      role="tabpanel"
      aria-labelledby={`${idPrefix}-tab-${active}`}
      className="mt-3 min-h-[236px]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Runs a short sequence of steps (0..count) after a button press; instant under reduced motion. */
function useSequence(count: number, stepMs: number) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1); // -1 = not started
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

function RunButton({ onClick, children, busy }: { onClick: () => void; children: React.ReactNode; busy?: boolean }) {
  return (
    <button
      suppressHydrationWarning
      type="button"
      onClick={onClick}
      disabled={busy}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-brand-purple-strong px-4 text-[14px] font-semibold text-white transition-opacity disabled:cursor-default disabled:opacity-70",
        focusRing
      )}
    >
      {busy ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
      {children}
    </button>
  );
}

/* --- 1. AI and automation ------------------------------------------------------ */

function SupportChat() {
  const { t } = useLocaleCurrency();
  const c = t.whatWeFix.ai.chat;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<"typing" | "done">("done");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const ask = (i: number) => {
    setActive(i);
    if (timer.current) clearTimeout(timer.current);
    if (reduce) {
      setPhase("done");
      return;
    }
    setPhase("typing");
    timer.current = setTimeout(() => setPhase("done"), 750);
  };
  const sample = c.samples[active];

  return (
    <div className="space-y-3">
      <p className="text-[14px] font-medium text-ink">{c.askLabel}</p>
      <div className="flex flex-wrap gap-2">
        {c.samples.map((s, i) => (
          <button
            suppressHydrationWarning
            key={s.q}
            type="button"
            lang={s.lang}
            aria-pressed={active === i}
            onClick={() => ask(i)}
            className={cn(
              "min-h-11 cursor-pointer rounded-2xl px-3.5 py-2 text-left text-[14px] font-medium transition-colors",
              focusRing,
              active === i ? "bg-brand-purple-strong text-white" : "bg-surface-raised text-ink ring-1 ring-black/[0.06] dark:ring-white/10"
            )}
          >
            {s.q}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="min-h-[150px] space-y-2.5 rounded-2xl bg-[#ECE5DD] p-3.5 dark:bg-[#0B141A]">
        <div className="flex justify-end">
          <p lang={sample.lang} className="max-w-[85%] rounded-2xl rounded-tr-md bg-[#DCF8C6] px-3.5 py-2 text-[15px] text-[#18181B] dark:bg-[#005C4B] dark:text-white">
            <span className="sr-only">{c.customer}: </span>
            {sample.q}
          </p>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          {phase === "typing" ? (
            <motion.p
              key="typing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="w-fit rounded-2xl rounded-tl-md bg-white px-3.5 py-2 text-[14px] italic text-[#52525B] dark:bg-[#202C33] dark:text-zinc-300"
            >
              {c.typing}
            </motion.p>
          ) : (
            <motion.div
              key={`reply-${active}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } }}
              className="space-y-2"
            >
              <p lang={sample.lang} className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2 text-[15px] text-[#18181B] dark:bg-[#202C33] dark:text-white">
                <span className="sr-only">{c.shop}: </span>
                {sample.a}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[13px] font-semibold text-[#0E5A24] dark:bg-white/10 dark:text-[#6EE794]">
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {c.checkedByPerson}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DocumentsDemo() {
  const { t, formatAmount } = useLocaleCurrency();
  const d = t.whatWeFix.ai.documents;
  const { step, run, done } = useSequence(d.fields.length + 1, 450);
  return (
    <div className="space-y-3">
      <div className={cn(panel, "flex items-center justify-between gap-3")}>
        <span className="inline-flex min-w-0 items-center gap-2.5 text-[15px] font-semibold text-ink">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-tint-pink text-brand-pink-text">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="truncate">{d.file}</span>
        </span>
        {step < 0 && <RunButton onClick={run}>{d.run}</RunButton>}
      </div>
      <div aria-live="polite" className="space-y-2">
        {step === 0 && (
          <p className="inline-flex items-center gap-2 text-[14px] text-ink-muted">
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            {d.reading}
          </p>
        )}
        <dl className="grid gap-2 sm:grid-cols-3">
          {d.fields.map((field, i) =>
            step > i ? (
              <motion.div
                key={field.k}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={panel}
              >
                <dt className="text-[13px] text-ink-muted">{field.k}</dt>
                <dd className="mt-0.5 text-[15px] font-bold text-ink tabular-nums">
                  {field.v.replace("{amount}", formatAmount(245000))}
                </dd>
              </motion.div>
            ) : null
          )}
        </dl>
        {done && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-tint-green px-3 py-1 text-[13px] font-semibold text-brand-green-text ring-1 ring-[#0E7A3A]/15"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {d.status}
          </motion.p>
        )}
      </div>
    </div>
  );
}

function KnowledgeDemo() {
  const { t } = useLocaleCurrency();
  const k = t.whatWeFix.ai.knowledge;
  const { step, run, done } = useSequence(1, 900);
  return (
    <div className="space-y-3">
      <div className={cn(panel, "space-y-3")}>
        <p className="flex items-start gap-2.5 text-[15px] font-medium text-ink">
          <BookOpenText className="mt-0.5 h-4 w-4 shrink-0 text-brand-purple-text" aria-hidden="true" />
          {k.question}
        </p>
        {step < 0 && <RunButton onClick={run}>{k.ask}</RunButton>}
      </div>
      <div aria-live="polite">
        {step === 0 && (
          <p className="inline-flex items-center gap-2 text-[14px] text-ink-muted">
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            {t.whatWeFix.ai.chat.typing}
          </p>
        )}
        {done && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
            <p className="rounded-2xl rounded-tl-md bg-brand-purple-strong px-4 py-3 text-[15px] leading-relaxed text-white">
              <Sparkles className="mr-1.5 inline h-4 w-4 align-[-2px]" aria-hidden="true" />
              {k.answer}
            </p>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-surface-raised px-3 py-1 text-[13px] font-medium text-ink ring-1 ring-black/[0.06] dark:ring-white/10">
              <FileText className="h-3.5 w-3.5 text-brand-purple-text" aria-hidden="true" />
              {k.source}
            </p>
          </motion.div>
        )}
      </div>
      <p className="text-[13px] text-ink-muted">{k.note}</p>
    </div>
  );
}

function WorkflowDemo() {
  const { t } = useLocaleCurrency();
  const w = t.whatWeFix.ai.workflows;
  const { step, run, done } = useSequence(w.steps.length, 500);
  const busy = step >= 0 && !done;
  return (
    <div className="space-y-3">
      <div className={cn(panel, "flex flex-wrap items-center justify-between gap-3")}>
        <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-ink">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-tint-yellow text-brand-yellow-text">
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          </span>
          {w.trigger}
        </span>
        <RunButton onClick={run} busy={busy}>
          {w.run}
        </RunButton>
      </div>
      <ol className="space-y-1.5" aria-live="polite">
        {w.steps.map((s, i) => {
          const on = step > i || done;
          return (
            <li
              key={s}
              className={cn(
                "flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-[14px] transition-colors duration-200",
                on ? "bg-surface-raised font-semibold text-ink" : "text-ink-muted"
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                  on ? "border-brand-green bg-brand-green text-[#18181B]" : "border-zinc-300 dark:border-zinc-600"
                )}
                aria-hidden="true"
              >
                {on && <Check className="h-3.5 w-3.5" />}
              </span>
              {s}
            </li>
          );
        })}
      </ol>
      {done && (
        <p className="inline-flex items-center gap-1.5 rounded-full bg-tint-green px-3 py-1 text-[13px] font-semibold text-brand-green-text ring-1 ring-[#0E7A3A]/15">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          {w.done}
        </p>
      )}
    </div>
  );
}

function AiDemo() {
  const { t } = useLocaleCurrency();
  const a = t.whatWeFix.ai;
  const [tab, setTab] = useState<"support" | "documents" | "knowledge" | "workflows">("support");
  return (
    <div>
      <DemoTabs
        idPrefix="ai-demo"
        label={a.tabsAria}
        value={tab}
        onChange={setTab}
        items={[
          { key: "support", label: a.tabs.support, icon: MessageCircle },
          { key: "documents", label: a.tabs.documents, icon: FileText },
          { key: "knowledge", label: a.tabs.knowledge, icon: BookOpenText },
          { key: "workflows", label: a.tabs.workflows, icon: Workflow },
        ]}
      />
      <TabPanel idPrefix="ai-demo" active={tab}>
        {tab === "support" && <SupportChat />}
        {tab === "documents" && <DocumentsDemo />}
        {tab === "knowledge" && <KnowledgeDemo />}
        {tab === "workflows" && <WorkflowDemo />}
      </TabPanel>
    </div>
  );
}

/* --- 2. Software and web ------------------------------------------------------- */

const BARS = [42, 58, 50, 74, 66, 88, 70];

function SoftwareDemo() {
  const { t, formatAmount } = useLocaleCurrency();
  const s = t.whatWeFix.software;
  const [tab, setTab] = useState<"website" | "store" | "dashboard">("website");
  const [added, setAdded] = useState(false);
  return (
    <div>
      <DemoTabs
        idPrefix="sw-demo"
        label={s.tabsAria}
        value={tab}
        onChange={setTab}
        items={[
          { key: "website", label: s.tabs.website, icon: Globe },
          { key: "store", label: s.tabs.store, icon: ShoppingCart },
          { key: "dashboard", label: s.tabs.dashboard, icon: LayoutDashboard },
        ]}
      />
      <TabPanel idPrefix="sw-demo" active={tab}>
        {tab === "website" && (
          <div className="overflow-hidden rounded-2xl bg-surface-raised shadow-[0_10px_30px_rgba(24,24,27,0.08)] ring-1 ring-black/[0.05] dark:ring-white/10">
            <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-pink" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-yellow" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-green" />
              <span className="ml-2 h-5 flex-1 rounded-full bg-surface-sunken" />
            </div>
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-bold text-ink">{s.website.name}</span>
                <span className="rounded-full bg-tint-green px-2.5 py-0.5 text-[12px] font-semibold text-brand-green-text">
                  {s.website.badge}
                </span>
              </div>
              <p className="text-lg font-bold leading-snug text-ink">{s.website.headline}</p>
              <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                {["bg-tint-purple", "bg-tint-yellow", "bg-tint-green"].map((c) => (
                  <span key={c} className={cn("h-14 rounded-xl", c)} />
                ))}
              </div>
              <span className="inline-flex min-h-9 items-center rounded-full bg-[#0E7A3A] px-4 text-[13px] font-semibold text-white">
                {s.website.cta}
              </span>
            </div>
          </div>
        )}
        {tab === "store" && (
          <div className="grid gap-3 sm:grid-cols-[1fr_1.1fr]">
            <div
              className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#E4F5E8,#FFF4CC)] dark:bg-[linear-gradient(135deg,#0F2218,#262010)]"
              aria-hidden="true"
            >
              <ShoppingCart className="h-10 w-10 text-brand-green-text opacity-70" />
            </div>
            <div className={cn(panel, "flex flex-col justify-between gap-3")}>
              <div>
                <p className="text-[15px] font-bold text-ink">{s.store.product}</p>
                <p className="mt-1 text-xl font-bold tabular-nums text-ink">{formatAmount(18900)}</p>
                <span className="mt-2 inline-flex rounded-full bg-tint-green px-2.5 py-0.5 text-[12px] font-semibold text-brand-green-text">
                  {s.store.inStock}
                </span>
              </div>
              <button
                suppressHydrationWarning
                type="button"
                onClick={() => setAdded((v) => !v)}
                aria-pressed={added}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors",
                  focusRing,
                  added ? "bg-tint-green text-brand-green-text ring-1 ring-[#0E7A3A]/20" : "bg-[#0E7A3A] text-white"
                )}
              >
                {added ? <Check className="h-4 w-4" aria-hidden="true" /> : <ShoppingCart className="h-4 w-4" aria-hidden="true" />}
                {added ? s.store.added : s.store.addToCart}
              </button>
            </div>
          </div>
        )}
        {tab === "dashboard" && (
          <div className={cn(panel, "space-y-4")}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[13px] text-ink-muted">{s.dashboard.sales}</p>
                <p className="text-2xl font-bold tabular-nums text-ink">{formatAmount(1284500)}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px] text-ink-muted">{s.dashboard.orders}</p>
                <p className="text-2xl font-bold tabular-nums text-ink">86</p>
              </div>
            </div>
            <div className="flex h-24 items-end gap-2" aria-hidden="true">
              {BARS.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <motion.span
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
                    className={cn("w-full rounded-md", i === 5 ? "bg-[#0E7A3A]" : "bg-[#15AD41]/35")}
                  />
                  <span className="text-[12px] text-ink-muted">{s.dashboard.days[i]}</span>
                </div>
              ))}
            </div>
            <p className="rounded-xl bg-tint-yellow px-3 py-2 text-[14px] font-semibold text-brand-yellow-text">
              {s.dashboard.lowStock}
            </p>
          </div>
        )}
      </TabPanel>
    </div>
  );
}

/* --- 3. Digital marketing ------------------------------------------------------- */

function MarketingDemo() {
  const { t } = useLocaleCurrency();
  const m = t.whatWeFix.marketing;
  const [planned, setPlanned] = useState(true);
  const [day, setDay] = useState(SAMPLE_WEEK[0].day);
  const picked = SAMPLE_WEEK.find((p) => p.day === day) ?? SAMPLE_WEEK[0];
  const PickedIcon = POST_STYLE[picked.type].icon;

  return (
    <div className="space-y-3">
      <div role="group" aria-label={m.switchAria} className="inline-flex rounded-full bg-surface-raised/80 p-1 ring-1 ring-black/[0.06] dark:ring-white/10">
        {[false, true].map((isPlanned) => (
          <button
            suppressHydrationWarning
            key={String(isPlanned)}
            type="button"
            aria-pressed={planned === isPlanned}
            onClick={() => setPlanned(isPlanned)}
            className={cn(
              "min-h-11 cursor-pointer rounded-full px-4 text-[14px] font-semibold transition-colors",
              focusRing,
              planned === isPlanned
                ? isPlanned
                  ? "bg-brand-green text-[#18181B]"
                  : "bg-brand-pink text-[#18181B]"
                : "text-ink-muted"
            )}
          >
            {isPlanned ? m.after : m.before}
          </button>
        ))}
      </div>

      <div className={panel}>
        <div className="grid grid-cols-7 gap-1.5">
          {m.days.map((d, i) => {
            const post = planned ? SAMPLE_WEEK.find((p) => p.day === i) : undefined;
            const style = post ? POST_STYLE[post.type] : null;
            return (
              <div key={d} className="space-y-1.5 text-center">
                <p className="text-[12px] font-medium text-ink-muted">{d}</p>
                {style && post ? (
                  <button
                    suppressHydrationWarning
                    type="button"
                    aria-pressed={day === i}
                    aria-label={`${d}: ${m.postTypes[post.type]}`}
                    onClick={() => setDay(i)}
                    className={cn(
                      "flex h-12 w-full cursor-pointer items-center justify-center rounded-lg transition-transform",
                      focusRing,
                      style.cls,
                      day === i ? "ring-2 ring-ink ring-offset-2 ring-offset-surface-raised" : "hover:-translate-y-0.5"
                    )}
                  >
                    <style.icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <span className={cn("block h-12 rounded-lg", planned ? "bg-surface-sunken" : "border border-dashed border-line")} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div aria-live="polite">
        {planned ? (
          <motion.div
            key={day}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
            className={cn(panel, "flex items-center gap-3")}
          >
            <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl", POST_STYLE[picked.type].cls)}>
              <PickedIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold text-brand-pink-text">
                {m.days[picked.day]} · {m.postTypes[picked.type]}
              </span>
              <span className="block text-[15px] font-semibold text-ink">{m.postTitles[picked.type]}</span>
            </span>
          </motion.div>
        ) : (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-surface-raised px-3 py-1 text-[13px] font-semibold text-brand-pink-text ring-1 ring-black/[0.06] dark:ring-white/10">
            {m.lastPost}
          </p>
        )}
      </div>
      <p className="text-[13px] text-ink-muted">{planned ? m.pickDay : m.planned}</p>
    </div>
  );
}

/* --- 4. Branding ----------------------------------------------------------------- */

const PALETTES = [
  { a: "#7A54BE", b: "#FBCA00", ink: "#FFFFFF", font: "font-sans" },
  { a: "#0E7A3A", b: "#A7F3D0", ink: "#FFFFFF", font: "font-sans italic" },
  { a: "#18181B", b: "#E9D8A6", ink: "#FFFFFF", font: "font-serif" },
];

function BrandDemo() {
  const { t } = useLocaleCurrency();
  const b = t.whatWeFix.brand;
  const [style, setStyle] = useState(0);
  const p = PALETTES[style];
  return (
    <div className="space-y-3">
      <p className="text-[14px] font-medium text-ink">{b.pickStyle}</p>
      <div className="flex flex-wrap gap-2">
        {b.styles.map((name, i) => (
          <button
            suppressHydrationWarning
            key={name}
            type="button"
            aria-pressed={style === i}
            onClick={() => setStyle(i)}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors",
              focusRing,
              style === i ? "bg-[#18181B] text-white dark:bg-white dark:text-[#060609]" : "bg-surface-raised text-ink ring-1 ring-black/[0.06] dark:ring-white/10"
            )}
          >
            <span
              className="h-4 w-4 rounded-full ring-1 ring-black/10"
              style={{ background: `linear-gradient(135deg, ${PALETTES[i].a} 50%, ${PALETTES[i].b} 50%)` }}
              aria-hidden="true"
            />
            {name}
          </button>
        ))}
      </div>
      <ul className={cn("grid grid-cols-3 gap-2.5", panel)} aria-hidden="true">
        {b.items.map((item, i) => (
          <li key={item} className="text-center">
            <motion.div
              key={`${style}-${i}`}
              initial={{ opacity: 0.4, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.2 } }}
              className={cn(
                "flex items-center justify-center p-2 text-[14px] font-bold leading-tight",
                p.font,
                i === 0 ? "h-16 rounded-lg" : i === 1 ? "mx-auto aspect-square h-20 rounded-xl" : "h-20 rounded-t-3xl rounded-b-lg"
              )}
              style={{ backgroundColor: i === 1 ? p.b : p.a, color: i === 1 ? "#18181B" : p.ink }}
            >
              {b.name}
            </motion.div>
            <p className="mt-1.5 text-[13px] text-ink-muted">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --- Section ------------------------------------------------------------------ */

const CARD_META: Record<ServiceKey, { icon: React.ComponentType<{ className?: string }>; Demo: React.ComponentType }> = {
  ai: { icon: Bot, Demo: AiDemo },
  software: { icon: CodeXml, Demo: SoftwareDemo },
  marketing: { icon: Megaphone, Demo: MarketingDemo },
  branding: { icon: Palette, Demo: BrandDemo },
};

export function WhatWeDoSection() {
  const { t } = useLocaleCurrency();
  const copy = t.whatWeFix;

  return (
    <section id={sectionIds.whatWeFix} aria-labelledby="fix-title" className="relative bg-transparent py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader headingId="fix-title" title={copy.title} description={copy.subtitle} align="center" />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {serviceOrder.map((key, i) => {
            const card = copy.cards[key];
            const tone = tones[serviceTone[key]];
            const { icon: Icon, Demo } = CARD_META[key];
            return (
              <article key={key} id={`service-${key}`} className={cn("flex flex-col rounded-[28px] p-5 ring-1 sm:p-7", tone.card, tone.ring)}>
                <div className="flex items-center gap-3">
                  <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm", tone.tile)} aria-hidden="true">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl font-bold leading-snug tracking-tight text-ink">
                    <span className="sr-only">{i + 1}. </span>
                    {card.title}
                  </h3>
                </div>

                <dl className="mt-5 grid gap-3 text-[15px] leading-relaxed sm:grid-cols-2">
                  <div className={panel}>
                    <dt className="text-sm font-semibold text-brand-pink-text">{copy.problemLabel}</dt>
                    <dd className="mt-1 text-ink">{card.problem}</dd>
                  </div>
                  <div className={panel}>
                    <dt className="text-sm font-semibold text-brand-green-text">{copy.changeLabel}</dt>
                    <dd className="mt-1 text-ink">{card.change}</dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <p className={cn("text-sm font-semibold", tone.text)}>{copy.includesLabel}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {card.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="rounded-full bg-surface-raised/80 px-3 py-1 text-[13px] font-medium text-ink ring-1 ring-black/[0.05] dark:ring-white/10"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex-1 border-t border-black/[0.08] pt-5 dark:border-white/10">
                  <p className={cn("mb-3 inline-flex items-center gap-1.5 text-[13px] font-semibold", tone.text)}>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.exampleLabel}
                  </p>
                  <Demo />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-lg font-semibold text-ink">{copy.ctaLine}</p>
          <FreeCheckButton />
        </div>
      </div>
    </section>
  );
}
