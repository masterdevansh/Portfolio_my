import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Attaches scroll triggers to slide-reveal blocks.
 */
export function reveals() {
  if (reduced) return;
  
  document.querySelectorAll(".reveal:not(.hero-title .reveal):not(.page-hero .reveal)").forEach(element => {
    gsap.fromTo(element, 
      { y: 32, opacity: 0 }, 
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: "power3.out", 
        clearProps: "transform,opacity", 
        scrollTrigger: { 
          trigger: element, 
          start: "top 88%", 
          once: true 
        } 
      }
    );
  });

  document.querySelectorAll(".project-card, .case-row").forEach(card => {
    const visual = card.querySelector(".project-visual");
    if (visual) {
      gsap.fromTo(visual, 
        { clipPath: "inset(0 0 100% 0)" }, 
        { 
          clipPath: "inset(0 0 0% 0)", 
          duration: 1.0, 
          ease: "power3.out", 
          scrollTrigger: { 
            trigger: card, 
            start: "top 85%", 
            once: true 
          } 
        }
      );
    }
  });
}

/**
 * Animates numerical outcomes on case rows.
 */
export function animateMetrics() {
  if (reduced) return;
  
  document.querySelectorAll(".case-row b").forEach(el => {
    const text = el.textContent.trim();
    const match = text.match(/^([+-]?\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const numVal = parseFloat(match[1]);
    const suffix = match[2];
    const isDecimal = match[1].includes(".");

    const targetObj = { val: 0 };
    gsap.to(targetObj, {
      val: numVal,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true
      },
      onUpdate: () => {
        const formattedVal = isDecimal ? targetObj.val.toFixed(1) : Math.round(targetObj.val);
        const prefix = numVal > 0 && text.startsWith("+") ? "+" : "";
        el.textContent = `${prefix}${formattedVal}${suffix}`;
      }
    });
  });
}

/**
 * Initializes and binds the progress scroll bar indicator at the top page edge.
 */
export function initProgressBar() {
  if (reduced) return;
  
  let bar = document.querySelector(".scroll-progress");
  if (!bar) {
    bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);
  }

  gsap.to(bar, {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true
    }
  });
}
