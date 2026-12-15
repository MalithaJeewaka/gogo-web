"use client";

import React from "react";
import { Mail, Phone } from "@/components/ui/icons";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { companyConfig, getMailtoUrl, getWhatsAppUrl } from "@/lib/company";
import { cn } from "@/lib/utils";

/**
 * Tappable contact details. Numbers never wrap mid-way, and on touch screens
 * each link is at least 44px tall.
 */
const base =
  "inline-flex min-h-6 items-center gap-2 whitespace-nowrap rounded-md transition-colors pointer-coarse:min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple";

interface ContactLinkProps {
  className?: string;
  iconClassName?: string;
  showIcon?: boolean;
  children?: React.ReactNode;
}

export function WhatsAppLink({
  className,
  iconClassName,
  showIcon = true,
  children,
  message,
}: ContactLinkProps & { message?: string }) {
  const { t, locale } = useLocaleCurrency();
  return (
    <a
      href={getWhatsAppUrl(message, locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={children ? undefined : `${t.contact.whatsappAria}: ${companyConfig.contact.whatsappDisplay}`}
      className={cn(base, className)}
    >
      {showIcon && <WhatsAppIcon className={cn("h-4 w-4 shrink-0", iconClassName)} />}
      {children ?? companyConfig.contact.whatsappDisplay}
    </a>
  );
}

export function PhoneLink({ className, iconClassName, showIcon = true, children }: ContactLinkProps) {
  const { t } = useLocaleCurrency();
  return (
    <a
      href={companyConfig.contact.phoneHref}
      aria-label={children ? undefined : `${t.contact.callAria}: ${companyConfig.contact.phone}`}
      className={cn(base, className)}
    >
      {showIcon && <Phone className={cn("h-4 w-4 shrink-0", iconClassName)} aria-hidden="true" />}
      {children ?? companyConfig.contact.phone}
    </a>
  );
}

export function EmailLink({
  className,
  iconClassName,
  showIcon = true,
  children,
  subject,
}: ContactLinkProps & { subject?: string }) {
  return (
    <a href={getMailtoUrl(subject)} className={cn(base, "whitespace-normal break-all", className)}>
      {showIcon && <Mail className={cn("h-4 w-4 shrink-0", iconClassName)} aria-hidden="true" />}
      {children ?? companyConfig.contact.email}
    </a>
  );
}
