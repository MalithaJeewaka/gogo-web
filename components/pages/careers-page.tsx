"use client";

import React, { useState } from "react";
import {
  Bot,
  Check,
  ChevronDown,
  CodeXml,
  Copy,
  Layers,
  Mail,
  Megaphone,
  MessagesSquare,
  Palette,
  SlidersHorizontal,
} from "@/components/ui/icons";
import { Mascot } from "@/components/ui/mascot";
import { WhatsAppLink } from "@/components/ui/contact-links";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { companyConfig, getMailtoUrl } from "@/lib/company";
import { hiringSteps, openRoles, type Role } from "@/lib/careers";
import { serviceOrder, serviceTone, tones, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";
// "What you'd work on" follows the four services (same order and colours as the home page)
const workIcons = [Bot, CodeXml, Megaphone, Palette];
// "How we work together": the first three reasons from "Why businesses work with us"
const principles: { icon: React.ComponentType<{ className?: string }>; tone: Tone }[] = [
  { icon: Layers, tone: "purple" },
  { icon: MessagesSquare, tone: "green" },
  { icon: SlidersHorizontal, tone: "pink" },
];

function CopyEmailButton() {
  const { t } = useLocaleCurrency();
  const [copied, setCopied] = useState(false);
  return (
    <button
      suppressHydrationWarning
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(companyConfig.contact.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // Clipboard can be blocked; the address is visible to copy by hand
        }
      }}
      className={cn(
        "inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-surface-raised px-5 text-[15px] font-semibold text-ink ring-1 ring-line hover:bg-surface-sunken",
        focusRing
      )}
    >
      {copied ? <Check className="h-4 w-4 text-brand-green-text" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? t.careers.copied : t.careers.copyEmail}</span>
    </button>
  );
}

function RoleRow({ role }: { role: Role }) {
  const { t } = useLocaleCurrency();
  const c = t.careers;
  return (
    <details className="group rounded-3xl bg-surface-sunken p-5 open:ring-1 open:ring-line sm:p-6">
      <summary className={cn("flex min-h-12 cursor-pointer list-none items-start justify-between gap-4 rounded-xl", focusRing)}>
        <span>
          <span className="block text-lg font-bold text-ink">{role.title}</span>
          <span className="mt-1 block text-[15px] text-ink-muted">
            {c.roleTypes[role.type]} · {role.location}
          </span>
          <span className="mt-2 block text-[15px] text-ink">{role.summary}</span>
        </span>
        <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <div>
          <h4 className="text-[15px] font-semibold text-ink">{c.youWill}</h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-ink-muted">
            {role.youWill.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-[15px] font-semibold text-ink">{c.youHave}</h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-ink-muted">
            {role.youHave.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
      <a
        href={getMailtoUrl(`Application: ${role.title}`)}
        className={cn(
          "mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#18181B] px-5 text-[15px] font-semibold text-white dark:bg-white dark:text-[#060609]",
          focusRing
        )}
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        {c.applyForRole}
      </a>
    </details>
  );
}

/** /careers and /si/careers. No team photos or names (client decision); no invented roles. */
export function CareersPage() {
  const { t } = useLocaleCurrency();
  const c = t.careers;
  const [beforeEmail, afterEmail] = c.howToApply.split("{email}");

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Intro */}
        <header className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-bold tracking-[-0.035em] text-ink text-balance sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">{c.subtitle}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.facts.map((fact) => (
                <li key={fact} className="rounded-full bg-surface-sunken px-3.5 py-1.5 text-[14px] font-medium text-ink">
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden justify-center lg:col-span-4 lg:flex">
            <Mascot size="lg" interactive={false} alt={t.mascot.alt} />
          </div>
        </header>

        {/* 2. What you'd work on */}
        <section aria-labelledby="careers-work" className="mt-20">
          <h2 id="careers-work" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {c.workOnTitle}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {c.workOn.map((w, i) => {
              const Icon = workIcons[i];
              const tone = tones[serviceTone[serviceOrder[i]]];
              return (
                <li key={w.title} className={cn("flex items-start gap-4 rounded-3xl p-5 ring-1 sm:p-6", tone.card, tone.ring)}>
                  <span
                    className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl", tone.tile)}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{w.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{w.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 3. How we work together */}
        <section aria-labelledby="careers-together" className="mt-20">
          <h2 id="careers-together" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {c.togetherTitle}
          </h2>
          <ul className="mt-6 grid gap-4 lg:grid-cols-3">
            {principles.map(({ icon: Icon, tone }, i) => {
              const p = t.whyUs.reasons[i];
              return (
                <li key={p.title} className={cn("rounded-3xl p-5 ring-1 sm:p-6", tones[tone].card, tones[tone].ring)}>
                  <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl", tones[tone].tile)} aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{p.text}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 4. Open roles */}
        <section aria-labelledby="careers-roles" className="mt-20">
          <h2 id="careers-roles" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {c.rolesTitle}
          </h2>
          {openRoles.length > 0 ? (
            <div className="mt-6 space-y-4">
              {openRoles.map((role) => (
                <RoleRow key={role.slug} role={role} />
              ))}
            </div>
          ) : (
            <p className="mt-6 max-w-2xl rounded-3xl border-2 border-dashed border-line p-6 text-base leading-relaxed text-ink">
              {c.emptyRoles}
            </p>
          )}
        </section>

        {/* 5. How to apply */}
        <section aria-labelledby="careers-apply" className="mt-20 rounded-[32px] bg-tint-purple p-6 ring-1 ring-[#7A54BE]/15 sm:p-10 dark:ring-[#CDBDF2]/10">
          <h2 id="careers-apply" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {c.howToApplyTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink">
            {beforeEmail}
            <span className="font-semibold">{companyConfig.contact.email}</span>
            {afterEmail}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={getMailtoUrl("Application: General")}
              className={cn(
                "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#18181B] px-5 text-[15px] font-semibold text-white dark:bg-white dark:text-[#060609]",
                focusRing
              )}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {c.emailCv}
            </a>
            <CopyEmailButton />
            <WhatsAppLink
              message={c.whatsappMessage}
              className="min-h-12 justify-center rounded-full bg-brand-green px-5 text-[15px] font-semibold text-[#18181B]"
            >
              {c.whatsappUs}
            </WhatsAppLink>
          </div>

          {hiringSteps && (
            <div className="mt-8">
              <h3 className="text-lg font-bold text-ink">{c.hiringStepsTitle}</h3>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] text-ink">
                {hiringSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
