"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const selectors = [
  ".premium-booking-intro",
  ".amenity",
  ".intro-grid > *",
  ".reason-card",
  ".signature-gallery-heading > *",
  ".signature-gallery-item",
  ".lifestyle-copy",
  ".lifestyle-media",
  ".lifestyle-feature",
  ".faq-item",
  ".booking-section > h2",
  ".booking-section > p",
  ".booking-actions",
  ".footer-brand-block",
  ".footer-links-block",
  ".footer-contact-block",

  // Dedicated page animations
  ".residence-feature",
  ".residence-facility",
  ".residence-space-card",
  ".residence-rate-panel",
  ".contact-method",
  ".contact-note-grid article",
  ".location-information-panel",
  ".inner-cta-layout",
  ".destination-footer-grid > div",
].join(", ");

export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let observer: IntersectionObserver | null = null;

    const animations = new Set<Animation>();
    const revealed = new WeakSet<HTMLElement>();

    function cleanup() {
      observer?.disconnect();
      observer = null;

      animations.forEach((animation) => {
        animation.cancel();
      });

      animations.clear();
    }

    function initialize() {
      cleanup();

      if (
        preference.matches ||
        !("IntersectionObserver" in window) ||
        !("animate" in Element.prototype)
      ) {
        return;
      }

      const elements =
        document.querySelectorAll<HTMLElement>(selectors);

      observer = new IntersectionObserver(
        (entries) => {
          let visibleIndex = 0;

          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const element = entry.target as HTMLElement;

            observer?.unobserve(element);

            if (revealed.has(element)) return;

            revealed.add(element);

            if (element.matches(":focus-within")) return;

            const animation = element.animate(
              [
                {
                  opacity: 0.8,
                  transform: "translateY(14px)",
                },
                {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              ],
              {
                duration: 650,
                delay: Math.min(
                  visibleIndex * 65,
                  195
                ),
                easing:
                  "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "backwards",
              }
            );

            visibleIndex += 1;
            animations.add(animation);

            animation.onfinish = () => {
              animations.delete(animation);
            };

            animation.oncancel = () => {
              animations.delete(animation);
            };
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -20px 0px",
        }
      );

      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();

        if (
          rect.top < window.innerHeight &&
          rect.bottom > 0
        ) {
          revealed.add(element);
          return;
        }

        if (!revealed.has(element)) {
          observer?.observe(element);
        }
      });
    }

    initialize();

    preference.addEventListener("change", initialize);

    return () => {
      preference.removeEventListener("change", initialize);
      cleanup();
    };
  }, [pathname]);

  return null;
}
