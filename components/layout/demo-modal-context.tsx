"use client";

import React, { createContext, useContext, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { companyConfig, getWhatsAppUrl } from "@/lib/company";
import { ArrowRight, CheckCircle2, MessageSquare, ShieldCheck } from "lucide-react";

interface DemoModalContextValue {
  openDemoModal: (preselectedInterest?: string) => void;
}

const DemoModalContext = createContext<DemoModalContextValue>({
  openDemoModal: () => {},
});

export function useDemoModal() {
  return useContext(DemoModalContext);
}

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState("Point of Sale & Retail Management");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openDemoModal = (preselectedInterest?: string) => {
    if (preselectedInterest) setInterest(preselectedInterest);
    setSubmitted(false);
    setError(null);
    setOpen(true);
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "demo",
          fullName,
          companyName,
          industry: "General Inquiry",
          contactNumber: phone,
          email,
          currentMethod: "Demo Request",
          biggestChallenge: `Requested live demonstration for: ${interest}`,
          preferredSolution: interest,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit request. Please check your details.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while submitting request. Please try WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DemoModalContext.Provider value={{ openDemoModal }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-violet-300 bg-violet-50 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300">
              Private Executive Walkthrough
            </div>
            <DialogTitle className="text-2xl">Book a Free Live Demo</DialogTitle>
            <DialogDescription>
              Schedule a tailored demonstration with our engineering and business systems team in Sri Lanka.
            </DialogDescription>
          </DialogHeader>

          {submitted ? (
            <div className="mt-4 rounded-2xl border border-emerald-300 bg-emerald-50 p-6 text-center dark:border-emerald-500/25 dark:bg-emerald-500/[0.06]">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
              <h4 className="mt-3 text-lg font-semibold text-zinc-950 dark:text-white">
                Demo Request Received
              </h4>
              <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                Thank you, {fullName}. Our solution specialists will reach out to{" "}
                <span className="font-medium text-zinc-950 dark:text-white">{phone}</span> shortly to arrange your tailored walkthrough for{" "}
                <span className="text-violet-700 dark:text-violet-300">{interest}</span>.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setOpen(false)}
                >
                  Return to Website
                </Button>
                <Button variant="violet" size="sm" asChild>
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${companyConfig.name}, I just booked a demo for ${interest} (${companyName}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Fast-track via WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              {error && (
                <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Kasun Perera"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-violet-400"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ceylon Enterprises (Pvt) Ltd"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-violet-400"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Contact Number / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-violet-400"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="director@company.lk"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-violet-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Primary Area of Interest
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 focus:border-violet-500 focus:outline-none dark:border-white/10 dark:bg-[#101018] dark:text-white dark:focus:border-violet-400"
                >
                  <option value="Point of Sale & Retail Management">
                    Point of Sale & Retail Management
                  </option>
                  <option value="ERP & Business Management">
                    ERP & Business Management
                  </option>
                  <option value="Distribution & Wholesale Management">
                    Distribution & Wholesale Management
                  </option>
                  <option value="Custom Enterprise Software">
                    Custom Enterprise Software
                  </option>
                  <option value="Business Automation">Business Automation</option>
                  <option value="Artificial Intelligence Solutions">
                    Artificial Intelligence Solutions
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" />
                  Zero obligation · Confidential consultation
                </span>
                <div className="flex items-center gap-2.5">
                  <Button variant="secondary" size="sm" asChild>
                    <a
                      href={getWhatsAppUrl(
                        `Hello ${companyConfig.name}, I'd like to book a demo for ${interest}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  </Button>
                  <Button type="submit" variant="primary" size="md" disabled={submitting}>
                    {submitting ? "Submitting..." : "Confirm Demo Request"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </DemoModalContext.Provider>
  );
}
