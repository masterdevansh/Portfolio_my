import gsap from "gsap";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Initializes interactive card hover states.
 */
export function projectCardsHover() {
  if (reduced) return;
  
  document.querySelectorAll(".project-card").forEach(card => {
    const screen = card.querySelector(".screen");
    const visual = card.querySelector(".project-visual");
    const accentRaw = visual?.style.getPropertyValue("--project-accent").trim();
    const accent = accentRaw || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#246BFD";

    card.addEventListener("mouseenter", () => {
      gsap.to(card, { y: -8, borderColor: accent, duration: 0.35, ease: "power2.out", overwrite: "auto" });
      if (screen) {
        gsap.to(screen, { scale: 1.04, x: -3, y: -3, boxShadow: `22px 22px 0 ${accent}`, duration: 0.35, ease: "power2.out", overwrite: "auto" });
      }
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, { y: 0, borderColor: "var(--border)", duration: 0.4, ease: "power3.out", overwrite: "auto" });
      if (screen) {
        gsap.to(screen, { scale: 1, x: 0, y: 0, boxShadow: `18px 18px 0 ${accent}`, duration: 0.4, ease: "power3.out", overwrite: "auto" });
      }
    });
  });
}

/**
 * Attaches GSAP magnetic micro-interactions to buttons.
 */
export function magnetic() {
  if (reduced || !matchMedia("(pointer:fine)").matches) return;
  
  document.querySelectorAll(".magnetic").forEach(element => {
    element.addEventListener("mousemove", event => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
      gsap.to(element, { x, y, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    });
    
    element.addEventListener("mouseleave", () => {
      gsap.to(element, { x: 0, y: 0, duration: 0.45, ease: "power3.out", overwrite: "auto" });
    });
  });
}
