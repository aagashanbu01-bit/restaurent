"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsapPlugins(): void {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Shared luxury easing curves for consistent tactile motion across GSAP & Framer Motion.
 */
export const MOTION_EASE = {
  editorial: [0.22, 1, 0.36, 1] as const,
  gentle: [0.16, 1, 0.3, 1] as const,
  gsapEditorial: "power3.out",
  gsapSmooth: "power2.out",
};

/**
 * Initializes scroll-triggered reveals inside a given container element.
 * Always cleans up safely via gsap.context().
 */
export function initSectionReveals(container: HTMLElement | null): () => void {
  if (!container || prefersReducedMotion()) return () => {};
  registerGsapPlugins();

  const ctx = gsap.context(() => {
    const items = container.querySelectorAll<HTMLElement>("[data-reveal]");
    items.forEach((el) => {
      const delay = Math.min(Number(el.dataset.revealDelay ?? "0"), 0.18);
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          delay,
          clearProps: "transform",
          ease: MOTION_EASE.gsapEditorial,
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        }
      );
    });

    const images = container.querySelectorAll<HTMLElement>("[data-parallax]");
    images.forEach((el) => {
      const amount = Number(el.dataset.parallax ?? "28");
      gsap.fromTo(
        el,
        { y: -amount },
        {
          y: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    });
  }, container);

  return () => ctx.revert();
}
