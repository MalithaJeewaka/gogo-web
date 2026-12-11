import { NextRequest, NextResponse } from "next/server";

interface AssessmentPayload {
  requestType?: string;
  fullName?: string;
  companyName?: string;
  industry?: string;
  contactNumber?: string;
  email?: string;
  currentMethod?: string;
  biggestChallenge?: string;
  preferredSolution?: string;
  /** "What do you need help with?" choices (see NeedKey in lib/i18n.ts). */
  needs?: unknown;
  /** Older single-choice field, still accepted. */
  need?: string;
  /** ISO country of the phone number's calling code, e.g. "LK". */
  country?: string;
  locale?: string;
}

const NEED_VALUES = new Set(["presence", "ai", "website", "software", "branding", "unsure"]);
const REQUEST_TYPES = new Set(["free-check", "assessment"]);

function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const raw = (await request.json()) as AssessmentPayload;

    const fullName = sanitizeText(raw.fullName, 120);
    const companyName = sanitizeText(raw.companyName, 160);
    const industry = sanitizeText(raw.industry, 120);
    const contactNumber = sanitizeText(raw.contactNumber, 40);
    const email = sanitizeText(raw.email, 160);
    const currentMethod = sanitizeText(raw.currentMethod, 160);
    const biggestChallenge = sanitizeText(raw.biggestChallenge, 1500);
    const preferredSolution = sanitizeText(raw.preferredSolution, 300);
    const requestType =
      typeof raw.requestType === "string" && REQUEST_TYPES.has(raw.requestType)
        ? raw.requestType
        : "free-check";
    const requested = Array.isArray(raw.needs) ? raw.needs : raw.need ? [raw.need] : [];
    const needs = [
      ...new Set(requested.filter((n): n is string => typeof n === "string" && NEED_VALUES.has(n))),
    ];
    if (!needs.length) needs.push("unsure");
    const country =
      typeof raw.country === "string" && /^[A-Z]{2}$/.test(raw.country) ? raw.country : "";
    const locale = raw.locale === "si" ? "si" : "en";

    // Only a name and a way to call back are required. Email is optional.
    if (!fullName || !contactNumber) {
      return NextResponse.json(
        { error: "Please add your name and a phone number so we can reach you." },
        { status: 400 }
      );
    }

    if (email && !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business or personal email address." },
        { status: 400 }
      );
    }

    const phoneDigits = contactNumber.replace(/\D/g, "").length;
    if (phoneDigits < 7 || phoneDigits > 15) {
      return NextResponse.json(
        { error: "Please provide a valid contact or WhatsApp number." },
        { status: 400 }
      );
    }

    const referenceId = `GOGO-${Date.now().toString(36).toUpperCase()}`;

    // Structured intake log (ready to pipe to CRM, webhook, or email provider via env config)
    const submissionRecord = {
      referenceId,
      requestType,
      receivedAt: new Date().toISOString(),
      fullName,
      companyName,
      industry,
      contactNumber,
      country,
      email,
      currentMethod,
      biggestChallenge,
      preferredSolution,
      needs,
      locale,
    };

    if (process.env.ASSESSMENT_WEBHOOK_URL) {
      await fetch(process.env.ASSESSMENT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionRecord),
      }).catch(() => {
        // Do not fail user acknowledgment if optional external webhook is unreachable
      });
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Request received.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
