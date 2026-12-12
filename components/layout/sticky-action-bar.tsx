"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useFreeCheck } from "@/components/layout/free-check-modal";
import { useLocaleCurrency } from "@/components/layout/locale-currency-context";
import { useUiState } from "@/components/layout/ui-state";
import { getWhatsAppUrl } from "@/lib/company";
import { sectionIds } from "@/lib/navigation";

export function StickyActionBar() {
  const { t, locale } = useLocaleCurrency();
  const { openFreeCheck, isOpen } = useFreeCheck();
  const { menuOpen } = useUiState();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(sectionIds.top);
    if (hero) {
      const io = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
        rootMargin: "-30% 0px 0px 0px",
      });
      io.observe(hero);
      return () => io.disconnect();
    }
    const onScroll = () => setPastHero(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const show = pastHero && !menuOpen && !isOpen;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="region"
          aria-label={t.stickyBar.aria}
          initial={{ y: "110%" }}
          animate={{ y: 0, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ y: "110%", transition: { duration: 0.16, ease: "easeOut" } }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface-raised/92 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_rgba(27,27,27,0.12)] backdrop-blur-2xl lg:hidden"
        >
          <div className="mx-auto grid max-w-xl grid-cols-2 gap-2.5">
            <button
              suppressHydrationWarning
              type="button"
              onClick={() => openFreeCheck()}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-[#754FBE] px-3 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(139,103,206,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2"
            >
              {t.nav.freeCheck}
            </button>
            <a
              href={getWhatsAppUrl(undefined, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1B1B1B] px-3 text-[14px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 dark:bg-white dark:text-[#1B1B1B]"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              {t.stickyBar.whatsapp}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
