import { ProjectCard } from "../components/ProjectCard.js";

const wrapLines = text => text.split("<br>").map(line => `<span class="reveal-line"><span>${line}</span></span>`).join("");
const pageHero = (num, kicker, title, text) => `<section class="page-hero"><div><span>${num}</span><small>${kicker}</small></div><h1 class="hero-title">${wrapLines(title)}</h1><p class="hero-desc"><span>${text}</span></p></section>`;

/**
 * Renders the Work page showing the project grid and interactive categories filter bar.
 */
export const Work = (projects) => {
  const filters = ["ALL", "Web Design", "Mobile Apps", "Dashboard", "SaaS", "E-Commerce", "Branding"];
  
  return `
    ${pageHero("02", "WORK", "SELECTED<br><i>PROJECTS.</i>", "A collection of products and identities built for clarity, usefulness and measurable progress.")}
    
    <div class="filters">
      ${filters.map((x, i) => `<button class="${i === 0 ? "active" : ""}" data-filter="${x}">${x.toUpperCase()}</button>`).join("")}
    </div>
    
    <section id="work" class="section work-grid">
      ${projects.map((p, i) => ProjectCard(p, i)).join("")}
    </section>
  `;
};
