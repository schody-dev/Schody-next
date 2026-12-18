"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const HASH_ROUTES: Record<string, string> = {
  "#wydarzenia": "/wydarzenia",
  "#menu": "/menu",
  "#rezerwacja": "/rezerwacja",
  "#kontakt": "/kontakt",
};

/**
 * Efekty klienckie wspólnego layoutu:
 * - stare anchory (/#menu, /?admin#menu) przekierowuje na podstrony,
 * - reveal scen przez IntersectionObserver (treść widoczna bez JS).
 */
export function ClientFx() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname === "/") {
      const target = HASH_ROUTES[window.location.hash];
      if (target) {
        router.replace(`${target}${window.location.search}`);
        return;
      }
      if (new URLSearchParams(window.location.search).has("admin")) {
        router.replace(`/menu${window.location.search}`);
        return;
      }
    }
  }, [pathname, router]);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;
    root.dataset.reveal = "ready";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const watch = () =>
      document
        .querySelectorAll("[data-reveal]:not(.is-visible)")
        .forEach((el) => observer.observe(el));
    watch();
    const timer = window.setTimeout(watch, 350);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
