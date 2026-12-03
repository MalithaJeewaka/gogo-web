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
}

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
    const preferredSolution = sanitizeText(raw.preferredSolution, 160);
    const requestType =
      raw.requestType === "demo" ? "demo" : "assessment";

    if (
      !fullName ||
      !companyName ||
      !contactNumber ||
      !email ||
      !biggestChallenge
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields before submitting." },
        { status: 400 }
      );
    }

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business or personal email address." },
        { status: 400 }
      );
    }

    if (contactNumber.replace(/\D/g, "").length < 7) {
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
      email,
      currentMethod,
      biggestChallenge,
      preferredSolution,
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
        message: "Assessment request received securely.",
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
