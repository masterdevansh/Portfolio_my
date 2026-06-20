/**
 * Renders a standard Section Header component.
 */
export const SectionTitle = (index, kicker, title, side = "") => `
  <header class="section-title reveal">
    <span>${index} / ${kicker}</span>
    <div><h2>${title}</h2></div>
    ${side ? `<p>${side}</p>` : ""}
  </header>
`;
