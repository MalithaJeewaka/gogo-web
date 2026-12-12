import { Geist, Geist_Mono, Noto_Sans_Sinhala, Plus_Jakarta_Sans } from "next/font/google";

// Clean UI & body sans.
export const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Geometric display sans that harmonizes with the rounded-geometric GOGO Digital Labs wordmark.
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

// Precision tabular mono for live metrics, clocks, and telemetry badges.
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

// Sinhala text. Its @font-face carries a Sinhala unicode-range, so browsers only
// download it on pages that contain Sinhala (the /si pages and the "සිං" switch).
export const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  variable: "--font-sinhala",
  display: "swap",
  preload: false,
});

export const fontVariables = `${geist.variable} ${jakarta.variable} ${geistMono.variable} ${notoSinhala.variable}`;
