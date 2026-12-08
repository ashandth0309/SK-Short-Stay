"use client";
import { useEffect } from "react";
import Lenis from "lenis";

export default function CinematicScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(pointer: fine)");
    const header = document.getElementById("site-header");
    const shell = header?.querySelector(".header-shell");
    const root = document.documentElement;
    const clearance = () => Math.ceil(Math.max(0, (shell ?? header)?.getBoundingClientRect().bottom ?? 82)) + 32; // SK-HEIGHT-ANCHOR-V1
    const updateClearance = () => root.style.setProperty("--sk-anchor-clearance", `${clearance()}px`);
    let lenis: Lenis | undefined;
    let observer: MutationObserver | undefined;
    let frame = 0;
    let revision = 0;
    let disposed = false;
    const sync = () => {
      revision++;
      observer?.disconnect();
      lenis?.destroy();
      lenis = undefined;
      if (motion.matches || !pointer.matches) return;
      const engine = new Lenis({
        autoRaf: true, smoothWheel: true, syncTouch: false, lerp: 0.105,
        anchors: false, stopInertiaOnNavigate: false,
        prevent: (node) =>
  node instanceof HTMLElement &&
  (
    !!node.closest("dialog, #mobile-nav, [contenteditable]") ||
    (
      node instanceof HTMLTextAreaElement &&
      node.scrollHeight > node.clientHeight + 1
    )
  ),
      });
      lenis = engine;
      const dialog = document.getElementById("gallery-dialog");
      if (dialog) {
        const syncDialog = () => dialog.hasAttribute("open") ? engine.stop() : engine.start();
        observer = new MutationObserver(syncDialog);
        observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
        syncDialog();
      }
    };
    const headerObserver = typeof ResizeObserver !== "undefined" && (shell ?? header) ? new ResizeObserver(updateClearance) : undefined;
    if (shell ?? header) headerObserver?.observe((shell ?? header)!);
    updateClearance();
    window.addEventListener("resize", updateClearance);
    const destination = (target: HTMLElement) => {
      const max = Math.max(0, root.scrollHeight - window.innerHeight);
      return target.id === "home" ? 0 : Math.min(max, Math.max(0, window.scrollY + target.getBoundingClientRect().top - clearance()));
    };
    const interrupt = () => { revision++; cancelAnimationFrame(frame); };
    const navigate = (target: HTMLElement, immediate = false) => {
      const ticket = ++revision;
      cancelAnimationFrame(frame);
      // Allow the mobile menu, privacy disclosure and font/layout changes to settle.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (disposed || ticket !== revision) return;
          updateClearance();
          const y = destination(target);
          const engine = lenis;
          if (engine) {
            engine.resize();
            engine.scrollTo(y, { immediate: immediate || motion.matches, onComplete: () => {
              if (disposed || ticket !== revision || engine !== lenis) return;
              const corrected = destination(target);
              if (Math.abs(window.scrollY - corrected) > 2) engine.scrollTo(corrected, { immediate: true });
              // Recheck after the final rendered frame, not during user-driven scrolling.
              frame = requestAnimationFrame(() => {
                if (disposed || ticket !== revision || engine !== lenis) return;
                const finalY = destination(target);
                if (Math.abs(window.scrollY - finalY) > 2) engine.scrollTo(finalY, { immediate: true });
              });
            }});
          } else window.scrollTo({ top: y, behavior: immediate || motion.matches ? "instant" : "smooth" });
        });
      });
    };
    const onAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
      let id: string;
      try { id = decodeURIComponent(url.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (target instanceof HTMLDetailsElement) target.open = true;
      if (location.hash !== url.hash) {
        const oldURL = location.href;
        history.pushState(null, "", url.hash);
        window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: location.href }));
      }
      if (event.detail === 0 || id === "main-content") {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
      navigate(target);
    };
    document.addEventListener("click", onAnchor);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    // Native history navigation retains the browser's scroll restoration.
    sync();
    motion.addEventListener("change", sync);
    pointer.addEventListener("change", sync);
    return () => {
      disposed = true; interrupt();
      document.removeEventListener("click", onAnchor);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("resize", updateClearance);
      headerObserver?.disconnect();
      root.style.removeProperty("--sk-anchor-clearance");
      motion.removeEventListener("change", sync);
      pointer.removeEventListener("change", sync);
      observer?.disconnect();
      lenis?.destroy();
    };
  }, []);
  return null;
}
