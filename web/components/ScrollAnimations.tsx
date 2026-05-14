"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Activa `[data-reveal]` al entrar en vista.
 * Solo reintentos por tiempo (sin MutationObserver) para no competir con React en la hidratación.
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => el.classList.add("reveal-visible"));
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("reveal-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px" },
      );

      const scan = () => {
        try {
          document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
            if (el.classList.contains("reveal-visible")) return;
            io.observe(el);
          });
        } catch {
          /* */
        }
      };

      scan();
      const delays = [0, 50, 120, 300, 600, 1200, 2500, 4000];
      const timers = delays.map((ms) => window.setTimeout(scan, ms));
      const failSafe = window.setTimeout(() => {
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          if (!el.classList.contains("reveal-visible")) el.classList.add("reveal-visible");
        });
      }, 5000);

      return () => {
        timers.forEach((id) => window.clearTimeout(id));
        window.clearTimeout(failSafe);
        io.disconnect();
      };
    } catch {
      /* no bloquear la app */
    }
  }, [pathname]);

  return null;
}
