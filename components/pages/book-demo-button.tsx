"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useDemoModal } from "@/components/layout/demo-modal-context";

interface BookDemoButtonProps extends Omit<ButtonProps, "onClick"> {
  interest?: string;
  label?: string;
}

export function BookDemoButton({
  interest,
  label = "Book a Free Demo",
  variant = "primary",
  size = "lg",
  ...props
}: BookDemoButtonProps) {
  const { openDemoModal } = useDemoModal();

  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => openDemoModal(interest)}
      {...props}
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </Button>
  );
}
