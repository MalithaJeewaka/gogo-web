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
            <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#8C67CE]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#6F48B5]">
              Private Walkthrough
            </div>
            <DialogTitle className="text-2xl">Book a Free Live Demo</DialogTitle>
            <DialogDescription>
              Schedule a tailored walkthrough with our Sri Lankan engineering team.
            </DialogDescription>
          </DialogHeader>

          {submitted ? (
            <div className="mt-4 rounded-2xl bg-[#15AD41]/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#15AD41]" />
              <h4 className="mt-3 text-lg font-semibold text-[#18181B]">
                Demo Request Received
              </h4>
              <p className="mt-2 text-sm text-zinc-700">
                Thank you, {fullName}. We will contact{" "}
                <span className="font-semibold text-[#18181B]">{phone}</span> shortly regarding{" "}
                <span className="font-medium text-[#8C67CE]">{interest}</span>.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
                  Close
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
                    Fast-track on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              {error && (
                <div className="rounded-xl bg-[#FC5A78]/12 px-4 py-3 text-xs text-[#D93654]">
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Kasun Perera"
                    className="w-full rounded-xl bg-[#F7F7FA] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8C67CE]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ceylon Enterprises"
                    className="w-full rounded-xl bg-[#F7F7FA] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8C67CE]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                    WhatsApp / Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className="w-full rounded-xl bg-[#F7F7FA] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8C67CE]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="director@company.lk"
                    className="w-full rounded-xl bg-[#F7F7FA] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8C67CE]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                  Primary Area of Interest
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-xl bg-[#F7F7FA] px-3.5 py-2.5 text-sm text-[#18181B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8C67CE]"
                >
                  <option value="Point of Sale & Retail Management">
                    Point of Sale &amp; Retail Management
                  </option>
                  <option value="ERP & Business Management">
                    ERP &amp; Business Management
                  </option>
                  <option value="Distribution & Wholesale Management">
                    Distribution &amp; Wholesale Management
                  </option>
                  <option value="Web Development & Digital Platforms">
                    Web Development &amp; Digital Platforms
                  </option>
                  <option value="Artificial Intelligence Solutions">
                    Artificial Intelligence Solutions
                  </option>
                  <option value="Branding & Visual Identity">
                    Branding &amp; Visual Identity
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#8C67CE]" />
                  Zero obligation · Confidential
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
                    {submitting ? "Submitting..." : "Confirm Demo"}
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
