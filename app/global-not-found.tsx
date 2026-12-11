import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { GogoLogo } from "@/components/ui/gogo-logo";
import { bodyClassName, siteMetadataBase } from "@/lib/site-metadata";
import { fontVariables } from "@/lib/fonts";

// Shown for URLs that match no route. The site has two root layouts (English and
// Sinhala), so this page brings its own <html>.

export const metadata: Metadata = {
  metadataBase: siteMetadataBase,
  title: "Page not found | GOGO Digital Labs",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${fontVariables} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={bodyClassName} suppressHydrationWarning>
        <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
          <GogoLogo size="md" surface="light" />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            We couldn&apos;t find that page
          </h1>
          <p className="text-base text-zinc-600" lang="si">
            ඔබ සොයන පිටුව හමු නොවුණා.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center rounded-full bg-[#18181B] px-6 text-[15px] font-semibold text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C67CE]"
            >
              Go to the home page
            </Link>
            <Link
              href="/si"
              lang="si"
              className="inline-flex min-h-12 items-center rounded-full border border-zinc-300 bg-white px-6 text-[15px] font-semibold text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C67CE]"
            >
              මුල් පිටුවට යන්න
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
