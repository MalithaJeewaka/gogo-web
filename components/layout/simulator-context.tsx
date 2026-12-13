"use client";

import React, { createContext, useContext, useState } from "react";
import type { ServiceKey } from "@/lib/i18n";

export type { ServiceKey };

interface SimulatorContextValue {
  activeService: ServiceKey;
  setActiveService: (service: ServiceKey) => void;
  jumpToService: (service: ServiceKey) => void;
}

const SimulatorContext = createContext<SimulatorContextValue>({
  activeService: "ai",
  setActiveService: () => {},
  jumpToService: () => {},
});

export function useSimulator() {
  return useContext(SimulatorContext);
}

export function SimulatorProvider({ children }: { children: React.ReactNode }) {
  const [activeService, setActiveService] = useState<ServiceKey>("ai");

  const jumpToService = (service: ServiceKey) => {
    setActiveService(service);
    if (typeof document !== "undefined") {
      document
        .getElementById("before-after")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <SimulatorContext.Provider
      value={{ activeService, setActiveService, jumpToService }}
    >
      {children}
    </SimulatorContext.Provider>
  );
}
