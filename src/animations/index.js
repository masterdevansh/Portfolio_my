import { ScrollTrigger } from "gsap/ScrollTrigger";
import { smoothScroll } from "./pageTransitions.js";
import { navigation, initNavUnderline } from "./navigationAnimations.js";
import { magnetic, projectCardsHover } from "./cardAnimations.js";
import { reveals, animateMetrics, initProgressBar } from "./scrollAnimations.js";
import { hero } from "./heroAnimation.js";
import { loader } from "./loaderAnimation.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Orchestrates and triggers all UI motions, loaders, scroll effects and cursors.
 */
export function initMotion() {
  smoothScroll();
  navigation();
  initNavUnderline();
  magnetic();
  projectCardsHover();
  animateMetrics();
  initProgressBar();
  if (!reduced) reveals();
  loader();
  ScrollTrigger.refresh();
}

