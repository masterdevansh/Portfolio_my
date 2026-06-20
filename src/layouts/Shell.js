import { Navbar } from "../components/Navbar.js";
import { Cursor } from "../components/Cursor.js";
import { Footer } from "../components/Footer.js";

/**
 * Shell layout wrapping the website pages, navigation, loader, cursor and overlays.
 */
export const Shell = (content, navItems, currentPage, settings) => {
  if (currentPage === "admin") {
    return `
      <main style="max-width: 1200px; margin: 40px auto; padding: 0 20px; font-family: sans-serif;">
        <div style="margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 20px;">
          <a href="/" style="font-weight: 800; text-decoration: none; font-size: 16px; color: var(--accent);">← BACK TO PORTFOLIO</a>
          <span style="font-family: monospace; font-size: 12px; color: var(--gray);">ADMIN CONTROL PORTAL</span>
        </div>
        ${content}
      </main>
      <div class="modal" aria-hidden="true"></div>
    `;
  }

  return `
    ${Cursor()}
    ${Navbar(navItems, currentPage, settings)}
    <main>${content}</main>
    ${Footer()}
    
    <div class="quick-nav" aria-hidden="true">
      <div>
        <header>
          <span>QUICK NAVIGATION</span>
          <button>ESC</button>
        </header>
        ${navItems.map((n, i) => {
          const rawHref = n.url || (n.path ? (n.path.startsWith("/") ? n.path : "/" + n.path) : "/");
          let cleanHref = rawHref;
          if (!cleanHref.startsWith("http") && !cleanHref.startsWith("#")) {
            if (cleanHref.endsWith(".html")) cleanHref = cleanHref.slice(0, -5);
            if (!cleanHref.startsWith("/")) cleanHref = "/" + cleanHref;
          }
          if (cleanHref === "/index" || cleanHref === "/home") cleanHref = "/";
          return `
            <a href="${cleanHref}">
              <b>0${i + 1}</b>${n.label}<span>↵</span>
            </a>
          `;
        }).join("")}
      </div>
    </div>
    
    <div class="modal" aria-hidden="true"></div>
  `;
};
