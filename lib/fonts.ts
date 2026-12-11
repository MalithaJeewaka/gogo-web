import { Geist, Noto_Sans_Sinhala } from "next/font/google";

// Latin text. Exposed as --font-geist and wired to --font-sans in globals.css.
export const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Sinhala text. Its @font-face carries a Sinhala unicode-range, so browsers only
// download it on pages that contain Sinhala (the /si pages and the "සිං" switch).
export const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  variable: "--font-sinhala",
  display: "swap",
  preload: false,
});

export const fontVariables = `${geist.variable} ${notoSinhala.variable}`;
