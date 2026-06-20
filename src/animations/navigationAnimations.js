import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Attaches scroll trigger scrolled-states to navigation header bar.
 */
export function navigation() {
  const shell = document.querySelector(".nav-shell");
  ScrollTrigger.create({ 
    start: 40, 
    end: "max", 
    onUpdate: self => shell?.classList.toggle("scrolled", self.scroll() > 40) 
  });

  // 1. Navigation Click Event Handling (Transitions, Scroll & Mobile Menu Close)
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || reduced || event.ctrlKey || event.metaKey || link.target === "_blank" || link.hasAttribute("download")) return;
    
    if (link.dataset.adminTab || link.closest("#admin-tab-content")) return;

    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;

    const pathSlug = url.pathname.replace(/^\//, "").replace(".html", "") || "home";
    const hashSlug = url.hash ? url.hash.slice(1) : "";
    const targetId = hashSlug || pathSlug;
    
    const element = targetId && targetId !== "home" ? document.getElementById(targetId) : null;
    
    // Close mobile menu if open
    const navLinks = document.querySelector(".nav-links");
    if (navLinks && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
    }

    if (element) {
      event.preventDefault();
      if (window.lenis) {
        window.lenis.scrollTo(element, { duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (url.pathname === location.pathname) {
      return;
    }

    event.preventDefault();
    gsap.to("main, .footer, .nav-shell", { 
      opacity: 0, 
      y: -16, 
      duration: 0.3, 
      ease: "power2.in", 
      onComplete: () => {
        location.href = link.href;
      }
    });
  });

  // 2. Active Section Scroll Tracking
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = Array.from(navLinks).map(link => {
    const href = link.getAttribute("href");
    if (!href) return null;
    const id = href.includes("#") ? href.split("#")[1] : href.replace(/^\//, "").replace(".html", "");
    return id && id !== "home" ? document.getElementById(id) : null;
  }).filter(Boolean);

  if (sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px", // triggers when the section is in the middle of the viewport
      threshold: 0
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          navLinks.forEach(link => {
            const href = link.getAttribute("href");
            const linkId = href.includes("#") ? href.split("#")[1] : href.replace(/^\//, "").replace(".html", "");
            if (linkId === activeId) {
              link.classList.add("active");
            } else {
              link.classList.remove("active");
            }
          });
          // Update the sliding underline position
          const activeLink = document.querySelector(".nav-links a.active");
          if (activeLink) {
            const underline = document.querySelector(".nav-links .nav-underline");
            if (underline) {
              const container = document.querySelector(".nav-links");
              const containerRect = container.getBoundingClientRect();
              const targetRect = activeLink.getBoundingClientRect();
              const left = targetRect.left - containerRect.left;
              const width = targetRect.width;
              gsap.to(underline, {
                left: left,
                width: width,
                opacity: 1,
                duration: 0.35,
                ease: "power2.out",
                overwrite: "auto"
              });
            }
          }
        }
      });
    }, observerOptions);

    sections.forEach(sec => observer.observe(sec));
  }
}

/**
 * Inits tracking indicator bar hover states underneath active links.
 */
export function initNavUnderline() {
  const container = document.querySelector(".nav-links");
  if (!container || reduced) return;

  const underline = container.querySelector(".nav-underline");
  if (!underline) return;

  const activeLink = container.querySelector("a.active");

  function moveUnderline(target) {
    if (!target) {
      gsap.to(underline, { opacity: 0, duration: 0.3 });
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const left = targetRect.left - containerRect.left;
    const width = targetRect.width;

    gsap.to(underline, {
      left: left,
      width: width,
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto"
    });
  }

  if (activeLink) {
    setTimeout(() => moveUnderline(activeLink), 100);
  } else {
    gsap.set(underline, { opacity: 0 });
  }

  container.querySelectorAll("a").forEach(link => {
    link.addEventListener("mouseenter", () => moveUnderline(link));
  });

  container.addEventListener("mouseleave", () => {
    if (activeLink) {
      moveUnderline(activeLink);
    } else {
      moveUnderline(null);
    }
  });
}
