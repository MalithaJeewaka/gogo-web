"use client";

import React from "react";
import { ArrowRight } from "@/components/ui/icons";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import type { NeedKey } from "@/lib/i18n";

interface FreeCheckButtonProps extends Omit<ButtonProps, "onClick"> {
  need?: NeedKey;
  /** Defaults to "Get a free business check" in the visitor's language. */
  label?: string;
}

export function FreeCheckButton({
  need,
  label,
  variant = "primary",
  size = "lg",
  ...props
}: FreeCheckButtonProps) {
  const { openFreeCheck } = useFreeCheck();
  const { t } = useLocaleCurrency();

  return (
    <Button variant={variant} size={size} onClick={() => openFreeCheck(need)} {...props}>
      {label ?? t.freeCheck.button}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Button>
  );
}
