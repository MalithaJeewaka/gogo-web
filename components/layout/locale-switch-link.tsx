"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { homeHref, switchLocaleHref } from "@/lib/navigation";

type LinkProps = Omit<React.ComponentProps<typeof Link>, "href">;

function PathAwareLink({ target, ...props }: LinkProps & { target: Locale }) {
  const pathname = usePathname();
  return <Link href={switchLocaleHref(pathname, target)} {...props} />;
}

/**
 * Link to the same page in the other language. Reading the URL can suspend on
 * routes with unknown params, so the fallback links to that language's home page.
 */
export function LocaleSwitchLink({ target, ...props }: LinkProps & { target: Locale }) {
  return (
    <Suspense fallback={<Link href={homeHref(target)} {...props} />}>
      <PathAwareLink target={target} {...props} />
    </Suspense>
  );
}
