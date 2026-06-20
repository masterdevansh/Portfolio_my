const wrapLines = text => text.split("<br>").map(line => `<span class="reveal-line"><span>${line}</span></span>`).join("");
const pageHero = (num, kicker, title, text) => `<section class="page-hero"><div><span>${num}</span><small>${kicker}</small></div><h1 class="hero-title">${wrapLines(title)}</h1><p class="hero-desc"><span>${text}</span></p></section>`;

/**
 * Renders a placeholder view for pages under development.
 */
export const Placeholder = (pageName) => {
  return `
    ${pageHero("06", pageName.toUpperCase(), "DESIGN NOTES<br><i>COMING SOON.</i>", "This collection is being prepared. Explore selected work or start a conversation in the meantime.")}
    <section class="section">
      <a class="large-link" href="/work.html">VIEW SELECTED WORK <span>↗</span></a>
    </section>
  `;
};
