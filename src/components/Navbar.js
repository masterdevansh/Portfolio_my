/**
 * Renders the top navigation bar header component.
 */
export const Navbar = (navItems, currentPage, settings) => {
  const wordmark = settings?.site?.wordmark || "DEVANSH";
  const wordmarkAccent = settings?.site?.wordmarkAccent || "DESIGN";
  
  return `
    <header class="nav-shell">
      <nav>
        <a class="wordmark" href="/">
          ${wordmark}<span>${wordmarkAccent}</span>
        </a>
        <div class="nav-links">
          ${navItems.map(n => {
            const pageSlug = n.label.toLowerCase().replace(" ", "-");
            const rawHref = n.url || (n.path ? (n.path.startsWith("/") ? n.path : "/" + n.path) : "/");
            let cleanHref = rawHref;
            if (!cleanHref.startsWith("http") && !cleanHref.startsWith("#")) {
              if (cleanHref.endsWith(".html")) cleanHref = cleanHref.slice(0, -5);
              if (!cleanHref.startsWith("/")) cleanHref = "/" + cleanHref;
            }
            if (cleanHref === "/index" || cleanHref === "/home") cleanHref = "/";
            
            const normalizedPath = cleanHref.replace(/^\//, "") || "home";
            const isActive = currentPage === pageSlug || currentPage === normalizedPath || (currentPage === "home" && pageSlug === "home");
            return `<a href="${cleanHref}" class="${isActive ? "active" : ""}">${n.label}</a>`;
          }).join("")}
          <div class="nav-underline"></div>
        </div>
        <div class="nav-tools">
          <button class="accent-switch" aria-label="Change accent"><i></i></button>
          
          <!-- Premium Color Picker Panel -->
          <div class="color-picker-panel" aria-hidden="true">
            <div class="cp-header">
              <span>ACCENT SELECTOR</span>
              <button class="cp-close" aria-label="Close picker">&times;</button>
            </div>
            <div class="cp-body">
              <div class="cp-wheel-container">
                <canvas class="cp-wheel-canvas" width="160" height="160"></canvas>
                <div class="cp-wheel-marker"></div>
              </div>
              
              <div class="cp-slider-group">
                <div class="cp-slider-info">
                  <span>LIGHTNESS</span>
                  <span class="cp-val-lightness">50%</span>
                </div>
                <input type="range" class="cp-lightness-slider" min="25" max="75" value="50">
              </div>

              <!-- Miniature Cyber-Theme Preview Mock -->
              <div class="cp-preview-mock">
                <div class="cp-mock-title">LIVE PREVIEW</div>
                <div class="cp-mock-nav">
                  <div class="cp-mock-dot"></div>
                  <div class="cp-mock-lines">
                    <div class="cp-mock-line active"></div>
                    <div class="cp-mock-line"></div>
                  </div>
                </div>
                <div class="cp-mock-card">
                  <div class="cp-mock-button">BUTTON</div>
                </div>
              </div>

              <div class="cp-recent-group">
                <div class="cp-recent-title">RECENT COLORS</div>
                <div class="cp-recent-list"></div>
              </div>
            </div>
          </div>

          <button class="quick-trigger">CTRL + K</button>
          <button class="menu">MENU</button>
        </div>
      </nav>
    </header>
  `;
};
