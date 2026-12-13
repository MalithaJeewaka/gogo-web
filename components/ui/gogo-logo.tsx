import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface GogoLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  /**
   * "auto" follows the site theme (both images render; CSS shows one, so there's
   * no wrong-logo flash before hydration). "light" / "dark" force one image for
   * backgrounds that don't change with the theme.
   */
  surface?: "auto" | "light" | "dark";
  /** Load immediately (navbar). */
  eager?: boolean;
}

// Trimmed exports of the client's files in assets/brand-source/ (see public/brand/)
const LOGO_ON_LIGHT = { src: "/brand/gogo-logo-on-light.webp", width: 640, height: 241 };
const LOGO_ON_DARK = { src: "/brand/gogo-logo-on-dark.webp", width: 640, height: 243 };

const heights = {
  sm: "h-7 sm:h-8", // navbar: 28px phones, 32px desktop
  md: "h-10", // footer
  lg: "h-12",
};

export function GogoLogo({ className, size = "md", surface = "auto", eager = false }: GogoLogoProps) {
  const imgClass = cn(heights[size], "w-auto select-none");
  const loading = eager ? "eager" : undefined;

  return (
    <span className={cn("inline-flex items-center", className)}>
      {surface !== "dark" && (
        <Image
          {...LOGO_ON_LIGHT}
          alt="GOGO Digital Labs"
          unoptimized
          loading={loading}
          draggable={false}
          className={cn(imgClass, surface === "auto" && "block dark:hidden")}
        />
      )}
      {surface !== "light" && (
        <Image
          {...LOGO_ON_DARK}
          // The hidden twin is display:none, so screen readers only ever meet one of the two
          alt="GOGO Digital Labs"
          unoptimized
          loading={loading}
          draggable={false}
          className={cn(imgClass, surface === "auto" && "hidden dark:block")}
        />
      )}
    </span>
  );
}
