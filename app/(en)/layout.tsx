import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { ThemeScript } from "@/components/layout/theme-script";
import { fontVariables } from "@/lib/fonts";
import { bodyClassName, siteMetadata, siteViewport } from "@/lib/site-metadata";

// English root layout. The Sinhala pages have their own root layout in app/(si)/,
// so each document gets the right lang attribute without reading the URL.

export const viewport: Viewport = siteViewport;
export const metadata: Metadata = siteMetadata;

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontVariables} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads */}
      <body className={bodyClassName} suppressHydrationWarning>
        <SiteShell locale="en">{children}</SiteShell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
