const wrapLines = text => text.split("<br>").map(line => `<span class="reveal-line"><span>${line}</span></span>`).join("");

/**
 * Renders the Blog list page.
 */
export const Blog = (blogPosts) => {
  const heroTitle = "DESIGN THINKING<br>AND DIGITAL PRODUCTS.<br><i>SHARED IN REAL TIME.</i>";
  const heroDescription = "A collection of notes, ideas, workflows, and experiments from the interface design frontlines.";

  return `
    <div class="blog-page-wrapper">
      <div class="blog-grid-bg"></div>
      <div class="blog-ambient-glow"></div>

      <!-- Redesigned Blog Hero with Interactive Insights Playground -->
      <section class="blog-hero-section">
        <!-- Left: Text content -->
        <div class="blog-hero-left">
          <div class="blog-hero-label">
            <span class="blog-hero-num">05</span>
            <small>BLOG</small>
          </div>
          <h1 class="hero-title blog-hero-title">${wrapLines(heroTitle)}</h1>
          <p class="hero-desc blog-hero-desc"><span>${heroDescription}</span></p>
          <div class="blog-hero-ctas">
            <a href="#blog" class="cta-btn primary-btn magnetic">READ ARTICLES ↓</a>
            <a href="#blog" class="cta-btn secondary-btn magnetic">EXPLORE TOPICS ↗</a>
          </div>
        </div>

        <!-- Right: Interactive Floating Insights Playground -->
        <div class="blog-playground" id="blog-playground">
          <!-- Background coordinate grid -->
          <div class="bp-grid"></div>
          <div class="bp-bg-text" aria-hidden="true">INSIGHTS</div>

          <!-- Ambient particles -->
          <div class="bp-particles" aria-hidden="true">
            ${Array.from({length: 12}, (_, i) => `<div class="bp-particle" style="--i:${i}; --x:${10 + (i*7)%80}%; --y:${5 + (i*11)%90}%; --d:${3 + i * 0.7}s; --delay:${i * 0.4}s"></div>`).join("")}
          </div>

          <!-- SVG network connection lines -->
          <svg class="bp-svg-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="bpLgH" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0"/>
                <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.4"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="bpLgD1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0"/>
                <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="bpLgD2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0"/>
                <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="bpLgV" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0"/>
                <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.4"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <line class="bp-line bp-line--1" x1="16" y1="14" x2="54" y2="12" stroke="url(#bpLgH)"/>
            <line class="bp-line bp-line--2" x1="54" y1="12" x2="84" y2="18" stroke="url(#bpLgH)"/>
            <line class="bp-line bp-line--3" x1="16" y1="14" x2="14" y2="40" stroke="url(#bpLgV)"/>
            <line class="bp-line bp-line--4" x1="84" y1="18" x2="48" y2="44" stroke="url(#bpLgD2)"/>
            <line class="bp-line bp-line--5" x1="14" y1="40" x2="48" y2="44" stroke="url(#bpLgD1)"/>
            <line class="bp-line bp-line--6" x1="48" y1="44" x2="82" y2="48" stroke="url(#bpLgH)"/>
            <line class="bp-line bp-line--7" x1="48" y1="44" x2="16" y2="78" stroke="url(#bpLgD2)"/>
            <line class="bp-line bp-line--8" x1="48" y1="44" x2="50" y2="82" stroke="url(#bpLgV)"/>
            <line class="bp-line bp-line--9" x1="82" y1="48" x2="50" y2="82" stroke="url(#bpLgD2)"/>
            <line class="bp-line bp-line--10" x1="16" y1="78" x2="82" y2="76" stroke="url(#bpLgH)"/>
            <line class="bp-line bp-line--11" x1="50" y1="82" x2="82" y2="76" stroke="url(#bpLgD1)"/>
          </svg>

          <!-- Node connector dots -->
          <div class="bp-node bp-node--1" style="left:16%;top:14%"></div>
          <div class="bp-node bp-node--2" style="left:54%;top:12%"></div>
          <div class="bp-node bp-node--3" style="left:84%;top:18%"></div>
          <div class="bp-node bp-node--4" style="left:14%;top:40%"></div>
          <div class="bp-node bp-node--5" style="left:48%;top:44%"></div>
          <div class="bp-node bp-node--6" style="left:82%;top:48%"></div>
          <div class="bp-node bp-node--7" style="left:16%;top:78%"></div>
          <div class="bp-node bp-node--8" style="left:50%;top:82%"></div>
          <div class="bp-node bp-node--9" style="left:82%;top:76%"></div>

          <!-- Card 1: Featured Article Card (with AI & Design and Reading Progress indicator) -->
          <div class="bp-card bp-card--featured" data-speed-x="0.012" data-speed-y="0.008" style="--float-dur:6.5s; --float-delay:0.1s; top:8%; left:6%">
            <div class="bp-card-header">
              <span class="bp-card-icon">★</span>
              <span class="bp-card-title">Featured Article</span>
              <span class="bp-card-badge">TRENDING</span>
            </div>
            <div class="bp-featured-content">
              <div class="bp-featured-title">Designing with AI</div>
              <div class="bp-featured-read">5 min read</div>
              <div class="bp-progress"><div class="bp-progress-inner" style="width: 70%"></div></div>
            </div>
          </div>

          <!-- Card 2: Blog Search Component -->
          <div class="bp-card bp-card--search" data-speed-x="-0.008" data-speed-y="0.010" style="--float-dur:7s; --float-delay:0.5s; top:6%; left:42%">
            <div class="bp-card-header">
              <span class="bp-card-icon">🔍</span>
              <span class="bp-card-title">Search Insights</span>
            </div>
            <div class="bp-search-mock">
              <span>Type to search...</span>
            </div>
          </div>

          <!-- Card 3: UX Research Article Card -->
          <div class="bp-card bp-card--research" data-speed-x="0.014" data-speed-y="-0.009" style="--float-dur:8s; --float-delay:1.2s; top:12%; right:6%">
            <div class="bp-card-header">
              <span class="bp-card-icon">📋</span>
              <span class="bp-card-title">UX Research</span>
            </div>
            <div class="bp-research-meta">
              <div class="bp-meta-lbl">User sentiment index</div>
              <div class="bp-meta-val">94.8% SATISFIED</div>
            </div>
          </div>

          <!-- Card 4: Case Study Card -->
          <div class="bp-card bp-card--casestudy" data-speed-x="-0.011" data-speed-y="0.012" style="--float-dur:5.8s; --float-delay:0.3s; top:32%; left:4%">
            <div class="bp-card-header">
              <span class="bp-card-icon">📁</span>
              <span class="bp-card-title">Case Study</span>
            </div>
            <div class="bp-case-mock">
              <div class="bp-case-visual">X</div>
              <span class="bp-case-name">Orbit Finance UI</span>
            </div>
          </div>

          <!-- Card 5: Content Category Tags -->
          <div class="bp-card bp-card--tags" data-speed-x="0.007" data-speed-y="-0.012" style="--float-dur:9s; --float-delay:1.8s; top:30%; left:36%">
            <div class="bp-card-header">
              <span class="bp-card-icon">🏷</span>
              <span class="bp-card-title">Categories</span>
            </div>
            <div class="bp-tag-pills">
              <span class="bp-tag active">UX</span>
              <span class="bp-tag">UI</span>
              <span class="bp-tag">TECH</span>
              <span class="bp-tag">TRENDS</span>
            </div>
          </div>

          <!-- Card 6: Design Trends / Web Design Article -->
          <div class="bp-card bp-card--trends" data-speed-x="0.013" data-speed-y="-0.006" style="--float-dur:7.8s; --float-delay:0.9s; top:34%; right:6%">
            <div class="bp-card-header">
              <span class="bp-card-icon">📈</span>
              <span class="bp-card-title">Design Trends</span>
            </div>
            <div class="bp-trends-content">
              <div class="bp-trend-row">
                <span>Web3 Design</span>
                <span class="trend-up">▲</span>
              </div>
              <div class="bp-trend-row">
                <span>Minimalism</span>
                <span class="trend-up">▲</span>
              </div>
            </div>
          </div>

          <!-- Card 7: Newsletter Subscription Module -->
          <div class="bp-card bp-card--newsletter" data-speed-x="0.009" data-speed-y="0.014" style="--float-dur:6.8s; --float-delay:0s; bottom:14%; left:6%">
            <div class="bp-card-header">
              <span class="bp-card-icon">✉</span>
              <span class="bp-card-title">Newsletter</span>
            </div>
            <div class="bp-news-content">
              <div class="bp-news-input">Enter email...</div>
              <div class="bp-news-btn">SUBSCRIBE</div>
            </div>
          </div>

          <!-- Card 8: Article Statistics Panel -->
          <div class="bp-card bp-card--stats" data-speed-x="0.012" data-speed-y="0.009" style="--float-dur:7.5s; --float-delay:2.2s; bottom:10%; left:40%">
            <div class="bp-card-header">
              <span class="bp-card-icon">📊</span>
              <span class="bp-card-title">Ecosystem Stats</span>
            </div>
            <div class="bp-stats-grid">
              <div class="bp-stat-item">
                <span class="num">14.2K</span>
                <span class="lbl">TOTAL READS</span>
              </div>
              <div class="bp-stat-item">
                <span class="num">412</span>
                <span class="lbl">SHARES</span>
              </div>
            </div>
          </div>

          <!-- Card 9: Content Workflow Diagram -->
          <div class="bp-card bp-card--workflow" data-speed-x="-0.007" data-speed-y="-0.013" style="--float-dur:6.2s; --float-delay:0.7s; bottom:16%; right:6%">
            <div class="bp-card-header">
              <span class="bp-card-icon">⚙</span>
              <span class="bp-card-title">Content Flow</span>
            </div>
            <div class="bp-flow-steps">
              <div class="bp-flow-step">DISCOVER</div>
              <div class="bp-flow-arrow">▼</div>
              <div class="bp-flow-step">WRITE</div>
              <div class="bp-flow-arrow">▼</div>
              <div class="bp-flow-step active">PUBLISH</div>
            </div>
          </div>

        </div>
      </section>

      <!-- Blog Posts List -->
      <section id="blog" class="section">
        <div class="blog-grid">
          ${blogPosts.length === 0 
            ? '<div style="grid-column: 1/-1; text-align: center; color: var(--gray); padding: 80px 0; font-family: monospace; border: 1px dashed var(--border); background: #050505;">NO BLOG POSTS PUBLISHED YET. CHECK BACK SOON.</div>' 
            : blogPosts.map(b => {
                const cover = b.coverImageUrl || "";
                return `
                  <article class="blog-card reveal" data-blog-id="${b.id}">
                    ${cover ? `
                      <div class="blog-card-image">
                        <img src="${cover}" alt="${b.title}" loading="lazy">
                      </div>
                    ` : ''}
                    <div class="blog-card-content">
                      <div class="blog-card-meta">
                        <span class="category">${b.category.toUpperCase()}</span>
                        <span>${b.readTime.toUpperCase()} / ${b.date.toUpperCase()}</span>
                      </div>
                      <h2 class="blog-card-title">${b.title}</h2>
                      <p class="blog-card-desc">${b.desc}</p>
                      <div class="blog-card-footer">
                        READ ARTICLE <span>↗</span>
                      </div>
                    </div>
                  </article>
                `;
              }).join("")}
        </div>
      </section>
    </div>
  `;
};

/**
 * Renders the full blog post detail view.
 */
export const BlogDetail = (b) => {
  const cover = b.coverImageUrl || "";
  
  return `
    <div class="modal-backdrop"></div>
    <article class="case-study-article" data-lenis-prevent>
      <button class="close" aria-label="Close article">CLOSE [ESC]</button>
      
      <div class="blog-detail-article">
        <div class="blog-detail-meta">
          <span>${b.category.toUpperCase()}</span>
          <span class="date">${b.readTime.toUpperCase()} / ${b.date.toUpperCase()}</span>
        </div>
        <h1 class="blog-detail-title">${b.title}</h1>
        
        ${cover ? `
          <div class="blog-detail-hero">
            <img src="${cover}" alt="${b.title}">
          </div>
        ` : ''}
        
        <div class="blog-detail-body">
          ${b.content ? b.content.split("\n\n").map(p => {
            const trimmed = p.trim();
            if (trimmed.startsWith("##")) {
              return `<h2>${trimmed.replace(/^##\s*/, "").trim()}</h2>`;
            }
            if (trimmed.startsWith(">")) {
              return `<blockquote>${trimmed.replace(/^>\s*/, "").trim()}</blockquote>`;
            }
            return `<p>${trimmed}</p>`;
          }).join("") : `<p>${b.desc}</p>`}
        </div>
      </div>
    </article>
  `;
};
