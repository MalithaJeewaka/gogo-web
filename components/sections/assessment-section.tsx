"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/ui/mascot";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { WhatsAppLink } from "@/components/ui/contact-links";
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
import type { NeedKey } from "@/lib/i18n";
import { getWhatsAppUrl } from "@/lib/company";
import { composePhone, countryByIso } from "@/lib/countries";
import { sectionIds } from "@/lib/navigation";

type FieldKey = "fullName" | "phone" | "companyName" | "email";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "Get a free business check": the same form as the modal, on the page, with WhatsApp beside it. */
export function AssessmentSection() {
  const { t, locale } = useLocaleCurrency();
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
    <section id={sectionIds.freeCheck} aria-labelledby="fc-section-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-[36px] bg-tint-purple p-5 ring-1 ring-[#7A54BE]/15 sm:p-10 lg:grid-cols-12 lg:p-12 dark:ring-[#CDBDF2]/10">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader headingId="fc-section-title" title={s.title} description={s.subtitle} />

            <div className="rounded-2xl bg-tint-green p-5 ring-1 ring-[#0E7A3A]/20 dark:ring-[#6EE794]/15">
              <p className="text-[15px] text-ink">{s.whatsappPrefix}</p>
              <WhatsAppLink className="mt-1 text-lg font-bold text-ink underline-offset-4 hover:underline" iconClassName="h-5 w-5 text-brand-green-text" />
            </div>

            <div className="hidden justify-center pt-8 lg:flex">
              <Mascot size="md" alt={t.mascot.alt} tapLabel={t.mascot.tapAria} tips={[t.mascot.formTip]} showTipInitially />
            </div>
          </div>

          <div className="rounded-[28px] bg-surface-raised p-5 shadow-[0_18px_50px_rgba(122,84,190,0.10)] sm:p-7 lg:col-span-7">
            {sentTo ? (
              <div className="space-y-4 p-3 text-center sm:p-6" role="status">
                <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green-text" aria-hidden="true" />
                <h3 className="text-2xl font-bold text-ink">{f.successTitle}</h3>
                <p className="text-base text-ink-muted">
                  {f.successBody.split("{phone}")[0]}
                  <span className="whitespace-nowrap font-semibold text-ink">{sentTo}</span>
                  {f.successBody.split("{phone}")[1]}
                </p>
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={getWhatsAppUrl(undefined, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-[15px] font-semibold text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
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
                  <div role="alert" className="rounded-xl border border-[#C2455C]/30 bg-[#C2455C]/8 px-4 py-3 text-sm font-medium text-brand-pink-text">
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
                    rows={3}
                    value={values.challenge}
                    onChange={set("challenge")}
                    placeholder={s.challengePlaceholder}
                    className={formInputClass}
                    suppressHydrationWarning
                  />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-ink-muted">{f.noObligation}</p>
                  <Button type="submit" variant="primary" size="lg" disabled={submitting} className="min-h-12 w-full shrink-0 sm:w-auto">
                    {submitting ? f.sending : f.submit}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
