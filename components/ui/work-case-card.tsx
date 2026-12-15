"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Check, CheckCircle2, Clock3, MessageCircle, Palette, Store, WifiOff, Zap } from "@/components/ui/icons";
import { SpotlightCard, TriDots } from "@/components/ui/brand-primitives";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import type { WorkCase } from "@/lib/site-content";
import { tones, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

const iconMap = { Store, MessageCircle, Palette };

/**
 * Art-directed miniature UI scenes for each showcase project so cards feel like a
 * real creative tech studio portfolio instead of empty circle icons.
 */
export function CaseIllustration({
  icon,
  tone,
  caseId,
}: {
  icon: WorkCase["icon"];
  tone: Tone;
  caseId?: WorkCase["id"];
}) {
  const color = tones[tone].hex;

  if (caseId === "ceylon-mart") {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#12101D] p-4 text-white"
        aria-hidden="true"
      >
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#6A67CE]/35 blur-2xl"
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#B8B6F8]">MULTI-BRANCH POS</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#FBBC05]">
            <WifiOff className="h-2.5 w-2.5" /> Offline-Ready
          </span>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2">
          {["Colombo 03", "Kandy", "Galle"].map((branch, idx) => (
            <div
              key={branch}
              className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5 transition-transform duration-300 group-hover/case:-translate-y-0.5"
            >
              <span className="block font-mono text-[9px] text-white/55">{branch}</span>
              <span className="mt-1 block font-display text-xs font-extrabold text-white">
                {idx === 0 ? "99.8%" : idx === 1 ? "99.4%" : "99.6%"}
              </span>
              <span className="mt-1.5 flex items-center gap-1 font-mono text-[9px] text-[#B8B6F8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B67CE]" /> Synced
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (caseId === "serendib-direct") {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#151125] p-4 text-white"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-[#8B67CE]/40 blur-2xl" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#CBB6F8]">NIGHT-SHIFT AI · 23:42</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#8B67CE]/25 px-2 py-0.5 font-mono text-[10px] text-white">
            <Zap className="h-2.5 w-2.5 text-[#FBBC05]" /> Instant
          </span>
        </div>
        <div className="relative z-10 space-y-2">
          <div className="ml-auto w-fit rounded-2xl rounded-tr-xs bg-white/10 px-3 py-1.5 text-[11px] text-white/85">
            Price for 12 packs + express delivery?
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8B67CE] text-[9px] font-extrabold">
              GO
            </span>
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-xs bg-gradient-to-r from-[#8B67CE] to-[#6A67CE] px-3 py-1.5 text-[11px] font-medium text-white shadow-md">
              <span>In stock! Link ready to checkout</span>
              <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (caseId === "kandy-craft") {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#17131E] p-4 text-white"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-36 w-36 rounded-full bg-[#FBBC05]/25 blur-2xl" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#FBBC05]">BRAND + STOREFRONT</span>
          <TriDots size="xs" />
        </div>
        <div className="relative z-10 flex items-end justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-14 w-12 flex-col items-center justify-center rounded-t-2xl rounded-b-lg bg-gradient-to-b from-[#FBBC05] to-[#FC636B] text-[#1B1B1B] shadow-lg transition-transform duration-300 group-hover/case:rotate-[-3deg]">
              <span className="font-display text-xs font-extrabold">KC</span>
              <span className="font-mono text-[8px] font-bold">ROAST</span>
            </div>
            <div>
              <p className="font-display text-sm font-extrabold text-white">Single Origin</p>
              <p className="font-mono text-[10px] text-white/60">Shelf · Web · Social</p>
            </div>
          </div>
          <div className="flex gap-1">
            {["#FBBC05", "#FC636B", "#8B67CE"].map((hex) => (
              <span key={hex} className="h-4 w-4 rounded-full ring-1 ring-white/20" style={{ backgroundColor: hex }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const Icon = iconMap[icon];
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#13101F]"
      style={{
        background: `radial-gradient(circle at 30% 20%, ${color}40, transparent 60%), #13101F`,
      }}
      aria-hidden="true"
    >
      <span className={cn("relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg", tones[tone].tile)}>
        <Icon className="h-7 w-7" />
      </span>
    </div>
  );
}

/** Editorial Case Card: rich miniature UI viewport + scannable Before -> GOGO shift. */
export function WorkCaseCard({ item, className }: { item: WorkCase; className?: string }) {
  const { t } = useLocaleCurrency();
  const copy = t.work;
  const c = copy.cases[item.id];
  const isConcept = item.kind === "concept";
  const showFigures = item.kind === "client" && item.verified;
  const outcome = showFigures && c.outcomeVerified ? c.outcomeVerified : c.outcome;
  const tone = tones[item.tone];

  return (
    <SpotlightCard
      accent={tone.glow}
      className={cn("group/case flex h-full flex-col p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5", className)}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] ring-1 ring-black/10 dark:ring-white/10">
        {item.image ? (
          <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover transition-transform duration-500 group-hover/case:scale-105" />
        ) : (
          <CaseIllustration icon={item.icon} tone={item.tone} caseId={item.id} />
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col px-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-sunken/80 px-3 py-1 text-xs font-bold text-ink">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tone.hex }} aria-hidden="true" />
            {c.category}
          </span>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold",
              isConcept
                ? "border border-dashed border-[#8B67CE]/45 text-brand-purple-text"
                : "bg-surface-sunken text-ink-muted"
            )}
          >
            {isConcept ? copy.conceptTag : copy.clientTag}
          </span>
        </div>

        <h3 className="font-display mt-3.5 text-xl font-extrabold tracking-[-0.025em] text-ink">{c.title}</h3>

        {/* Clean visual Before -> Built -> Outcome summary */}
        <div className="mt-3.5 flex-1 space-y-2.5 text-[14px] leading-relaxed">
          <p className="text-ink-muted">{c.did}</p>

          <div className="rounded-2xl border border-line bg-surface-sunken/60 p-3.5 dark:bg-white/[0.03]">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-brand-purple-text">
              <CheckCircle2 className="h-3.5 w-3.5" style={{ color: tone.hex }} aria-hidden="true" />
              {isConcept ? copy.whatItWouldDo : copy.whatChanged}
            </span>
            <p className="mt-1 text-[13.5px] font-semibold leading-snug text-ink">
              {isConcept ? c.wouldDo : outcome}
            </p>
          </div>
        </div>

        {showFigures && c.metricsVerified && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.metricsVerified.map((metric) => (
              <li
                key={metric}
                className="inline-flex items-center gap-1 rounded-full bg-[#8B67CE]/12 px-3 py-1 font-mono text-xs font-bold text-brand-purple-text"
              >
                <ArrowRight className="h-3 w-3" />
                {metric}
              </li>
            ))}
          </ul>
        )}
      </div>
    </SpotlightCard>
  );
}

export function ComingSoonCard({ title, text, tone }: { title: string; text: string; tone: Tone }) {
  return (
    <article className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 rounded-[28px] border border-dashed border-line bg-surface-raised/60 p-8 text-center">
      <span className={cn("flex h-13 w-13 items-center justify-center rounded-2xl", tones[tone].tile)} aria-hidden="true">
        <Clock3 className="h-6 w-6" />
      </span>
      <h3 className="font-display text-lg font-extrabold text-ink">{title}</h3>
      <p className="max-w-xs text-[14px] text-ink-muted">{text}</p>
    </article>
  );
}
