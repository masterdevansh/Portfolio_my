import { SectionTitle } from "../components/SectionTitle.js";
import { ProjectCard, ProjectArt } from "../components/ProjectCard.js";
import { ProcessCard } from "../components/ProcessCard.js";
import { TestimonialCard } from "../components/TestimonialCard.js";

/**
 * Renders the Home page.
 */
export const Home = (projects, testimonials, settings) => {
  const homeSettings = settings.home || {};
  const siteSettings = settings.site || {};
  
  const featuredProject = projects[0] || { id: "orbit", title: "Orbit Finance", accent: "#246BFD", year: "2026" };

  return `
    <section class="hero">
      <div class="hero-copy">
        <div class="hero-copy-left">
          
          <!-- Availability Status Section -->
          <div class="availability-badge">
            <span class="pulse-dot"></span>
            <span class="availability-text">AVAILABLE FOR SELECT PROJECTS</span>
          </div>

          <!-- Dynamic Typing Headline Section -->
          <div class="headline-container">
            <span class="hero-greeting">
              <span class="greeting-dot">●</span> HI, I'M <span class="greeting-highlight">DEVANSH</span>
            </span>
            <h1 class="hero-title rotating-headline">
              <span class="typing-text"></span><span class="cursor-blink">|</span>
            </h1>
          </div>

          <!-- Dynamic Fading Tagline Section -->
          <div class="tagline-container">
            <p class="hero-tagline active">Turning complex problems into intuitive experiences.</p>
            <p class="hero-tagline">Designing products people enjoy using.</p>
            <p class="hero-tagline">Building interfaces that drive business growth.</p>
            <p class="hero-tagline">Creating modern digital experiences.</p>
          </div>

          <!-- Premium CTA Button Cluster -->
          <div class="cta-actions">
            <a href="/work.html" class="cta-btn primary-btn magnetic">VIEW WORK ↗</a>
            <a href="/contact.html" class="cta-btn secondary-btn magnetic">BOOK A PROJECT</a>
            <a href="/resume.pdf" class="cta-btn tertiary-btn magnetic" target="_blank" download>RESUME 📑</a>
          </div>

          <!-- Dynamic Metrics Grid -->
          <div class="metrics-grid">
            <div class="metric-item">
              <div class="metric-num-wrapper">
                <span class="metric-number" data-target="50">0</span><span class="metric-plus">+</span>
              </div>
              <span class="metric-label">Projects Delivered</span>
            </div>
            <div class="metric-item">
              <div class="metric-num-wrapper">
                <span class="metric-number" data-target="3">0</span><span class="metric-plus">+</span>
              </div>
              <span class="metric-label">Years Experience</span>
            </div>
            <div class="metric-item">
              <div class="metric-num-wrapper">
                <span class="metric-number" data-target="20">0</span><span class="metric-plus">+</span>
              </div>
              <span class="metric-label">Happy Clients</span>
            </div>
            <div class="metric-item">
              <div class="metric-num-wrapper">
                <span class="metric-number" data-target="100">0</span><span class="metric-plus">%</span>
              </div>
              <span class="metric-label">Custom Design Process</span>
            </div>
          </div>

        </div>

        <div class="hero-copy-right">
          <!-- Interactive Figma/Design System Element in Empty Space -->
          <div class="interactive-canvas">
            <div class="canvas-grid-bg"></div>
            
            <!-- Floating Layer Component -->
            <div class="floating-layer layer-card" data-speed="0.05" style="top: 20%; left: 10%;">
              <div class="layer-header">
                <span class="layer-icon">❖</span>
                <span>HeroSection</span>
                <span class="layer-badge">Frame</span>
              </div>
              <div class="layer-body">
                <div class="dummy-row"></div>
                <div class="dummy-row short"></div>
              </div>
            </div>

            <!-- Floating Color Palette Widget -->
            <div class="floating-layer color-palette-widget" data-speed="0.08" style="top: 55%; left: 45%;">
              <div class="widget-title">PALETTE</div>
              <div class="palette-colors">
                <span class="color-dot" style="background: var(--accent);"></span>
                <span class="color-dot" style="background: #e0e0e0;"></span>
                <span class="color-dot" style="background: #555555;"></span>
                <span class="color-dot" style="background: #1a1a1a;"></span>
              </div>
            </div>

            <!-- Floating Mock Button Widget -->
            <div class="floating-layer cta-widget" data-speed="0.03" style="top: 15%; left: 60%;">
              <div class="widget-btn-mock">
                <span>Hover State</span>
                <span class="cursor-mock"></span>
              </div>
            </div>

            <!-- Floating Figma Cursor Tracker -->
            <div class="floating-cursor-wrapper" data-speed="0.12" style="top: 45%; left: 20%;">
              <svg class="figma-cursor-svg" viewBox="0 0 16 16" width="16" height="16">
                <path d="M0 0 L16 5.5 L9.5 8.5 L6.5 15 Z" fill="var(--accent)" stroke="#000" stroke-width="1.5"></path>
              </svg>
              <span class="cursor-label">Client (Reviewing)</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-project">
        <span class="vertical-label">FEATURED PROJECT / 2026</span>
        ${ProjectArt(featuredProject, true, 1)}
        <button class="magnetic" data-project="${featuredProject.id}">VIEW CASE STUDY ↗</button>
      </div>
    </section>
    
    <section class="ticker">
      <div>
        ${["STRATEGY", "RESEARCH", "INTERFACE", "PROTOTYPE", "SYSTEMS", "STRATEGY", "RESEARCH", "INTERFACE"]
          .map(x => `<span>${x} <i>+</i></span>`).join("")}
      </div>
    </section>
    
    <section id="work" class="section">
      ${SectionTitle("01", "SELECTED WORK", "PROJECTS WITH<br>MEASURABLE IMPACT.", "A selection of digital products shaped through strategy, research and precise interface design.")}
      <div class="featured-list">
        ${projects.slice(0, 4).map((p, i) => ProjectCard(p, i)).join("")}
      </div>
      <a class="large-link" href="/work.html">VIEW ALL PROJECTS <span>↗</span></a>
    </section>
    
    <section class="section">
      ${SectionTitle("02", "THE PROCESS", "CLARITY AT<br>EVERY STAGE.", "A simple, rigorous process built to turn uncertainty into useful outcomes.")}
      <div class="process-grid">
        ${[
          ["01", "DISCOVER", "Understand the problem, users, market and definition of success."],
          ["02", "DEFINE", "Turn research into focused opportunities and a clear product direction."],
          ["03", "DESIGN", "Build, test and refine every flow, screen and interaction."],
          ["04", "DELIVER", "Document, prototype and support the product through implementation."]
        ].map(x => ProcessCard(x[0], x[1], x[2])).join("")}
      </div>
    </section>
    
    <section class="quote-section">
      <blockquote class="reveal">${homeSettings.philosophyQuote || "“GOOD DESIGN MAKES<br>THE COMPLEX <i>FEEL OBVIOUS.</i>”"}</blockquote>
      <span>${homeSettings.philosophyAuthor || "— DEVANSH / DESIGN PHILOSOPHY"}</span>
    </section>
    
    <section class="section">
      ${SectionTitle("03", "CLIENT NOTES", "TRUST BUILT<br>THROUGH THE WORK.")}
      <div class="testimonials">
        ${testimonials.map((t, i) => TestimonialCard(t, i)).join("")}
      </div>
    </section>
  `;
};
