import gsap from "gsap";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Animates the hero entry elements.
 */
export function hero(fromLoader = false) {
  if (reduced) {
    gsap.set("main, .footer, .nav-shell", { opacity: 1, y: 0 });
    gsap.set(".reveal-line span", { yPercent: 0 });
    gsap.set(".hero-label span, .hero-foot, .hero-desc span, .page-hero > div > *, .services-hero-label span, .services-hero-label small", { opacity: 1, y: 0 });
    if (document.querySelector(".hero-project")) {
      gsap.set(".hero-project .project-visual", { scale: 1, opacity: 1 });
      gsap.set(".hero-project button, .vertical-label", { opacity: 1, y: 0 });
    }
    return;
  }

  const tl = gsap.timeline();
  const delay = fromLoader ? 0 : 0;

  if (!fromLoader) {
    gsap.set("main, .footer", { opacity: 1 });
  }

  tl.fromTo(".nav-shell",
    { y: -24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
    delay
  );

  tl.fromTo(".hero-label span, .page-hero > div > *, .services-hero-label span, .services-hero-label small",
    { y: 16, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: "power2.out", clearProps: "transform,opacity" },
    delay + 0.1
  );

  tl.fromTo(".reveal-line > span",
    { yPercent: 105 },
    { yPercent: 0, duration: 0.85, stagger: 0.1, ease: "power3.out" },
    delay + 0.15
  );

  tl.fromTo(".hero-foot, .hero-desc > span",
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" },
    delay + 0.35
  );

  if (document.querySelector(".hero-project")) {
    tl.fromTo(".hero-project .project-visual",
      { scale: 1.06, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" },
      delay + 0.2
    );
    tl.fromTo(".hero-project > button, .vertical-label",
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "transform,opacity" },
      delay + 0.6
    );
  }
}
