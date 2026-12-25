"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

/** Resets the window to the top whenever a new page mounts.
 *  Because <PageTransition> uses AnimatePresence mode="wait", the new page is
 *  mounted only AFTER the previous one finishes its exit animation. By then the
 *  App Router's own scroll-to-top has already run (against the still-present old
 *  page) and is lost — so navigations, especially via the mobile menu, could
 *  land mid-page or at the very bottom. This effect runs exactly at the new
 *  page's mount. `behavior: "instant"` overrides the global `scroll-behavior:
 *  smooth` so there's no visible scroll animation. */
function ScrollToTop() {
  useEffect(() => {
    // A link like /crm#crm-pricing must land on its section, not at the top.
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    // Fonts, images and late blocks above move the target while the page loads:
    // keep it in place until the page settles or the visitor scrolls.
    const align = () => target.scrollIntoView({ behavior: "instant" });
    const observer = new ResizeObserver(align);
    observer.observe(document.body);
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
    const timer = window.setTimeout(stop, 3000);
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    align();
    return stop;
  }, []);
  return null;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <ScrollToTop />
        {children}
      </motion.main>
    </AnimatePresence>
  );
}
