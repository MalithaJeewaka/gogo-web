import type { Metadata, Viewport } from "next";
import "./globals.css";
import { companyConfig } from "@/lib/company";
import { SiteShell } from "@/components/layout/site-shell";

export const viewport: Viewport = {
  themeColor: "#060609",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${companyConfig.name} — Build Smarter. Grow Faster.`,
    template: `%s | ${companyConfig.name}`,
  },
  description: companyConfig.description,
  keywords: [
    "GOGO Digital Labs",
    "Enterprise Software Sri Lanka",
    "POS Software Sri Lanka",
    "ERP Sri Lanka",
    "AI Solutions Sri Lanka",
    "Web Development Sri Lanka",
    "Branding Sri Lanka",
  ],
  openGraph: {
    title: `${companyConfig.name} — Build Smarter. Grow Faster.`,
    description: companyConfig.description,
    type: "website",
    locale: "en_LK",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#FAFAFC] text-[#18181B] dark:bg-[#060609] dark:text-[#F4F4F6]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
