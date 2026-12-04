"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { store } from "../lib/store";

// Lenis smooth scroll -> store.target (0-1). Scene eases store.smooth toward it each frame.
export default function useScrollProgress() {
  useEffect(() => {
    store.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ lerp: store.reduced ? 1 : 0.08, smoothWheel: true });
    store.lenis = lenis;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      store.target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    lenis.on("scroll", update); update();
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); store.lenis = null; };
  }, []);
}
