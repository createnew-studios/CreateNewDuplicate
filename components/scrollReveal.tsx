"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Explicit opt-in keeps the hero and other existing animations independent.
// Content remains visible without JavaScript.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.dataset.revealState = "entered";
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0 }
    );

    for (const element of elements) {
      // The Works page opts in to entrances for its initially visible content.
      // All other pages keep the existing behavior at hydration and hash jumps.
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        if (rect.bottom > 0 && element.hasAttribute("data-reveal-on-load")) {
          element.dataset.revealState = "entered";
        }
        continue;
      }
      element.dataset.revealState = "pending";
      observer.observe(element);
    }

    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      for (const element of elements) {
        if (element.contains(event.target) && element.dataset.revealState) {
          element.dataset.revealState = "seen";
          observer.unobserve(element);
        }
      }
    };

    const finishReveal = (event: AnimationEvent) => {
      if (event.animationName === "studio-reveal" && event.target instanceof HTMLElement) {
        event.target.dataset.revealState = "seen";
      }
    };

    const showAll = () => {
      if (!preference.matches) return;
      observer.disconnect();
      for (const element of elements) delete element.dataset.revealState;
    };

    document.addEventListener("focusin", revealFocused);
    document.addEventListener("animationend", finishReveal);
    preference.addEventListener("change", showAll);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", revealFocused);
      document.removeEventListener("animationend", finishReveal);
      preference.removeEventListener("change", showAll);
      for (const element of elements) delete element.dataset.revealState;
    };
  }, [pathname]);

  return null;
}
