"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import Lenis from "lenis";

export function LenisProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | undefined>(undefined);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      lenisRef.current?.destroy();
      lenisRef.current = preference.matches
        ? undefined
        : new Lenis({ autoRaf: true, anchors: true });
    }

    update();
    preference.addEventListener("change", update);

    return () => {
      preference.removeEventListener("change", update);
      lenisRef.current?.destroy();
      lenisRef.current = undefined;
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}
