"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "./AppContext";

export function CookieBanner() {
  const { t } = useApp();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const choice = localStorage.getItem("me_cookie_consent");
      if (!choice) {
        const timer = setTimeout(() => setShow(true), 1600);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore
    }
  }, []);

  const choose = (value: "accepted" | "essential") => {
    try {
      localStorage.setItem("me_cookie_consent", value);
    } catch {
      // ignore
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-4 start-4 end-4 sm:end-auto sm:max-w-md z-[60] rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--surface-ivory)]/95 p-5 shadow-xl backdrop-blur-md"
        >
          <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
            {t("cookie.message")}{" "}
            <Link href="/privacy" className="underline underline-offset-2 text-[var(--ink-primary)]">
              {t("cookie.policy")}
            </Link>
            .
          </p>
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-full bg-[var(--surface-espresso)] px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] transition-colors cursor-pointer"
            >
              {t("cookie.accept")}
            </button>
            <button
              type="button"
              onClick={() => choose("essential")}
              className="rounded-full border border-[var(--line-strong)] px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-primary)] hover:bg-[var(--surface-linen)] transition-colors cursor-pointer"
            >
              {t("cookie.decline")}
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
