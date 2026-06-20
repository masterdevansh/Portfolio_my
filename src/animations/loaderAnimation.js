import gsap from "gsap";
import { hero } from "./heroAnimation.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Handles introductory full-screen square grid reveal animation.
 */
export function loader() {
  const reducedMotion = reduced || sessionStorage.getItem("loaderSeen");
  if (reducedMotion) {
    gsap.set("main, .footer", { opacity: 1 });
    return hero(false);
  }

  // Create grid loader markup elements dynamically
  const loaderContainer = document.createElement("div");
  loaderContainer.className = "grid-loader";
  loaderContainer.setAttribute("aria-hidden", "false");

  // Determine grid tile sizes (approx 90px square)
  const tileSize = 90;
  const cols = Math.ceil(window.innerWidth / tileSize);
  const rows = Math.ceil(window.innerHeight / tileSize);
  const totalTiles = cols * rows;

  const tilesWrapper = document.createElement("div");
  tilesWrapper.className = "grid-loader-tiles";
  tilesWrapper.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  tilesWrapper.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  for (let i = 0; i < totalTiles; i++) {
    const tile = document.createElement("div");
    tile.className = "grid-tile";
    tilesWrapper.appendChild(tile);
  }

  loaderContainer.appendChild(tilesWrapper);
  document.body.appendChild(loaderContainer);

  // Synchronously ensure main and footer are set to visible behind the grid overlay
  gsap.set("main, .footer", { opacity: 1 });

  // GSAP animation timeline
  const tl = gsap.timeline({
    onComplete: () => {
      sessionStorage.setItem("loaderSeen", "true");
      loaderContainer.remove(); // Remove overlay completely from the DOM
      hero(true); // Trigger home/about reveal animations
    }
  });

  // Squares disappear in a wave ripple pattern starting from center
  tl.to(".grid-tile", {
    scale: 0.88,
    opacity: 0,
    y: () => {
      // Random but controlled direction: up, down, or straight fade
      const rand = Math.random();
      if (rand < 0.35) return -55; // move upward
      if (rand < 0.70) return 55;  // move downward
      return 0;                   // just fade out
    },
    duration: 0.75,
    ease: "power2.inOut",
    stagger: {
      grid: [rows, cols],
      from: "center", // Wave pattern flows outwards from center
      amount: 1.3
    }
  }, "+=0.35"); // Initial brief wait to build expectation
}
