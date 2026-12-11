import { companyConfig } from "@/lib/company";
import { openRoles } from "@/lib/careers";

/** JobPosting structured data, one per open role. Renders nothing while there are no roles. */
export function CareersJsonLd() {
  if (openRoles.length === 0) return null;
  const postings = openRoles.map((role) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: [role.summary, ...role.youWill, ...role.youHave].join(" "),
    ...(role.datePosted ? { datePosted: role.datePosted } : {}),
    employmentType: role.type.toUpperCase().replace("-", "_"),
    hiringOrganization: { "@type": "Organization", name: companyConfig.name },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressCountry: "LK", addressLocality: role.location },
    },
  }));
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(postings).replace(/</g, "\\u003c") }}
    />
  );
}
