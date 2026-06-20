const wrapLines = text => text.split("<br>").map(line => `<span class="reveal-line"><span>${line}</span></span>`).join("");

export const Services = (services) => {
  const heroTitle = "DESIGN SERVICES<br>THAT MOVE THE NEEDLE.<br><i>EXECUTED WITH PRECISION.</i>";
  const heroDescription = "Focused design partnership for teams building, improving or scaling a digital product.";

  return `
    <div class="services-page-wrapper">
      <div class="services-grid-bg"></div>
      <div class="services-ambient-glow"></div>

      <!-- Redesigned Services Hero with Interactive Services Playground -->
      <section class="services-hero-section">
        <!-- Left: Text content -->
        <div class="services-hero-left">
          <div class="services-hero-label">
            <span class="services-hero-num">04</span>
            <small>SERVICES</small>
          </div>
          <h1 class="hero-title services-hero-title">${wrapLines(heroTitle)}</h1>
          <p class="hero-desc services-hero-desc"><span>${heroDescription}</span></p>
          <div class="services-hero-ctas">
            <a href="/contact" class="cta-btn primary-btn magnetic">START A PROJECT ↗</a>
            <a href="#services" class="cta-btn secondary-btn magnetic">VIEW SERVICES ↓</a>
          </div>
        </div>

        <!-- Right: Interactive Floating Services Playground -->
        <div class="services-playground" id="services-playground">
          <!-- Background coordinate grid -->
          <div class="sp-grid"></div>
          <div class="sp-bg-text" aria-hidden="true">SERVICES</div>

          <!-- Ambient particles -->
          <div class="sp-particles" aria-hidden="true">
            ${Array.from({length: 12}, (_, i) => `<div class="sp-particle" style="--i:${i}; --x:${10 + (i*7)%80}%; --y:${5 + (i*11)%90}%; --d:${3 + i * 0.7}s; --delay:${i * 0.4}s"></div>`).join("")}
          </div>

          <!-- SVG network connection lines -->
          <svg class="sp-svg-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="spLgH" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0"/>
                <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.4"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="spLgD1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0"/>
                <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="spLgD2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0"/>
                <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="spLgV" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0"/>
                <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.4"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <line class="sp-line sp-line--1" x1="16" y1="14" x2="54" y2="12" stroke="url(#spLgH)"/>
            <line class="sp-line sp-line--2" x1="54" y1="12" x2="84" y2="18" stroke="url(#spLgH)"/>
            <line class="sp-line sp-line--3" x1="16" y1="14" x2="14" y2="40" stroke="url(#spLgV)"/>
            <line class="sp-line sp-line--4" x1="84" y1="18" x2="48" y2="44" stroke="url(#spLgD2)"/>
            <line class="sp-line sp-line--5" x1="14" y1="40" x2="48" y2="44" stroke="url(#spLgD1)"/>
            <line class="sp-line sp-line--6" x1="48" y1="44" x2="82" y2="48" stroke="url(#spLgH)"/>
            <line class="sp-line sp-line--7" x1="48" y1="44" x2="16" y2="78" stroke="url(#spLgD2)"/>
            <line class="sp-line sp-line--8" x1="48" y1="44" x2="50" y2="82" stroke="url(#spLgV)"/>
            <line class="sp-line sp-line--9" x1="82" y1="48" x2="50" y2="82" stroke="url(#spLgD2)"/>
            <line class="sp-line sp-line--10" x1="16" y1="78" x2="82" y2="76" stroke="url(#spLgH)"/>
            <line class="sp-line sp-line--11" x1="50" y1="82" x2="82" y2="76" stroke="url(#spLgD1)"/>
          </svg>

          <!-- Node connector dots -->
          <div class="sp-node sp-node--1" style="left:16%;top:14%"></div>
          <div class="sp-node sp-node--2" style="left:54%;top:12%"></div>
          <div class="sp-node sp-node--3" style="left:84%;top:18%"></div>
          <div class="sp-node sp-node--4" style="left:14%;top:40%"></div>
          <div class="sp-node sp-node--5" style="left:48%;top:44%"></div>
          <div class="sp-node sp-node--6" style="left:82%;top:48%"></div>
          <div class="sp-node sp-node--7" style="left:16%;top:78%"></div>
          <div class="sp-node sp-node--8" style="left:50%;top:82%"></div>
          <div class="sp-node sp-node--9" style="left:82%;top:76%"></div>

          <!-- Card 1: User Research -->
          <div class="sp-card sp-card--research" data-speed-x="0.012" data-speed-y="0.008" style="--float-dur:6.5s; --float-delay:0.1s; top:8%; left:6%">
            <div class="sp-card-header">
              <span class="sp-card-icon">📋</span>
              <span class="sp-card-title">User Research</span>
            </div>
            <div class="sp-research-content">
              <div class="sp-tag-row">
                <span class="sp-tag">INTERVIEWS</span>
                <span class="sp-tag">SURVEYS</span>
              </div>
              <div class="sp-bar-row">
                <div class="sp-progress"><div class="sp-progress-inner" style="width: 85%"></div></div>
              </div>
            </div>
          </div>

          <!-- Card 2: Strategy Roadmap -->
          <div class="sp-card sp-card--roadmap" data-speed-x="-0.008" data-speed-y="0.010" style="--float-dur:7s; --float-delay:0.5s; top:6%; left:42%">
            <div class="sp-card-header">
              <span class="sp-card-icon">📅</span>
              <span class="sp-card-title">Strategy Roadmap</span>
            </div>
            <div class="sp-roadmap-steps">
              <div class="sp-roadmap-step active">RESEARCH</div>
              <div class="sp-roadmap-step">STRATEGY</div>
              <div class="sp-roadmap-step">HANDOFF</div>
            </div>
          </div>

          <!-- Card 3: User Flow Diagram -->
          <div class="sp-card sp-card--flow" data-speed-x="0.014" data-speed-y="-0.009" style="--float-dur:8s; --float-delay:1.2s; top:12%; right:6%">
            <div class="sp-card-header">
              <span class="sp-card-icon">⟶</span>
              <span class="sp-card-title">User Flow</span>
            </div>
            <div class="sp-flow-nodes">
              <div class="sp-flow-node oval">START</div>
              <div class="sp-flow-arrow">→</div>
              <div class="sp-flow-node rect">LOGIN</div>
              <div class="sp-flow-arrow">→</div>
              <div class="sp-flow-node diamond">AUTH</div>
            </div>
          </div>

          <!-- Card 4: Wireframe Preview -->
          <div class="sp-card sp-card--wire" data-speed-x="-0.011" data-speed-y="0.012" style="--float-dur:5.8s; --float-delay:0.3s; top:32%; left:4%">
            <div class="sp-card-header">
              <span class="sp-card-icon">⬡</span>
              <span class="sp-card-title">Wireframe Preview</span>
            </div>
            <div class="sp-wire-preview">
              <div class="sp-wire-box">X</div>
              <div class="sp-wire-lines">
                <div class="sp-line-skel"></div>
                <div class="sp-line-skel short"></div>
              </div>
            </div>
          </div>

          <!-- Card 5: UI/UX Design Card (with Mobile app screen preview) -->
          <div class="sp-card sp-card--uiux" data-speed-x="0.007" data-speed-y="-0.012" style="--float-dur:9s; --float-delay:1.8s; top:30%; left:36%">
            <div class="sp-card-header">
              <span class="sp-card-icon">◈</span>
              <span class="sp-card-title">UI/UX Design</span>
              <span class="sp-card-badge">APP</span>
            </div>
            <div class="sp-mobile-frame">
              <div class="sp-mobile-notch"></div>
              <div class="sp-mobile-bar"></div>
              <div class="sp-mobile-bar short"></div>
              <div class="sp-mobile-img"></div>
              <div class="sp-mobile-btn">PROCEED</div>
            </div>
          </div>

          <!-- Card 6: Web Design Card (with Website layout preview) -->
          <div class="sp-card sp-card--web" data-speed-x="0.013" data-speed-y="-0.006" style="--float-dur:7.8s; --float-delay:0.9s; top:34%; right:6%">
            <div class="sp-card-header">
              <span class="sp-card-icon">🌐</span>
              <span class="sp-card-title">Web Design</span>
            </div>
            <div class="sp-web-preview">
              <div class="sp-web-browser">
                <span class="sp-dot"></span><span class="sp-dot"></span><span class="sp-dot"></span>
              </div>
              <div class="sp-web-hero">
                <div class="sp-web-title"></div>
                <div class="sp-web-desc"></div>
                <div class="sp-web-btn-row">
                  <span class="sp-web-btn"></span><span class="sp-web-btn outline"></span>
                </div>
              </div>
            </div>
          </div>

          <!-- Card 7: Design Systems Card (with Component library preview) -->
          <div class="sp-card sp-card--systems" data-speed-x="0.009" data-speed-y="0.014" style="--float-dur:6.8s; --float-delay:0s; bottom:14%; left:6%">
            <div class="sp-card-header">
              <span class="sp-card-icon">❖</span>
              <span class="sp-card-title">Design System</span>
            </div>
            <div class="sp-systems-content">
              <div class="sp-color-swatches">
                <div class="sp-swatch" style="--bg: var(--accent)"></div>
                <div class="sp-swatch" style="--bg: #FFFFFF"></div>
                <div class="sp-swatch" style="--bg: #333333"></div>
              </div>
              <div class="sp-component-library">
                <div class="sp-comp-btn">BUTTON</div>
                <div class="sp-comp-checkbox">
                  <div class="sp-checkbox-checked">✓</div>
                  <span>System Active</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Card 8: Prototyping Card -->
          <div class="sp-card sp-card--prototyping" data-speed-x="0.012" data-speed-y="0.009" style="--float-dur:7.5s; --float-delay:2.2s; bottom:10%; left:40%">
            <div class="sp-card-header">
              <span class="sp-card-icon">⚙</span>
              <span class="sp-card-title">Prototyping</span>
            </div>
            <div class="sp-proto-flow">
              <div class="sp-proto-node active">
                <span class="sp-proto-dot"></span>
                CLICK
              </div>
              <div class="sp-proto-arrow">➔</div>
              <div class="sp-proto-node">
                <span class="sp-proto-dot"></span>
                ROUTE
              </div>
            </div>
            <div class="sp-proto-footer">
              <span>FPS: 60.0</span>
              <span class="sp-proto-badge">ACTIVE</span>
            </div>
          </div>

          <!-- Card 9: Design Audit Panel -->
          <div class="sp-card sp-card--audit" data-speed-x="-0.007" data-speed-y="-0.013" style="--float-dur:6.2s; --float-delay:0.7s; bottom:16%; right:6%">
            <div class="sp-card-header">
              <span class="sp-card-icon">✓</span>
              <span class="sp-card-title">Design Audit</span>
            </div>
            <div class="sp-audit-scores">
              <div class="sp-score-item">
                <span>UX Score</span>
                <span class="sp-score-val accent-val">98%</span>
              </div>
              <div class="sp-score-item">
                <span>Accessibility</span>
                <span class="sp-score-val">WCAG AA</span>
              </div>
              <div class="sp-score-item">
                <span>Performance</span>
                <span class="sp-score-val">100%</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- Services List Section -->
      <section id="services" class="services">
        ${services.map(s => {
          const index       = s.index       || s[0];
          const title       = s.title       || s[1];
          const desc        = s.desc        || s[2];
          const deliverables = s.deliverables || s[3];
          const price       = s.price       || s[4];
          return `
            <article class="reveal">
              <header>
                <span>${index}</span>
                <b>↗</b>
              </header>
              <h2>${title.toUpperCase()}</h2>
              <p>${desc}</p>
              <div>${deliverables}</div>
              <footer>STARTING FROM <strong>${price}</strong></footer>
            </article>
          `;
        }).join("")}
      </section>
    </div>
  `;
};
