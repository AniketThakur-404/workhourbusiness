"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function BrandMain({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = scope.current;
      if (!root) return;

      const sections = root.querySelectorAll<HTMLElement>("section");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const alreadyVisible = rect.top < window.innerHeight * 0.92;

        const headings = section.querySelectorAll<HTMLElement>("h2, h3");
        const copy = section.querySelectorAll<HTMLElement>("p, .eyebrow");
        const items = section.querySelectorAll<HTMLElement>("li, dl > div, article");

        if (alreadyVisible) {
          gsap.from(section, {
            opacity: 0,
            y: 18,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "opacity,transform",
          });
          return;
        }

        gsap.from(section, {
          opacity: 0,
          y: 24,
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
            duration: 0.5,
            stagger: 0.04,
            delay: 0.06,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }

        if (items.length) {
          gsap.from(items, {
            opacity: 0,
            y: 14,
            duration: 0.45,
            stagger: 0.04,
            delay: 0.08,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }
      });

      ScrollTrigger.refresh();
    });
    return () => media.revert();
  }, { scope });

  return <main ref={scope} id="company-main" tabIndex={-1}>{children}</main>;
}
