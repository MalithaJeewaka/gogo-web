import type { Metadata, Viewport } from "next";
import "./globals.css";
import { companyConfig } from "@/lib/company";
import { SiteShell } from "@/components/layout/site-shell";

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${companyConfig.name} — Engineering Intelligent Businesses`,
    template: `%s | ${companyConfig.name}`,
  },
  description: companyConfig.description,
  keywords: [
    "GOGO Digital Labs",
    "Enterprise Software Sri Lanka",
    "POS Software Sri Lanka",
    "ERP Sri Lanka",
    "Business Automation",
    "Artificial Intelligence Solutions",
    "Digital Transformation",
  ],
  openGraph: {
    title: `${companyConfig.name} — Engineering Intelligent Businesses`,
    description: companyConfig.description,
    type: "website",
    locale: "en_LK",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="dark h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B0B10] dark:bg-[#050507] dark:text-[#F4F4F6] selection:bg-violet-500/30">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
