"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function SiteFrame({
  children,
  header,
  footer,
}: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = mainRef.current;
      if (!root) return;

      const sections = root.querySelectorAll<HTMLElement>("section:not(.hero)");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) return;

        const headings = section.querySelectorAll<HTMLElement>("h2, h3");
        const copy = section.querySelectorAll<HTMLElement>("p:not(.eyebrow)");

        gsap.from(section, {
          opacity: 0,
          y: 22,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: section, start: "top 90%", once: true },
        });

        if (headings.length) {
          gsap.from(headings, {
            opacity: 0,
            y: 14,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }

        if (copy.length) {
          gsap.from(copy, {
            opacity: 0,
            y: 12,
            duration: 0.45,
            stagger: 0.04,
            delay: 0.06,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }
      });

      ScrollTrigger.refresh();
    });
    return () => media.revert();
  }, { scope: mainRef, dependencies: [pathname] });

  return (
    <>
      {header}
      <main ref={mainRef} className={pathname === "/" ? "homepage" : undefined}>
        {children}
      </main>
      {footer}
    </>
  );
}
