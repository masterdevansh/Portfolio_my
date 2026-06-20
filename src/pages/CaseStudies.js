import { ProjectArt } from "../components/ProjectCard.js";

const wrapLines = text => text.split("<br>").map(line => `<span class="reveal-line"><span>${line}</span></span>`).join("");
const pageHero = (num, kicker, title, text) => `<section class="page-hero"><div><span>${num}</span><small>${kicker}</small></div><h1 class="hero-title">${wrapLines(title)}</h1><p class="hero-desc"><span>${text}</span></p></section>`;

/**
 * Renders the Case Studies listing page showing details and key metrics of featured works.
 */
export const CaseStudies = (projects) => {
  return `
    ${pageHero("03", "CASE STUDIES", "BEHIND<br><i>THE WORK.</i>", "Every final interface is the result of questions, trade-offs, tests and deliberate decisions.")}
    
    <section class="case-list">
      ${projects.slice(0, 4).map((p, i) => `
        <article class="case-row reveal" data-project="${p.id}">
          <span>0${i + 1}</span>
          <div>${ProjectArt(p, false, i + 1)}</div>
          <section>
            <small>${p.tag}</small>
            <h2>${p.title}</h2>
            <p>${p.desc}</p>
            <div>
              <b>${p.metric}</b>
              <span>PRIMARY OUTCOME</span>
            </div>
            <button class="magnetic">VIEW CASE STUDY ↗</button>
          </section>
        </article>
      `).join("")}
    </section>
  `;
};
