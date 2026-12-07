export type CurrencyCode = "LKR" | "USD";

// Illustrative conversion rate for international USD display
const LKR_PER_USD = 300;

export function detectVisitorCurrency(): CurrencyCode {
  if (typeof window === "undefined") return "LKR";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const langs = navigator.languages?.length
      ? navigator.languages
      : [navigator.language || ""];
    const isSriLanka =
      tz === "Asia/Colombo" ||
      langs.some((l) => /(-LK|^si\b|^ta-LK\b)/i.test(l));
    return isSriLanka ? "LKR" : "USD";
  } catch {
    return "LKR";
  }
}

export function convertFromLkr(amountLkr: number, currency: CurrencyCode): number {
  if (currency === "LKR") return amountLkr;
  return amountLkr / LKR_PER_USD;
}

export function formatMoney(
  amountLkr: number,
  currency: CurrencyCode,
  compact = false
): string {
  const val = convertFromLkr(amountLkr, currency);
  if (currency === "LKR") {
    if (compact && Math.abs(val) >= 1_000_000) {
      return `Rs. ${(val / 1_000_000).toFixed(2)}M`;
    }
    return `Rs. ${Math.round(val).toLocaleString("en-LK")}`;
  }
  if (compact && Math.abs(val) >= 1_000_000) {
    return `$${(val / 1_000_000).toFixed(2)}M`;
  }
  return `$${Math.round(val).toLocaleString("en-US")}`;
}
