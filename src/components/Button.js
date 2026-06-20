/**
 * Renders an editorial bracket button.
 */
export const BracketButton = (text, href, isMagnetic = true) => `
  <a class="bracket-link ${isMagnetic ? "magnetic" : ""}" href="${href}">${text}</a>
`;

/**
 * Renders a standard squared action button.
 */
export const SquareButton = (ariaLabel, content = "↗", isMagnetic = true) => `
  <button class="square-button ${isMagnetic ? "magnetic" : ""}" aria-label="${ariaLabel}">${content}</button>
`;
