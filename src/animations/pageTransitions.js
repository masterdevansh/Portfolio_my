import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Initializes Lenis smooth page scroll behaviors.
 */
export function smoothScroll() {
  if (reduced) return null;
  
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  
  window.lenis = lenis;
  return lenis;
}
