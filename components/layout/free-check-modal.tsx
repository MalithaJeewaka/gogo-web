"use client";

import React, { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Check, CheckCircle2, ChevronDown, Plus } from "@/components/ui/icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { dictionaries, type Dictionary, type NeedKey } from "@/lib/i18n";
import { getWhatsAppUrl } from "@/lib/company";
import { COUNTRIES, PRIORITY_COUNTRIES, checkPhone, composePhone, countryByIso, guessCountry } from "@/lib/countries";
import { cn } from "@/lib/utils";

/** Order of the "What do you need help with?" choices: the services first, "not sure" last. */
export const NEED_KEYS: NeedKey[] = ["presence", "ai", "website", "software", "branding", "unsure"];

interface FreeCheckContextValue {
  /** Opens the free business check form, optionally with a need preselected. */
  openFreeCheck: (need?: NeedKey) => void;
  isOpen: boolean;
}

const FreeCheckContext = createContext<FreeCheckContextValue>({
  openFreeCheck: () => {},
  isOpen: false,
});

export function useFreeCheck() {
  return useContext(FreeCheckContext);
}

type FieldKey = "fullName" | "phone" | "companyName" | "email";
type FieldErrors = Partial<Record<FieldKey, string>>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared input look: 16px text (no iOS zoom), visible border in both themes. */
export const formInputClass =
  "block w-full min-h-12 rounded-xl border border-black/10 bg-white/80 px-4 py-3 text-base text-zinc-900 placeholder:text-zinc-500 backdrop-blur-md transition-colors focus:border-[#8B67CE] focus:outline-none focus:ring-2 focus:ring-[#8B67CE]/40 aria-[invalid=true]:border-[#C2455C] dark:border-[#8B67CE]/25 dark:bg-[#1A152C]/70 dark:text-white dark:placeholder:text-[#A39EB5] dark:focus:bg-[#211B38]/85 dark:aria-[invalid=true]:border-[#FF8EA4]";

export const formLabelClass = "mb-1.5 block text-[15px] font-medium text-zinc-800 dark:text-zinc-200";

export const formErrorClass = "mt-1.5 text-sm font-medium text-[#C2455C] dark:text-[#FF8EA4]";

/* --- Country code ------------------------------------------------------------ */

const noopSubscribe = () => () => {};
let cachedGuess: string | null = null;
const getGuess = () => (cachedGuess ??= guessCountry());

/**
 * The visitor's likely country for the phone field. Sri Lanka while the page is
 * rendered on the server; the browser's guess once hydrated (no mismatch warning).
 */
export function useGuessedCountry(): string {
  return useSyncExternalStore(noopSubscribe, getGuess, () => "LK");
}

/** Validates a phone number with its country code. Returns an error message or null. */
export function phoneError(dial: string, phone: string, errors: Dictionary["freeCheck"]["errors"]): string | null {
  const problem = checkPhone(dial, phone);
  if (problem === "empty") return errors.phone;
  if (problem === "short") return errors.phoneShort;
  if (problem === "long") return errors.phoneLong;
  return null;
}

/** Phone number with a country-code picker (a real <select suppressHydrationWarning>, so phones open their native picker). */
export function PhoneField({
  idPrefix,
  country,
  onCountryChange,
  value,
  onChange,
  invalidProps,
  error,
  inputRef,
}: {
  idPrefix: string;
  country: string;
  onCountryChange: (iso: string) => void;
  value: string;
  onChange: (next: string) => void;
  /** aria-invalid / aria-describedby for the number input. */
  invalidProps?: React.InputHTMLAttributes<HTMLInputElement>;
  error?: React.ReactNode;
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  const { t } = useLocaleCurrency();
  const f = t.freeCheck;
  const selected = countryByIso(country);
  const options = useMemo(() => {
    const top = PRIORITY_COUNTRIES.map(countryByIso);
    const rest = COUNTRIES.filter((c) => !PRIORITY_COUNTRIES.includes(c.iso));
    return { top, rest };
  }, []);

  return (
    <div>
      <label htmlFor={`${idPrefix}-phone`} className={formLabelClass}>
        {f.phoneLabel}
      </label>
      <div className="flex gap-2">
        <div className="relative shrink-0 rounded-xl has-[select:focus-visible]:ring-2 has-[select:focus-visible]:ring-[#8C67CE]">
          {/* What you see; the transparent <select suppressHydrationWarning> on top does the work */}
          <span
            aria-hidden="true"
            className="flex min-h-12 items-center gap-1.5 rounded-xl border border-black/10 bg-white/80 pl-3.5 pr-9 text-base tabular-nums text-zinc-900 backdrop-blur-md dark:border-[#8B67CE]/25 dark:bg-[#1A152C]/70 dark:text-white"
          >
            <span className="text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">{selected.iso}</span>
            {selected.dial}
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-zinc-500" />
          </span>
          <select
            id={`${idPrefix}-country`}
            aria-label={f.countryLabel}
            value={selected.iso}
            onChange={(e) => onCountryChange(e.target.value)}
            autoComplete="tel-country-code"
            className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
            suppressHydrationWarning
          >
            {options.top.map((c) => (
              <option key={`top-${c.iso}`} value={c.iso}>
                {c.name} ({c.dial})
              </option>
            ))}
            <option disabled value="">
              ──────────
            </option>
            {options.rest.map((c) => (
              <option key={c.iso} value={c.iso}>
                {c.name} ({c.dial})
              </option>
            ))}
          </select>
        </div>
        <input
          ref={inputRef}
          id={`${idPrefix}-phone`}
          type="tel"
          autoComplete="tel-national"
          inputMode="tel"
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={selected.iso === "LK" ? f.phonePlaceholder : f.phonePlaceholderOther}
          className={cn(formInputClass, "min-w-0 flex-1")}
          suppressHydrationWarning
          {...invalidProps}
        />
      </div>
      {error}
    </div>
  );
}

/* --- What do you need help with? -------------------------------------------- */

/** Pick any of the services (or "not sure"). Shared by the modal and the free check section. */
export function NeedPicker({
  name,
  value,
  onChange,
  className,
}: {
  name: string;
  value: NeedKey[];
  onChange: (next: NeedKey[]) => void;
  className?: string;
}) {
  const { t } = useLocaleCurrency();
  const f = t.freeCheck;
  const hintId = `${name}-hint`;

  const toggle = (key: NeedKey) => {
    if (key === "unsure") {
      onChange(value.includes("unsure") ? [] : ["unsure"]);
      return;
    }
    const without = value.filter((k) => k !== "unsure");
    onChange(without.includes(key) ? without.filter((k) => k !== key) : [...without, key]);
  };

  return (
    <fieldset className={className} aria-describedby={hintId}>
      <legend className={formLabelClass}>{f.needLabel}</legend>
      <p id={hintId} className="-mt-0.5 mb-2.5 text-sm text-zinc-600 dark:text-zinc-400">
        {f.needHint}
      </p>
      <div className="flex flex-wrap gap-2">
        {NEED_KEYS.map((key) => {
          const on = value.includes(key);
          return (
            <label
              key={key}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[15px] font-medium transition-colors",
                "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#8C67CE]",
                on
                  ? "border-[#6B4BAE] bg-[#6B4BAE] text-white dark:border-[#CDBDF2] dark:bg-[#CDBDF2] dark:text-[#18181B]"
                  : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400 dark:border-white/15 dark:bg-transparent dark:text-zinc-200 dark:hover:border-white/30"
              )}
            >
              <input
                type="checkbox"
                name={name}
                value={key}
                checked={on}
                onChange={() => toggle(key)}
                className="sr-only"
                suppressHydrationWarning
              />
              {on ? (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
              )}
              {f.needs[key]}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** What the team receives: the choices in English, whatever the visitor's language. */
export function needsPayload(needs: NeedKey[]) {
  const list: NeedKey[] = needs.length ? needs : ["unsure"];
  return {
    needs: list,
    preferredSolution: list.map((k) => dictionaries.en.freeCheck.needs[k]).join(", "),
  };
}

/* --- The modal ----------------------------------------------------------------- */

export function FreeCheckProvider({ children }: { children: React.ReactNode }) {
  const { t, locale } = useLocaleCurrency();
  const f = t.freeCheck;
  const guessedCountry = useGuessedCountry();

  const [open, setOpen] = useState(false);
  const [needs, setNeeds] = useState<NeedKey[]>([]);
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  // null until the visitor picks one: then we use the browser's best guess
  const [pickedCountry, setPickedCountry] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const country = pickedCountry ?? guessedCountry;
  const dial = countryByIso(country).dial;

  const openerRef = useRef<HTMLElement | null>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const openFreeCheck = useCallback(
    (preselected?: NeedKey) => {
      openerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (sentTo) {
        setFullName("");
        setCompanyName("");
        setPhone("");
        setEmail("");
        setSentTo(null);
      }
      setNeeds(preselected ? [preselected] : []);
      setErrors({});
      setFormError(null);
      setOpen(true);
    },
    [sentTo]
  );

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!fullName.trim()) next.fullName = f.errors.name;
    const phoneProblem = phoneError(dial, phone, f.errors);
    if (phoneProblem) next.phone = phoneProblem;
    if (!companyName.trim()) next.companyName = f.errors.business;
    if (email.trim() && !emailRegex.test(email.trim())) next.email = f.errors.email;
    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const found = validate();
    setErrors(found);
    setFormError(null);
    const firstInvalid = (Object.keys(found) as FieldKey[])[0];
    if (firstInvalid) {
      document.getElementById(`fc-${firstInvalid}`)?.focus();
      return;
    }

    const contactNumber = composePhone(dial, phone);
    setSubmitting(true);
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "free-check",
          fullName: fullName.trim(),
          companyName: companyName.trim(),
          contactNumber,
          country,
          email: email.trim(),
          ...needsPayload(needs),
          locale,
        }),
      });
      if (!res.ok) {
        setFormError(f.errors.generic);
      } else {
        setSentTo(contactNumber);
      }
    } catch {
      setFormError(f.errors.network);
    } finally {
      setSubmitting(false);
    }
  }

  const field = (key: FieldKey) => ({
    id: `fc-${key}`,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `fc-${key}-error` : undefined,
  });

  const errorText = (key: FieldKey) =>
    errors[key] ? (
      <p id={`fc-${key}-error`} className={formErrorClass}>
        {errors[key]}
      </p>
    ) : null;

  return (
    <FreeCheckContext.Provider value={{ openFreeCheck, isOpen: open }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="sm:max-w-xl"
          closeLabel={f.close}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            firstFieldRef.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            const opener = openerRef.current;
            if (opener && opener.isConnected) opener.focus();
          }}
        >
          {sentTo ? (
            <div className="overflow-y-auto px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pt-8">
              <DialogHeader className="items-center pr-10 text-center sm:pr-0">
                <CheckCircle2 className="h-12 w-12 text-[#108331] dark:text-[#6EE794]" aria-hidden="true" />
                <DialogTitle className="mt-3 text-2xl">{f.successTitle}</DialogTitle>
                <DialogDescription>
                  {f.successBody.split("{phone}")[0]}
                  <span className="whitespace-nowrap font-semibold text-zinc-900 dark:text-white">
                    {sentTo}
                  </span>
                  {f.successBody.split("{phone}")[1]}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={getWhatsAppUrl(undefined, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#15AD41] px-6 text-[15px] font-semibold text-[#18181B] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C67CE] focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {f.whatsappNow}
                </a>
                <Button variant="secondary" size="lg" onClick={() => setOpen(false)}>
                  {f.close}
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
              <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-6 sm:px-8 sm:pt-8">
                <DialogHeader className="pr-10">
                  <DialogTitle className="text-2xl">{f.title}</DialogTitle>
                  <DialogDescription>{f.description}</DialogDescription>
                </DialogHeader>

                {formError && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-[#C2455C]/30 bg-[#C2455C]/8 px-4 py-3 text-sm font-medium text-[#C2455C] dark:border-[#FF8EA4]/30 dark:bg-[#FF8EA4]/10 dark:text-[#FF8EA4]"
                  >
                    {formError}{" "}
                    <a
                      href={getWhatsAppUrl(undefined, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-nowrap underline underline-offset-2"
                    >
                      WhatsApp
                    </a>
                  </div>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fc-fullName" className={formLabelClass}>
                      {f.nameLabel}
                    </label>
                    <input
                      suppressHydrationWarning
                      ref={firstFieldRef}
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={f.namePlaceholder}
                      className={formInputClass}
                      {...field("fullName")}
                    />
                    {errorText("fullName")}
                  </div>
                  <div>
                    <label htmlFor="fc-companyName" className={formLabelClass}>
                      {f.businessLabel}
                    </label>
                    <input
                      suppressHydrationWarning
                      type="text"
                      autoComplete="organization"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={f.businessPlaceholder}
                      className={formInputClass}
                      {...field("companyName")}
                    />
                    {errorText("companyName")}
                  </div>
                  <div className="sm:col-span-2">
                    <PhoneField
                      idPrefix="fc"
                      country={country}
                      onCountryChange={setPickedCountry}
                      value={phone}
                      onChange={setPhone}
                      invalidProps={{
                        "aria-invalid": errors.phone ? true : undefined,
                        "aria-describedby": errors.phone ? "fc-phone-error" : undefined,
                      }}
                      error={errorText("phone")}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="fc-email" className={formLabelClass}>
                      {f.emailLabel}
                    </label>
                    <input
                      suppressHydrationWarning
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={f.emailPlaceholder}
                      className={formInputClass}
                      {...field("email")}
                    />
                    {errorText("email")}
                  </div>
                </div>

                <NeedPicker name="fc-need" value={needs} onChange={setNeeds} className="mt-5" />

                <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{f.noObligation}</p>
              </div>

              {/* Footer stays visible: the sheet body scrolls above it */}
              <div className="flex flex-col-reverse gap-3 border-t border-zinc-200 bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] dark:border-white/10 dark:bg-[#14141E] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pb-6">
                <a
                  href={getWhatsAppUrl(undefined, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 text-[15px] font-medium text-zinc-700 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C67CE] dark:text-zinc-300"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#108331] dark:text-[#6EE794]" />
                  {f.whatsappInstead}
                </a>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitting}
                  aria-disabled={submitting}
                  className="min-h-12 w-full text-[15px] sm:w-auto"
                >
                  {submitting ? f.sending : f.submit}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </FreeCheckContext.Provider>
  );
}
