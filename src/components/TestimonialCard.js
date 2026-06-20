/**
 * Renders an individual Testimonial feedback block.
 */
export const TestimonialCard = (t, i) => `
  <article class="reveal">
    <span>0${i + 1}</span>
    <p>“${t.quote || t[0]}”</p>
    <footer>
      <b>${t.author || t[1]}</b>
      <small>${t.role || t[2]}</small>
    </footer>
  </article>
`;
