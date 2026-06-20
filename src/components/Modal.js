/**
 * Modal.js — Project Case Study Detail Modal
 *
 * Renders the full project detail view inside the modal overlay.
 * Features:
 *  - Hero image banner (hidden when no thumbnail)
 *  - Project meta grid (client / year / duration / tools)
 *  - Brief description
 *  - Dynamic sections with per-section image galleries
 *  - Project links section (Prototype / Behance / Dribbble / Figma)
 *  - Next project button
 *  - Fully responsive: desktop, tablet, mobile
 *  - Images never overflow — all with max-width: 100%
 */
export const Modal = (p, projectsList) => {
  const thumbnail    = p.thumbnail || p.image || "";
  const client       = p.client || "Confidential";
  const year         = p.year || "2026";
  const duration     = p.duration || "6 Weeks";
  const tools        = p.tools || "Figma / React";
  const sections     = p.sections || [];
  const nextProject  = projectsList[(projectsList.indexOf(p) + 1) % projectsList.length];

  // ── Project Links ────────────────────────────────────────────────────────
  const links = [];
  if (p.prototypeLink) links.push({ label: "PROTOTYPE",  url: p.prototypeLink, icon: "▶" });
  if (p.behanceLink)   links.push({ label: "BEHANCE",    url: p.behanceLink,   icon: "Be" });
  if (p.dribbbleLink)  links.push({ label: "DRIBBBLE",   url: p.dribbbleLink,  icon: "●" });
  if (p.figmaLink)     links.push({ label: "FIGMA",      url: p.figmaLink,     icon: "◈" });

  // ── Gallery image grid class helper ──────────────────────────────────────
  const gridClass = count =>
    count === 1 ? "cs-grid-1"
    : count === 2 ? "cs-grid-2"
    : "cs-grid-3";

  return `
    <div class="modal-backdrop"></div>
    <article class="case-study-article" data-lenis-prevent>

      <!-- ── STICKY CLOSE HEADER ──────────────────────────────────────── -->
      <button class="close" aria-label="Close project modal">CLOSE [ESC]</button>

      <!-- ── HERO BANNER ──────────────────────────────────────────────── -->
      ${thumbnail ? `
        <div class="cs-hero">
          <img src="${thumbnail}" class="cs-hero-img" alt="${p.title}" loading="lazy">
          <div class="cs-hero-overlay">
            <div class="cs-hero-meta">${p.type} / ${year}</div>
            <h1 class="cs-hero-title">${p.title}</h1>
          </div>
        </div>
      ` : `
        <div class="cs-hero-text-only">
          <div class="cs-hero-meta">${p.type} / ${year}</div>
          <h1 class="cs-hero-title">${p.title}</h1>
        </div>
      `}

      <!-- ── MAIN CONTENT CONTAINER ────────────────────────────────── -->
      <div class="cs-container">

        <!-- Project Meta Grid: Client / Year / Duration / Tools -->
        <div class="cs-meta-grid">
          <div class="cs-meta-item">
            <span class="cs-meta-label">CLIENT</span>
            <span class="cs-meta-val">${client}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">YEAR</span>
            <span class="cs-meta-val">${year}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">DURATION</span>
            <span class="cs-meta-val">${duration}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">TOOLS USED</span>
            <span class="cs-meta-val">${tools}</span>
          </div>
        </div>

        <!-- Brief project description -->
        ${p.desc ? `
          <section class="cs-intro-section">
            <p class="cs-intro-desc">${p.desc}</p>
          </section>
        ` : ""}

        <!-- ── DYNAMIC SECTIONS ──────────────────────────────────── -->
        ${sections.length === 0 ? `
          <div class="cs-empty-state">
            NO CASE STUDY SECTIONS HAVE BEEN CREATED FOR THIS PROJECT YET.
          </div>
        ` : sections.map((sec, secIdx) => {
          const numStr = String(secIdx + 1).padStart(2, "0");
          const imgs   = (sec.images || []).filter(img => img.src || img.image_url);

          return `
            <section class="cs-section">
              <div class="cs-section-num">${numStr}</div>
              <h2 class="cs-section-title">${sec.title || "Untitled Section"}</h2>
              <div class="cs-section-content">
                ${sec.description
                  ? `<p class="cs-section-desc">${sec.description}</p>`
                  : ""}
                ${imgs.length > 0 ? `
                  <div class="cs-grid ${gridClass(imgs.length)}" style="margin-top:${sec.description ? "24px" : "0"};">
                    ${imgs.map(img => {
                      const src = img.src || img.image_url || "";
                      return `
                        <div class="cs-gallery-card-wrapper">
                          <div class="cs-gallery-card">
                            <img
                              class="lightbox-trigger"
                              loading="lazy"
                              src="${src}"
                              alt="${sec.title || "Gallery image"}"
                            >
                          </div>
                          ${img.caption ? `<p class="cs-gallery-caption">${img.caption}</p>` : ""}
                        </div>
                      `;
                    }).join("")}
                  </div>
                ` : ""}
              </div>
            </section>
          `;
        }).join("")}

        <!-- ── PROJECT LINKS ─────────────────────────────────────── -->
        ${links.length > 0 ? `
          <section class="cs-links-section">
            <h3 class="cs-links-title">PROJECT LINKS</h3>
            <div class="cs-links-row">
              ${links.map(l => `
                <a
                  class="cs-link-btn"
                  href="${l.url}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span class="cs-link-icon">${l.icon}</span>
                  ${l.label}
                  <span class="cs-link-arrow">↗</span>
                </a>
              `).join("")}
            </div>
          </section>
        ` : ""}

      </div><!-- /cs-container -->

      <!-- ── NEXT PROJECT ──────────────────────────────────────────── -->
      <button class="next" data-next-id="${nextProject.id}">
        NEXT PROJECT ↗
      </button>

    </article>
  `;
};
