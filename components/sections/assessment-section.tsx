"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, MessageSquare, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { industriesData } from "@/lib/industries-data";
import { productsData } from "@/lib/products-data";
import { getWhatsAppUrl } from "@/lib/company";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";

export function AssessmentSection() {
  const { t } = useLocaleCurrency();
  const [formState, setFormState] = useState({
    fullName: "",
    companyName: "",
    industry: industriesData[0].name,
    contactNumber: "",
    email: "",
    currentMethod: "Spreadsheets & Manual Ledgers",
    biggestChallenge: "",
    preferredSolution: productsData[0].name,
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "assessment",
          ...formState,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Please verify all required fields.");
      } else {
        setSubmittedRef(data.referenceId || "GOGO-ASSESS");
      }
    } catch {
      setError("Network error. Please contact us via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "w-full rounded-xl bg-[#171722] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#8C67CE]";

  return (
    <section id="assessment" className="relative bg-[#060609] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[36px] bg-[#0F0F16] p-6 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeader
                eyebrow={t.assessment.eyebrow}
                title={t.assessment.title}
                description={t.assessment.subtitle}
              />

              <div className="rounded-2xl bg-[#171722] p-5 shadow-xs space-y-3">
                <p className="text-xs font-semibold text-white">
                  Prefer instant messaging?
                </p>
                <Button variant="secondary" size="md" className="w-full" asChild>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="!bg-[#15AD41] !text-white hover:!opacity-90"
                  >
                    <MessageSquare className="h-4 w-4" />
                    {t.assessment.whatsapp}
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedRef ? (
                <div className="rounded-3xl bg-[#171722] p-10 text-center shadow-xs space-y-4">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#15AD41]" />
                  <span className="inline-block rounded-full bg-[#15AD41]/12 px-3 py-1 font-mono text-xs font-semibold text-[#15AD41]">
                    REF: {submittedRef}
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Assessment Request Confirmed
                  </h3>
                  <p className="text-sm text-zinc-400">
                    Thank you, {formState.fullName}. Our team will contact you shortly.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSubmittedRef(null)}
                  >
                    Submit Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="rounded-xl bg-[#FC5A78]/12 px-4 py-3 text-xs font-medium text-[#FDA4AF]">
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="assess-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Full name *
                      </label>
                      <input
                        id="assess-name"
                        type="text"
                        required
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, fullName: e.target.value }))
                        }
                        placeholder="Dilshan Fernando"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="assess-company" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Company name *
                      </label>
                      <input
                        id="assess-company"
                        type="text"
                        required
                        value={formState.companyName}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, companyName: e.target.value }))
                        }
                        placeholder="Lanka Retail (Pvt) Ltd"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="assess-industry" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Industry *
                      </label>
                      <select
                        id="assess-industry"
                        value={formState.industry}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, industry: e.target.value }))
                        }
                        className={fieldClass}
                      >
                        {industriesData.map((ind) => (
                          <option key={ind.slug} value={ind.name}>
                            {ind.name}
                          </option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="assess-phone" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Contact number *
                      </label>
                      <input
                        id="assess-phone"
                        type="tel"
                        required
                        value={formState.contactNumber}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            contactNumber: e.target.value,
                          }))
                        }
                        placeholder="+94 77 123 4567"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="assess-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Email *
                      </label>
                      <input
                        id="assess-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="name@company.lk"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="assess-solution" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Preferred solution *
                      </label>
                      <select
                        id="assess-solution"
                        value={formState.preferredSolution}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            preferredSolution: e.target.value,
                          }))
                        }
                        className={fieldClass}
                      >
                        {productsData.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option value="Web Development">Web Development</option>
                        <option value="Branding">Branding</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="assess-challenge" className="mb-1.5 block text-xs font-medium text-zinc-300">
                      Biggest business challenge *
                    </label>
                    <textarea
                      id="assess-challenge"
                      required
                      rows={3}
                      value={formState.biggestChallenge}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          biggestChallenge: e.target.value,
                        }))
                      }
                      placeholder="Briefly describe your operational bottleneck..."
                      className={fieldClass}
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#B79CF0]" />
                      Confidential &amp; secure
                    </span>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submitting}
                    >
                      {submitting ? "Submitting..." : t.assessment.submit}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
