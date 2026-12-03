import React from "react";
import { cn } from "@/lib/utils";

interface GogoLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Dual-mode vector lockup faithful to GOGO Digital Labs' official brand marks:
 * - Dark mode: /public/references/Gogo_Logo_Dark_Purple.webp
 * - Light mode: /public/references/Cover.webp (white GO inside purple bubble, dark ink GO & Digital Labs)
 */
export function GogoLogo({ className, size = "md" }: GogoLogoProps) {
  const heights = {
    sm: "h-7",
    md: "h-9",
    lg: "h-12",
  };

  return (
    <div className={cn("inline-flex items-center select-none", className)}>
      <svg
        viewBox="0 0 212 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(heights[size], "w-auto")}
        aria-label="GOGO Digital Labs"
      >
        {/* Purple speech-bubble pill behind first GO */}
        <path
          d="M25 6H75C86.598 6 96 15.402 96 27C96 38.598 86.598 48 75 48H74L79 54L66 48H25C13.402 48 4 38.598 4 27C4 15.402 13.402 6 25 6Z"
          fill="#8A64D6"
        />
        {/* First G (white in light mode, dark in dark mode) */}
        <path
          d="M39.5 27H49.2C49.2 35.1 43.2 40.5 34.4 40.5C25.2 40.5 18.6 34.2 18.6 26C18.6 17.8 25.3 11.5 34.5 11.5C41.2 11.5 46.2 14.7 48.2 19.6L43.5 21.4C42.1 17.8 38.7 15.7 34.5 15.7C28.1 15.7 23.6 20.1 23.6 26C23.6 32.1 28.1 36.3 34.5 36.3C40.1 36.3 43.9 33.4 44.4 29.8H34.8V25.9H39.5V27Z"
          className="fill-white dark:fill-[#0B0B10]"
        />
        {/* First O */}
        <circle
          cx="68.5"
          cy="26"
          r="12.2"
          strokeWidth="4.6"
          className="stroke-white dark:stroke-[#0B0B10]"
        />
        {/* Second G (dark in light mode, white in dark mode) */}
        <path
          d="M122.5 27H132.2C132.2 35.1 126.2 40.5 117.4 40.5C108.2 40.5 101.6 34.2 101.6 26C101.6 17.8 108.3 11.5 117.5 11.5C124.2 11.5 129.2 14.7 131.2 19.6L126.5 21.4C125.1 17.8 121.7 15.7 117.5 15.7C111.1 15.7 106.6 20.1 106.6 26C106.6 32.1 111.1 36.3 117.5 36.3C123.1 36.3 126.9 33.4 127.4 29.8H117.8V25.9H122.5V27Z"
          className="fill-[#0B0B10] dark:fill-[#F4F4F6]"
        />
        {/* Second O */}
        <circle
          cx="151.5"
          cy="26"
          r="12.2"
          strokeWidth="4.6"
          className="stroke-[#0B0B10] dark:stroke-[#F4F4F6]"
        />
        {/* Digital Labs subtitle */}
        <text
          x="102"
          y="57"
          fontFamily="var(--font-geist-sans), system-ui, sans-serif"
          fontSize="12.5"
          fontWeight="600"
          letterSpacing="0.02em"
          className="fill-[#18181B] dark:fill-[#E4E4E7]"
        >
          Digital Labs
        </text>
        {/* Signature triple dots */}
        <circle cx="182" cy="53" r="4.2" fill="#8A64D6" />
        <circle cx="189.5" cy="53" r="4.2" fill="#F97316" />
        <circle cx="197" cy="53" r="4.2" fill="#FACC15" />
      </svg>
    </div>
  );
}
