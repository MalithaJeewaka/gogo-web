import type { Metadata, Viewport } from "next";
import { companyConfig } from "@/lib/company";

/**
 * Shared by the English and Sinhala root layouts. Plain wording only: no product
 * or industry keywords while those pages are hidden (lib/features.ts).
 * Share images use absolute URLs on the official domain (see siteUrl below).
 */
export const siteViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#060609" },
  ],
  width: "device-width",
  initialScale: 1,
};

// The official domain (company overview, section 8.1). Set NEXT_PUBLIC_SITE_URL to
// override it, e.g. on a preview deployment.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://gogodigitallabs.com";
export const siteMetadataBase = new URL(siteUrl);

const title = `${companyConfig.name} | AI, software, websites, marketing and branding`;

export const siteMetadata: Metadata = {
  metadataBase: siteMetadataBase,
  title: {
    default: title,
    template: `%s | ${companyConfig.name}`,
  },
  description: companyConfig.description,
  keywords: [
    "GOGO Digital Labs",
    "AI automation agency",
    "AI chatbots and agents",
    "custom software development",
    "website and e-commerce development",
    "social media management",
    "branding agency Sri Lanka",
  ],
  openGraph: {
    title,
    description: companyConfig.description,
    type: "website",
    locale: "en_LK",
    siteName: companyConfig.name,
  },
};

export const siteMetadataSi: Metadata = {
  ...siteMetadata,
  title: {
    default: `${companyConfig.name} | AI, මෘදුකාංග, වෙබ් අඩවි, අලෙවිකරණය සහ සන්නාමකරණය`,
    template: `%s | ${companyConfig.name}`,
  },
  description:
    "ඔබේ කණ්ඩායමේ කාලය ඉතිරි කර වැඩි පාරිභෝගිකයන් දිනාගැනීමට උදව් වන AI ස්වයංක්‍රීයකරණය, විශේෂිත මෘදුකාංග, වෙබ් අඩවි, ඩිජිටල් අලෙවිකරණය සහ සන්නාමකරණය. GOGO Digital Labs, ශ්‍රී ලංකාවේ සිට ලොව පුරා.",
  openGraph: {
    ...siteMetadata.openGraph,
    locale: "si_LK",
  },
};

export const bodyClassName = "min-h-full flex flex-col bg-surface text-ink";
