import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { ThemeScript } from "@/components/layout/theme-script";
import { fontVariables } from "@/lib/fonts";
import { bodyClassName, siteMetadataSi, siteViewport } from "@/lib/site-metadata";

// Sinhala root layout for /si and everything under it.

export const viewport: Viewport = siteViewport;
export const metadata: Metadata = siteMetadataSi;

export default function SinhalaRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="si"
      className={`${fontVariables} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads */}
      <body className={bodyClassName} suppressHydrationWarning>
        <SiteShell locale="si">{children}</SiteShell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
