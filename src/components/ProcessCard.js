/**
 * Renders a standard Process card step.
 */
export const ProcessCard = (index, title, description) => `
  <article class="reveal">
    <span>${index}</span>
    <h3>${title}</h3>
    <p>${description}</p>
    <i>+</i>
  </article>
`;
