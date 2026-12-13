import type { Locale } from "@/lib/i18n";

export const companyConfig = {
  name: "GOGO Digital Labs",
  shortName: "GOGO",
  tagline: "Build smarter. Grow faster.",
  description:
    "GOGO Digital Labs builds AI automation, custom software, websites, digital marketing and branding that help businesses save time and win more customers. Based in Sri Lanka, working with businesses worldwide.",
  location: "Sri Lanka",
  contact: {
    email: "gogodigitallabs@gmail.com",
    phone: "+94 74 354 8826",
    phoneHref: "tel:+94743548826",
    whatsappNumber: "94743548826",
    whatsappDisplay: "+94 74 354 8826",
    whatsappPrefill: {
      en: "Hello GOGO, I'd like a free business check for my business.",
      si: "ආයුබෝවන් GOGO, මගේ ව්‍යාපාරයට නොමිලේ ව්‍යාපාර පරීක්ෂාවක් ලබාගන්න කැමතියි.",
    },
  },
  social: {
    facebook: "https://facebook.com/gogodigitallabs",
    instagram: "https://instagram.com/gogodigitallabs",
    linkedin: "https://linkedin.com/company/gogo-digital-labs",
  },
  legal: {
    lastUpdated: "December 2026",
    copyrightYear: 2026,
  },
} as const;

/** wa.me link; the prefilled message follows the visitor's locale unless one is given. */
export function getWhatsAppUrl(customMessage?: string, locale: Locale = "en"): string {
  const message = encodeURIComponent(
    customMessage ?? companyConfig.contact.whatsappPrefill[locale]
  );
  return `https://wa.me/${companyConfig.contact.whatsappNumber}?text=${message}`;
}

export function getMailtoUrl(subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${companyConfig.contact.email}${query}`;
}
