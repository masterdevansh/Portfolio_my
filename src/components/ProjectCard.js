/**
 * Renders the simulated visual graphic frame for a project.
 */
export const ProjectArt = (p, hero = false, indexVal = 1) => {
  const hasImage = !!p.image;
  // A sleek, dark geometric/abstract placeholder image from Unsplash as the default fallback
  const imageSrc = p.image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";

  return `
    <div class="project-visual ${hero ? "visual-hero" : ""} ${hasImage ? "has-project-img" : "fallback-img"}" style="--project-accent:${p.accent}">
      <div class="visual-grid"></div>
      <span class="visual-index">${String(indexVal).padStart(2, "0")}</span>
      
      <div class="project-img-container">
        <img src="${imageSrc}" class="project-img ${!hasImage ? 'placeholder-fallback' : ''}" alt="${p.title}" loading="lazy">
      </div>
      
      ${!hasImage ? `
        <div class="screen" style="position: absolute; inset: 0; z-index: 1;">
          <header><b></b><i></i><i></i></header>
          <main>
            <aside></aside>
            <section>
              <em>${p.title ? p.title.split(" ")[0] : "Project"}</em>
              <h4>${p.title || "Untitled Project"}</h4>
              <div><span></span><span></span><span></span></div>
            </section>
          </main>
        </div>
      ` : ""}
      <small style="z-index: 2;">${p.year || "2026"} / DEVANSHDESIGN</small>
    </div>
  `;
};

/**
 * Renders a single Project Card block.
 */
export const ProjectCard = (p, i) => `
  <article class="project-card reveal tilt" data-project="${p.id}" data-type="${p.type}" tabindex="0">
    <div class="project-top">
      <span>${String(i + 1).padStart(2, "0")} / 06</span>
      <span>${p.tag}</span>
      <span>${p.year}</span>
    </div>
    ${ProjectArt(p, false, i + 1)}
    <div class="project-bottom">
      <div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>
      <button class="square-button magnetic" aria-label="View ${p.title}">↗</button>
    </div>
  </article>
`;
