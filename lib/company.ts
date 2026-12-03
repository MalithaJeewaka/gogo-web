export const companyConfig = {
  name: "GOGO Digital Labs",
  shortName: "GOGO",
  tagline: "Engineering Intelligent Businesses.",
  description:
    "A Sri Lankan technology company engineering advanced business software, enterprise platforms, intelligent automation, and digital transformation systems.",
  location: "Colombo, Sri Lanka",
  contact: {
    email: "hello@gogodigitallabs.com",
    phone: "+94 77 000 0000",
    whatsappNumber: "94770000000",
    whatsappDisplay: "+94 77 000 0000",
    whatsappPrefill:
      "Hello GOGO Digital Labs, I would like to discuss a software solution or book a free business demonstration.",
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

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? companyConfig.contact.whatsappPrefill
  );
  return `https://wa.me/${companyConfig.contact.whatsappNumber}?text=${message}`;
}
