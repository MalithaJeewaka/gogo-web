"use client";

import React, { createContext, useCallback, useContext, useLayoutEffect, useSyncExternalStore } from "react";

export type ThemeMode = "dark" | "light";

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "gogo-theme";
const THEME_EVENT = "gogo-theme-change";

function readStoredTheme(): ThemeMode | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.style.colorScheme = mode;
}

// The source of truth is the class on <html>, set before paint by ThemeScript.
function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

const getSnapshot = (): ThemeMode =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

// The server can't know the visitor's theme. Anything theme-dependent in JS
// re-renders after hydration; colours themselves come from CSS (dark: variants).
const getServerSnapshot = (): ThemeMode => "dark";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // React's dev-mode remount resets <html> attributes; re-apply before paint.
  useLayoutEffect(() => {
    const stored = readStoredTheme();
    const mode =
      stored ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    if (getSnapshot() !== mode) {
      applyTheme(mode);
      window.dispatchEvent(new Event(THEME_EVENT));
    }
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the class still applies.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(
    () => setTheme(getSnapshot() === "dark" ? "light" : "dark"),
    [setTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
