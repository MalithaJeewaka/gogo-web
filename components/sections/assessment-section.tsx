"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/ui/mascot";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { WhatsAppLink } from "@/components/ui/contact-links";
import { Reveal, StudioPill, TriDots } from "@/components/ui/brand-primitives";
import { SectionAtmosphere } from "@/components/ui/studio-backdrop";
import WebThreads from "@/components/ui/WebThreads";
import {
  NeedPicker,
  PhoneField,
  formErrorClass,
  formInputClass,
  formLabelClass,
  needsPayload,
  phoneError,
  useGuessedCountry,
} from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useTheme } from "@/components/layout/theme-context";
import { useIsDesktop } from "@/lib/use-media-query";
import type { NeedKey } from "@/lib/i18n";
import { getWhatsAppUrl } from "@/lib/company";
import { composePhone, countryByIso } from "@/lib/countries";
import { sectionIds } from "@/lib/navigation";

type FieldKey = "fullName" | "phone" | "companyName" | "email";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AssessmentSection() {
  const { t, locale } = useLocaleCurrency();
  const { theme } = useTheme();
  const isDesktop = useIsDesktop();
  const f = t.freeCheck;
  const s = t.freeCheckSection;
  const guessedCountry = useGuessedCountry();

  const [values, setValues] = useState({ fullName: "", phone: "", companyName: "", email: "", challenge: "" });
  const [pickedCountry, setPickedCountry] = useState<string | null>(null);
  const [needs, setNeeds] = useState<NeedKey[]>([]);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const country = pickedCountry ?? guessedCountry;
  const dial = countryByIso(country).dial;

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const validate = () => {
    const next: Partial<Record<FieldKey, string>> = {};
    if (!values.fullName.trim()) next.fullName = f.errors.name;
    const phoneProblem = phoneError(dial, values.phone, f.errors);
    if (phoneProblem) next.phone = phoneProblem;
    if (!values.companyName.trim()) next.companyName = f.errors.business;
    if (values.email.trim() && !emailRegex.test(values.email.trim())) next.email = f.errors.email;
    return next;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const found = validate();
    setErrors(found);
    setFormError(null);
    const first = (Object.keys(found) as FieldKey[])[0];
    if (first) {
      document.getElementById(`fs-${first}`)?.focus();
      return;
    }
    const contactNumber = composePhone(dial, values.phone);
    setSubmitting(true);
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "free-check",
          fullName: values.fullName.trim(),
          companyName: values.companyName.trim(),
          contactNumber,
          country,
          email: values.email.trim(),
          biggestChallenge: values.challenge.trim(),
          ...needsPayload(needs),
          locale,
        }),
      });
      if (!res.ok) setFormError(f.errors.generic);
      else setSentTo(contactNumber);
    } catch {
      setFormError(f.errors.network);
    } finally {
      setSubmitting(false);
    }
  };

  const field = (key: FieldKey) => ({
    id: `fs-${key}`,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `fs-${key}-error` : undefined,
  });
  const errorText = (key: FieldKey) =>
    errors[key] ? (
      <p id={`fs-${key}-error`} className={formErrorClass}>
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id={sectionIds.freeCheck} aria-labelledby="fc-section-title" className="relative overflow-hidden py-20 sm:py-28">
      <SectionAtmosphere variant="launchpad" />
      {isDesktop && (
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          <WebThreads
            preset="aurora"
            colors={["#8B67CE", "#6A67CE"]}
            lightMode={theme === "light"}
            opacity={0.7}
          />
        </div>
      )}
      {/* Full-section frosted crystal / glass veil refracting WebThreads for crisp readability */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] border-y border-black/[0.06] bg-white/55 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0B0914]/60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(125deg,rgba(255,255,255,0.45)_0%,rgba(139,103,206,0.06)_45%,rgba(255,255,255,0.2)_100%)] dark:bg-[linear-gradient(125deg,rgba(255,255,255,0.06)_0%,rgba(139,103,206,0.08)_45%,rgba(255,255,255,0.02)_100%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Column (no card wrapper) */}
            <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
              <div className="space-y-5">
                <StudioPill anchor>
                  {locale === "si" ? "නොමිලේ ව්‍යාපාර පරීක්ෂාව" : "FREE SYSTEM BLUEPRINT"}
                </StudioPill>

                <h2
                  id="fc-section-title"
                  className="font-display text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl lg:text-[46px] lg:leading-[1.06]"
                >
                  {s.title}
                </h2>
                <p className="text-base leading-relaxed text-ink-muted sm:text-lg">{s.subtitle}</p>

                <div className="rounded-2xl border border-line bg-surface-raised/80 p-4 backdrop-blur-sm">
                  <p className="text-xs font-medium text-ink-muted">{s.whatsappPrefix}</p>
                  <WhatsAppLink
                    className="mt-1 text-base font-bold text-ink underline-offset-4 hover:underline"
                    iconClassName="h-5 w-5 text-[#25D366]"
                  />
                </div>
              </div>

              <div className="hidden items-end justify-between pt-4 lg:flex">
                <TriDots size="md" />
                <Mascot
                  size="md"
                  alt={t.mascot.alt}
                  tapLabel={t.mascot.tapAria}
                  tips={[t.mascot.formTip]}
                  showTipInitially
                  bubbleSide="left"
                />
              </div>
            </div>

            {/* Right Form Column (sits directly on section background) */}
            <div className="lg:col-span-7">
              {sentTo ? (
                <div className="flex h-full flex-col items-center justify-center space-y-4 py-8 text-center" role="status">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8B67CE]/15 text-[#8B67CE]">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-ink">{f.successTitle}</h3>
                  <p className="text-base text-ink-muted">
                    {f.successBody.split("{phone}")[0]}
                    <span className="whitespace-nowrap font-semibold text-ink">{sentTo}</span>
                    {f.successBody.split("{phone}")[1]}
                  </p>
                  <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                    <a
                      href={getWhatsAppUrl(undefined, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1B1B1B] px-6 text-[15px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple dark:bg-white dark:text-[#1B1B1B]"
                    >
                      <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                      {f.whatsappNow}
                    </a>
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => {
                        setSentTo(null);
                        setNeeds([]);
                        setValues({ fullName: "", phone: "", companyName: "", email: "", challenge: "" });
                      }}
                    >
                      {s.sendAnother}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  {formError && (
                    <div role="alert" className="rounded-xl border border-[#FC636B]/40 bg-[#FC636B]/10 px-4 py-3 text-sm font-medium text-brand-pink-text">
                      {formError}
                    </div>
                  )}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fs-fullName" className={formLabelClass}>{f.nameLabel}</label>
                      <input suppressHydrationWarning type="text" autoComplete="name" required value={values.fullName} onChange={set("fullName")} placeholder={f.namePlaceholder} className={formInputClass} {...field("fullName")} />
                      {errorText("fullName")}
                    </div>
                    <div>
                      <label htmlFor="fs-companyName" className={formLabelClass}>{f.businessLabel}</label>
                      <input suppressHydrationWarning type="text" autoComplete="organization" required value={values.companyName} onChange={set("companyName")} placeholder={f.businessPlaceholder} className={formInputClass} {...field("companyName")} />
                      {errorText("companyName")}
                    </div>
                    <div className="sm:col-span-2">
                      <PhoneField
                        idPrefix="fs"
                        country={country}
                        onCountryChange={setPickedCountry}
                        value={values.phone}
                        onChange={(phone) => setValues((v) => ({ ...v, phone }))}
                        invalidProps={{
                          "aria-invalid": errors.phone ? true : undefined,
                          "aria-describedby": errors.phone ? "fs-phone-error" : undefined,
                        }}
                        error={errorText("phone")}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="fs-email" className={formLabelClass}>{f.emailLabel}</label>
                      <input suppressHydrationWarning type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set("email")} placeholder={f.emailPlaceholder} className={formInputClass} {...field("email")} />
                      {errorText("email")}
                    </div>
                  </div>

                  <NeedPicker name="fs-need" value={needs} onChange={setNeeds} />

                  <div>
                    <label htmlFor="fs-challenge" className={formLabelClass}>{s.challengeLabel}</label>
                    <textarea
                      id="fs-challenge"
                      rows={2}
                      value={values.challenge}
                      onChange={set("challenge")}
                      placeholder={s.challengePlaceholder}
                      className={formInputClass}
                      suppressHydrationWarning
                    />
                  </div>

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-ink-muted">{f.noObligation}</p>
                    <Button type="submit" variant="violet" size="lg" disabled={submitting} className="min-h-12 w-full shrink-0 sm:w-auto">
                      {submitting ? f.sending : f.submit}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
