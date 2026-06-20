import { ContactForm } from "../components/ContactForm.js";

const wrapLines = text => text.split("<br>").map(line => `<span class="reveal-line"><span>${line}</span></span>`).join("");
const pageHero = (num, kicker, title, text) => `<section class="page-hero"><div><span>${num}</span><small>${kicker}</small></div><h1 class="hero-title">${wrapLines(title)}</h1><p class="hero-desc"><span>${text}</span></p></section>`;

/**
 * Renders the Contact page.
 */
export const Contact = (socials, settings) => {
  const siteSettings = settings.site || {};
  const email = siteSettings.email || "hello@devanshdesign.design";
  const availability = siteSettings.availability || "AVAILABLE FROM JULY 2026";
  const location = siteSettings.location || "INDIA / WORKING WORLDWIDE";

  return `
    ${pageHero("05", "CONTACT", "LET'S BUILD<br><i>SOMETHING USEFUL.</i>", "Tell me what you are working on, where you are stuck and what a successful outcome looks like.")}
    
    <section id="contact" class="contact">
      <aside>
        <span>CONTACT DETAILS</span>
        <a href="mailto:${email}">${email.toUpperCase()} ↗</a>
        <div>
          <small>AVAILABILITY</small>
          <p><i></i> ${availability.toUpperCase()}</p>
        </div>
        <div>
          <small>LOCATION</small>
          <p>${location.toUpperCase()}</p>
        </div>
        <div class="socials">
          ${socials.map(soc => `
            <a href="${soc.url}" target="_blank" rel="noopener noreferrer">${soc.label} ↗</a>
          `).join("")}
        </div>
      </aside>
      
      ${ContactForm()}
    </section>
  `;
};
