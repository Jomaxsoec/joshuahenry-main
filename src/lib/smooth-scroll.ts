import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenis: Lenis | null = null;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Starts inertia scrolling. Returns a cleanup function. No-op for reduced motion. */
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {};

  const instance = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis = instance;

  let frame = requestAnimationFrame(function raf(time) {
    instance.raf(time);
    frame = requestAnimationFrame(raf);
  });

  return () => {
    cancelAnimationFrame(frame);
    instance.destroy();
    lenis = null;
  };
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}
