"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, MessageSquare, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { industriesData } from "@/lib/industries-data";
import { productsData } from "@/lib/products-data";
import { companyConfig, getWhatsAppUrl } from "@/lib/company";

export function AssessmentSection() {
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
        setError(data.error || "Please verify all required fields and try again.");
      } else {
        setSubmittedRef(data.referenceId || "GOGO-ASSESS");
      }
    } catch {
      setError("Network error submitting your assessment. Please connect via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="assessment"
      className="relative border-t border-white/8 bg-[#06060b] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Persuasion Column */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow="Complimentary Business Assessment"
              title="Where is your business losing time, money and opportunities?"
              description="Discover how modern software, automation and intelligent technology could transform your business."
            />

            <div className="rounded-3xl border border-white/10 bg-[#0a0a12] p-6 space-y-4">
              <h3 className="text-sm font-semibold text-white">
                What your complimentary assessment includes:
              </h3>
              <ul className="space-y-2.5 text-xs text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Review of your current billing, stock, and financial reporting workflow
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Identification of manual bottlenecks, margin leaks, and automation opportunities
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    A tailored live software demonstration aligned to your industry
                  </span>
                </li>
              </ul>

              <div className="border-t border-white/8 pt-4">
                <p className="text-xs text-zinc-400">
                  Prefer an immediate conversation with our team?
                </p>
                <Button variant="secondary" size="md" className="mt-3 w-full" asChild>
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${companyConfig.name}, I would like to book a complimentary business technology assessment.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="h-4 w-4 text-emerald-400" />
                    Contact Directly on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Assessment Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/12 bg-[#0a0a11] p-6 sm:p-8 shadow-2xl">
              {submittedRef ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                  <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                    REF: {submittedRef}
                  </span>
                  <h3 className="text-2xl font-semibold text-white">
                    Assessment Request Confirmed
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-zinc-300">
                    Thank you, <span className="text-white font-medium">{formState.fullName}</span>. Our business technology team has received your details for{" "}
                    <span className="text-violet-300">{formState.companyName}</span> and will reach out promptly.
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSubmittedRef(null)}
                    >
                      Submit Another Inquiry
                    </Button>
                    <Button variant="violet" size="sm" asChild>
                      <a
                        href={getWhatsAppUrl(
                          `Hello ${companyConfig.name}, my assessment reference is ${submittedRef} for ${formState.companyName}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Continue on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="assess-name"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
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
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="assess-company"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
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
                        placeholder="Lanka Retail Holdings (Pvt) Ltd"
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="assess-industry"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Industry *
                      </label>
                      <select
                        id="assess-industry"
                        value={formState.industry}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, industry: e.target.value }))
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#101018] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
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
                      <label
                        htmlFor="assess-phone"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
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
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="assess-email"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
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
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="assess-method"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Current software or management method *
                      </label>
                      <select
                        id="assess-method"
                        value={formState.currentMethod}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            currentMethod: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#101018] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                      >
                        <option value="Spreadsheets & Manual Ledgers">
                          Spreadsheets &amp; Manual Ledgers
                        </option>
                        <option value="Legacy Desktop POS / Accounting">
                          Legacy Desktop POS / Accounting
                        </option>
                        <option value="Multiple Disconnected Cloud Tools">
                          Multiple Disconnected Cloud Tools
                        </option>
                        <option value="Existing ERP Seeking Upgrade">
                          Existing ERP Seeking Upgrade
                        </option>
                        <option value="New Business Launch">
                          New Business Launch
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="assess-solution"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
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
                      className="w-full rounded-xl border border-white/10 bg-[#101018] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                    >
                      {productsData.map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Full Business Digital Transformation">
                        Full Business Digital Transformation
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="assess-challenge"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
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
                      placeholder="Describe what slows down your team today (e.g., inventory discrepancies across branches, slow reporting, credit control, manual approvals)..."
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-400 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                      <ShieldCheck className="h-3.5 w-3.5 text-violet-400" />
                      Processed securely · Strict data confidentiality
                    </span>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submitting}
                    >
                      {submitting
                        ? "Submitting..."
                        : "Discover Your Business Potential"}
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
