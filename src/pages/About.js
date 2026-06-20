import { SectionTitle } from "../components/SectionTitle.js";

const wrapLines = text => text.split("<br>").map(line => `<span class="reveal-line"><span>${line}</span></span>`).join("");

/**
 * Renders the About page with an interactive floating design playground hero.
 */
export const About = (settings) => {
  const resumeUrl = settings?.site?.resumeUrl || "/resume.pdf";
  const aboutSettings = settings?.about || {};

  const heroTitle = aboutSettings.heroTitle || "DESIGNER.<br>THINKER.<br><i>PROBLEM SOLVER.</i>";
  const heroDescription = aboutSettings.heroDescription || "I help ambitious teams turn complicated ideas into products people understand, trust and enjoy using.";
  const introTitle = aboutSettings.introTitle || "DESIGN WITH PURPOSE.<br>EXECUTED WITH PRECISION.";
  const introParagraphs = aboutSettings.introParagraphs || [
    "I am Devansh, an independent UI/UX designer working across product strategy, research and interface design. For seven years I have helped teams move from uncertainty to clear digital experiences.",
    "My work is driven by one belief: premium design is not decoration. It is the careful removal of friction."
  ];
  const timeline = aboutSettings.timeline || [
    { period: "2026 / NOW", role: "INDEPENDENT PRODUCT DESIGNER", company: "Global product teams and founders" },
    { period: "2023 / 2026", role: "LEAD PRODUCT DESIGNER", company: "Northstar — SaaS products" },
    { period: "2021 / 2023", role: "SENIOR UI/UX DESIGNER", company: "Studio Nine — Digital studio" },
    { period: "2019 / 2021", role: "PRODUCT DESIGNER", company: "Kinetic — Product team" }
  ];
  const capabilities = aboutSettings.capabilities || [
    "PRODUCT STRATEGY", "USER RESEARCH", "UX DESIGN", "UI DESIGN",
    "DESIGN SYSTEMS", "PROTOTYPING", "FIGMA", "FRAMER",
    "PROTOPIE", "RIVE", "NOTION", "MAZE"
  ];

  const designQuotes = [
    "\u201cGood design is as little design as possible.\u201d",
    "\u201cSimplicity is the ultimate sophistication.\u201d",
    "\u201cDetail is not a detail. It makes the design.\u201d",
    "\u201cFocus on the user and all else will follow.\u201d"
  ];

  const principles = [
    { num: "01", title: "USEFUL", desc: "Every element must serve a concrete purpose. No decoration." },
    { num: "02", title: "HONEST", desc: "Never try to make a product look more innovative than it is." },
    { num: "03", title: "INVISIBLE", desc: "Good design remains in the background, out of the user's way." }
  ];

  const clients = ["NORTHSTAR", "PULSE", "ORBIT", "KINETIC", "NINE STUDIO"];

  return `
    <div class="about-page-wrapper">
      <div class="about-grid-bg"></div>
      <div class="about-ambient-glow"></div>
      
      <!-- Custom About Hero with Design Playground -->
      <section class="about-hero-section">
        <!-- Left: Text content -->
        <div class="about-hero-left">
          <div class="about-hero-label">
            <span class="about-hero-num">01</span>
            <small>ABOUT</small>
          </div>
          <h1 class="hero-title about-hero-title">${wrapLines(heroTitle)}</h1>
          <p class="hero-desc about-hero-desc"><span>${heroDescription}</span></p>
          <div class="about-hero-ctas">
            <a href="${resumeUrl}" class="cta-btn primary-btn magnetic" target="_blank" download>VIEW RESUME ↓</a>
            <a href="/contact" class="cta-btn secondary-btn magnetic">WORK TOGETHER ↗</a>
          </div>
        </div>

        <!-- Right: Interactive Floating Design Playground -->
        <div class="design-playground" id="design-playground">
          <!-- Background coordinate grid -->
          <div class="dp-grid"></div>

          <!-- Floating particles -->
          <div class="dp-particles">
            ${Array.from({length: 12}, (_, i) => `<div class="dp-particle" style="--i:${i}; --x:${10 + (i*7)%80}%; --y:${5 + (i*11)%90}%; --d:${3 + i * 0.7}s; --delay:${i * 0.4}s"></div>`).join("")}
          </div>

          <!-- Design Process Flow: Research → Wireframe → Prototype → Test → Launch -->
          <div class="dp-process-flow">
            ${["RESEARCH", "WIREFRAME", "PROTOTYPE", "TEST", "LAUNCH"].map((step, i) => `
              <div class="dp-process-node" style="--i:${i}">
                <div class="dp-node-dot"></div>
                <span>${step}</span>
              </div>
              ${i < 4 ? `<div class="dp-process-connector" style="--i:${i}"></div>` : ""}
            `).join("")}
          </div>

          <!-- Floating UI Cards (mid-layer) -->
          <!-- Card 1: Design System -->
          <div class="dp-card dp-card--system" data-speed-x="0.012" data-speed-y="0.008" style="--float-dur:6s; --float-delay:0s; top:8%; left:5%">
            <div class="dp-card-header">
              <span class="dp-card-icon">❖</span>
              <span class="dp-card-title">Design System</span>
              <span class="dp-card-badge">v2.1</span>
            </div>
            <div class="dp-card-tokens">
              <div class="dp-token" style="--c: var(--accent)">Aa</div>
              <div class="dp-token" style="--c: #fff">Aa</div>
              <div class="dp-token" style="--c: #555">Aa</div>
            </div>
            <div class="dp-card-row"></div>
            <div class="dp-card-row short"></div>
          </div>

          <!-- Card 2: Wireframe -->
          <div class="dp-card dp-card--wire" data-speed-x="-0.010" data-speed-y="0.014" style="--float-dur:7.5s; --float-delay:1s; top:6%; right:4%">
            <div class="dp-card-header">
              <span class="dp-card-icon">⬡</span>
              <span class="dp-card-title">Wireframe</span>
            </div>
            <div class="dp-wire-grid">
              <div></div><div></div><div></div>
              <div class="span2"></div><div></div>
              <div></div><div></div><div></div>
            </div>
          </div>

          <!-- Card 3: User Flow -->
          <div class="dp-card dp-card--flow" data-speed-x="0.015" data-speed-y="-0.010" style="--float-dur:8s; --float-delay:2s; bottom:28%; left:3%">
            <div class="dp-card-header">
              <span class="dp-card-icon">⟶</span>
              <span class="dp-card-title">User Flow</span>
            </div>
            <div class="dp-flow-nodes">
              <div class="dp-flow-node oval">START</div>
              <div class="dp-flow-arrow">→</div>
              <div class="dp-flow-node rect">LOGIN</div>
              <div class="dp-flow-arrow">→</div>
              <div class="dp-flow-node diamond">AUTH?</div>
            </div>
          </div>

          <!-- Card 4: Research Notes -->
          <div class="dp-card dp-card--research" data-speed-x="-0.008" data-speed-y="-0.012" style="--float-dur:5.5s; --float-delay:0.8s; bottom:22%; right:5%">
            <div class="dp-card-header">
              <span class="dp-card-icon">📋</span>
              <span class="dp-card-title">Research Notes</span>
            </div>
            <div class="dp-note-lines">
              <div></div><div class="short"></div>
              <div></div><div class="short accent-line"></div>
              <div class="medium"></div>
            </div>
          </div>

          <!-- Card 5: Component Library (foreground) -->
          <div class="dp-card dp-card--components dp-card--foreground" data-speed-x="0.006" data-speed-y="0.010" style="--float-dur:9s; --float-delay:1.5s; top:40%; left:15%">
            <div class="dp-card-header">
              <span class="dp-card-icon">◻</span>
              <span class="dp-card-title">Components</span>
            </div>
            <div class="dp-comp-grid">
              <div class="dp-comp-btn">BTN</div>
              <div class="dp-comp-input"></div>
              <div class="dp-comp-badge">NEW</div>
              <div class="dp-comp-avatar">D</div>
            </div>
          </div>

          <!-- Card 6: Mobile App Screen -->
          <div class="dp-card dp-card--mobile" data-speed-x="-0.014" data-speed-y="0.006" style="--float-dur:7s; --float-delay:2.5s; top:38%; right:6%">
            <div class="dp-mobile-frame">
              <div class="dp-mobile-notch"></div>
              <div class="dp-mobile-bar"></div>
              <div class="dp-mobile-bar short"></div>
              <div class="dp-mobile-img"></div>
              <div class="dp-mobile-bar" style="width:60%"></div>
            </div>
          </div>

          <!-- Foreground: Floating Figma cursor -->
          <div class="dp-figma-cursor" style="top:52%; left:38%">
            <svg viewBox="0 0 16 22" width="14" height="18">
              <path d="M1 1 L15 8 L9 10 L6 20 Z" fill="var(--accent)" stroke="#000" stroke-width="1.2"/>
            </svg>
            <span>Devansh</span>
          </div>

          <!-- Design token swatch -->
          <div class="dp-token-swatch" style="top:18%; left:42%">
            <div class="dp-swatch-dot" style="background:var(--accent)"></div>
            <div class="dp-swatch-dot" style="background:#fff"></div>
            <div class="dp-swatch-dot" style="background:#333"></div>
            <small>TOKENS</small>
          </div>

          <!-- Grid overlay element -->
          <div class="dp-grid-frame" style="top:60%; left:30%">
            <div class="dp-grid-cols"></div>
          </div>
        </div>
      </section>
      
      <!-- Section 1: Intro & Profile -->
      <section id="about" class="section about-intro-grid">
        
        <!-- Profile Card -->
        <div class="portrait-card">
          <div class="portrait-avatar">
            <span>D</span>
            <div class="avatar-glow"></div>
          </div>
          
          <div class="portrait-status-badge">
            <span class="pulse-dot"></span>
            <span>AVAILABLE FOR SELECT PROJECTS</span>
          </div>
          
          <div class="portrait-quotes">
            ${designQuotes.map((q, i) => `
              <p class="profile-quote-item ${i === 0 ? "active" : ""}">${q}</p>
            `).join("")}
          </div>
          
          <div class="portrait-meta">
            <div>
              <small>LOCATION</small>
              <p>MUMBAI, INDIA</p>
            </div>
            <div>
              <small>ROLE</small>
              <p>PRODUCT DESIGNER</p>
            </div>
          </div>

          <div class="portrait-sig">
            <svg viewBox="0 0 100 30" width="80" height="24">
              <path d="M10 15 Q 30 5, 50 15 T 90 15" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"></path>
              <circle cx="90" cy="15" r="2.5" fill="var(--accent)"></circle>
            </svg>
          </div>
        </div>

        <!-- Copy -->
        <div class="editorial-copy">
          <span>01 / INTRODUCTION</span>
          <h2>${introTitle}</h2>
          ${introParagraphs.map(p => `<p class="intro-p">${p}</p>`).join("")}
          
          <!-- Animated Stats counters -->
          <div class="about-metrics-row">
            <div class="about-metric">
              <div>
                <span class="about-metric-num" data-target="7">0</span><span class="plus">+</span>
              </div>
              <span class="about-metric-lbl">Years Experience</span>
            </div>
            <div class="about-metric">
              <div>
                <span class="about-metric-num" data-target="50">0</span><span class="plus">+</span>
              </div>
              <span class="about-metric-lbl">Projects Delivered</span>
            </div>
            <div class="about-metric">
              <div>
                <span class="about-metric-num" data-target="20">0</span><span class="plus">+</span>
              </div>
              <span class="about-metric-lbl">Happy Clients</span>
            </div>
            <div class="about-metric">
              <div>
                <span class="about-metric-num" data-target="6">0</span><span class="plus">+</span>
              </div>
              <span class="about-metric-lbl">Countries Reached</span>
            </div>
          </div>

          <a class="bracket-link magnetic" href="${resumeUrl}">DOWNLOAD RESUME ↓</a>
        </div>
      </section>

      <!-- Section: Design Principles & Philosophy -->
      <section class="section philosophy-section">
        ${SectionTitle("01.5", "PHILOSOPHY", "HOW I THINK<br>ABOUT PRODUCT.")}
        
        <div class="principles-grid">
          ${principles.map(p => `
            <div class="principle-card reveal">
              <span>${p.num}</span>
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Section: Trust & Partners (Logos marquee) -->
      <section class="section partner-section">
        <div class="partner-ticker">
          <div class="ticker-wrapper">
            ${clients.map(c => `<span>${c}</span>`).join("")}
            ${clients.map(c => `<span>${c}</span>`).join("")}
          </div>
        </div>
      </section>
      
      <!-- Section 2: Experience -->
      <section class="section experience-section">
        ${SectionTitle("02", "EXPERIENCE", "SEVEN YEARS OF<br>BUILDING BETTER.")}
        
        <div class="timeline-wrapper">
          <div class="timeline-progress-line-outer">
            <div class="timeline-progress-line-inner"></div>
          </div>
          
          <div class="timeline">
            ${timeline.map((x, i) => `
              <article class="reveal" style="--index: ${i}">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                  <span>${x.period}</span>
                  <h3>${x.role}</h3>
                  <p>${x.company}</p>
                </div>
                <b>↗</b>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
      
      <!-- Section 3: Capabilities -->
      <section class="section capabilities-section">
        ${SectionTitle("03", "CAPABILITIES", "TOOLS CHANGE.<br>THINKING SCALES.")}
        
        <div class="skills">
          ${capabilities.map((x, i) => `
            <span class="reveal">
              <div class="skill-info">
                <small>${String(i + 1).padStart(2, "0")}</small>
                <b>${x}</b>
              </div>
              <div class="skill-progress-bar-outer">
                <div class="skill-progress-bar-inner" style="--val: ${80 + (i * 3) % 15}%"></div>
              </div>
            </span>
          `).join("")}
        </div>
      </section>

      <!-- Section 4: Inspiring Quote Section -->
      <section class="section quote-section-large">
        <blockquote class="about-quote-reveal">
          \u201cGOOD DESIGN MAKES THE COMPLEX FEEL OBVIOUS.\u201d
        </blockquote>
        <span class="quote-author">\u2014 DEVANSH / THE PURPOSE OF DESIGN</span>
      </section>
    </div>
  `;
};
