"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis: Lenis | null = null;

    function initialize() {
      lenis?.destroy();
      lenis = null;

      if (preference.matches) return;

      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        anchors: {
          offset: -100,
        },
      });
    }

    initialize();

    preference.addEventListener("change", initialize);

    return () => {
      preference.removeEventListener("change", initialize);
      lenis?.destroy();
    };
  }, []);

  return null;
}
