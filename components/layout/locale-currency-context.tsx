"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";
import {
  type CurrencyCode,
  detectVisitorCurrency,
  formatMoney,
} from "@/lib/currency";
import { dictionaries, type Dictionary, type Locale } from "@/lib/i18n";

const CURRENCY_STORAGE_KEY = "gogo-currency";
const CURRENCY_EVENT = "gogo-currency-change";

interface LocaleCurrencyContextValue {
  locale: Locale;
  t: Dictionary;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  toggleCurrency: () => void;
  formatAmount: (amountLkr: number, compact?: boolean) => string;
}

const LocaleCurrencyContext = createContext<LocaleCurrencyContextValue>({
  locale: "en",
  t: dictionaries.en,
  currency: "LKR",
  setCurrency: () => {},
  toggleCurrency: () => {},
  formatAmount: (v) => `Rs. ${Math.round(v).toLocaleString("en-LK")}`,
});

export function useLocaleCurrency() {
  return useContext(LocaleCurrencyContext);
}

function subscribeCurrency(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CURRENCY_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CURRENCY_EVENT, callback);
  };
}

function getCurrencySnapshot(): CurrencyCode {
  try {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (saved === "LKR" || saved === "USD") return saved;
  } catch {
    // Ignore storage access errors
  }
  return detectVisitorCurrency();
}

function getServerCurrencySnapshot(): CurrencyCode {
  return "LKR";
}

/**
 * The locale comes from the root layout (app/(en) or app/(si)), not from the URL,
 * so pages with unknown dynamic params can still be prerendered.
 */
export function LocaleCurrencyProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = dictionaries[locale];

  const currency = useSyncExternalStore(
    subscribeCurrency,
    getCurrencySnapshot,
    getServerCurrencySnapshot
  );

  const setCurrency = useCallback((next: CurrencyCode) => {
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(CURRENCY_EVENT));
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrency(currency === "LKR" ? "USD" : "LKR");
  }, [currency, setCurrency]);

  const formatAmount = useCallback(
    (amountLkr: number, compact = false) =>
      formatMoney(amountLkr, currency, compact),
    [currency]
  );

  return (
    <LocaleCurrencyContext.Provider
      value={{
        locale,
        t,
        currency,
        setCurrency,
        toggleCurrency,
        formatAmount,
      }}
    >
      {children}
    </LocaleCurrencyContext.Provider>
  );
}
