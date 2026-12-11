"use client";

import React, { createContext, useContext, useState } from "react";

/** Shared UI state that several parts of the page react to (e.g. the sticky bar hides while the menu is open). */
interface UiStateValue {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

const UiStateContext = createContext<UiStateValue>({
  menuOpen: false,
  setMenuOpen: () => {},
});

export function UiStateProvider({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <UiStateContext.Provider value={{ menuOpen, setMenuOpen }}>{children}</UiStateContext.Provider>
  );
}

export const useUiState = () => useContext(UiStateContext);
