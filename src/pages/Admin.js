import { db } from "../utils/db.js";

/**
 * Checks session authentication status.
 */
export const isAuthenticated = () => {
  return sessionStorage.getItem("devansh_admin_auth") === "true";
};

/**
 * Performs simple secure login validation.
 */
export const login = (username, password) => {
  if (username === "admin" && password === "admin123") {
    sessionStorage.setItem("devansh_admin_auth", "true");
    return true;
  }
  return false;
};

/**
 * Logs out the administrator.
 */
export const logout = () => {
  sessionStorage.removeItem("devansh_admin_auth");
  location.reload();
};

/**
 * Renders the Admin panel interface.
 */
export const Admin = (currentTab = "projects") => {
  const settings = db.getSettings();

  const inlineStyles = `
    <style>
      .admin-container {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        color: #ffffff;
        background: #000000;
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
      }
      .admin-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 2px solid #333;
        padding-bottom: 20px;
        margin-bottom: 30px;
      }
      .admin-title {
        font-size: 24px;
        font-weight: bold;
        letter-spacing: 0.05em;
      }
      .admin-btn {
        background: #246BFD;
        color: #fff;
        border: none;
        padding: 8px 16px;
        cursor: pointer;
        font-size: 14px;
        font-weight: 600;
        transition: opacity 0.2s;
      }
      .admin-btn:hover {
        opacity: 0.9;
      }
      .admin-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .admin-btn-secondary {
        background: #222;
        border: 1px solid #444;
        color: #ccc;
      }
      .admin-btn-danger {
        background: #FF3347;
      }
      .admin-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 30px;
        border-bottom: 1px solid #222;
        padding-bottom: 15px;
      }
      .admin-tab-btn {
        background: transparent;
        color: #888;
        border: none;
        padding: 8px 16px;
        cursor: pointer;
        font-weight: bold;
        font-size: 14px;
      }
      .admin-tab-btn.active {
        color: #fff;
        border-bottom: 2px solid #246BFD;
      }
      .admin-form-group {
        margin-bottom: 20px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .admin-label {
        font-size: 12px;
        font-weight: bold;
        color: #aaa;
        letter-spacing: 0.05em;
      }
      .admin-input, .admin-select, .admin-textarea {
        background: #111;
        border: 1px solid #333;
        color: #fff;
        padding: 10px;
        font-size: 14px;
        width: 100%;
        box-sizing: border-box;
      }
      .admin-input:focus, .admin-select:focus, .admin-textarea:focus {
        border-color: #246BFD;
        outline: none;
      }
      .admin-card {
        background: #0a0a0a;
        border: 1px solid #222;
        padding: 20px;
        margin-bottom: 20px;
      }
      .admin-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
      }
      @media(max-width: 768px) {
        .admin-row {
          grid-template-columns: 1fr;
        }
      }
      .admin-row-three {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 20px;
      }
      @media(max-width: 768px) {
        .admin-row-three {
          grid-template-columns: 1fr;
        }
      }
      .admin-login-box {
        max-width: 400px;
        margin: 100px auto;
        background: #0a0a0a;
        border: 1px solid #222;
        padding: 30px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
      }
      
      /* Search wrapper */
      .admin-search-wrapper {
        margin-bottom: 25px;
      }
      
      /* Image Upload Zone */
      .image-upload-zone {
        border: 2px dashed #333;
        background: #050505;
        padding: 30px;
        text-align: center;
        position: relative;
        cursor: pointer;
        transition: border-color 0.2s, background 0.2s;
      }
      .image-upload-zone.dragover {
        border-color: #246BFD;
        background: #111;
      }
      .image-upload-zone .upload-placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        font-family: monospace;
        font-size: 12px;
        color: #aaa;
      }
      .image-upload-zone .upload-icon {
        font-size: 28px;
        color: #666;
      }
      .image-upload-zone.has-image .upload-placeholder {
        display: none;
      }
      .image-upload-zone .upload-preview-container {
        display: none;
        flex-direction: column;
        align-items: center;
        gap: 15px;
      }
      .image-upload-zone.has-image .upload-preview-container {
        display: flex;
      }
      .upload-preview-img {
        max-width: 100%;
        max-height: 200px;
        object-fit: contain;
        border: 1px solid #222;
      }
      .upload-actions {
        display: flex;
        gap: 10px;
      }
      .upload-progress-container {
        display: none;
        margin-top: 15px;
        flex-direction: column;
        gap: 8px;
      }
      .upload-progress-bar {
        height: 4px;
        background: #246BFD;
        width: 0%;
        transition: width 0.1s ease;
      }
      .upload-progress-text {
        font-family: monospace;
        font-size: 11px;
        color: #888;
      }
      
      /* Skeletons */
      .skeleton {
        background: linear-gradient(90deg, #111 25%, #222 50%, #111 75%);
        background-size: 200% 100%;
        animation: loading-skeleton 1.5s infinite;
        border-radius: 2px;
      }
      .skeleton-card {
        border-color: #222 !important;
        background: #050505 !important;
      }
      @keyframes loading-skeleton {
        0% {
          background-position: 200% 0;
        }
        100% {
          background-position: -200% 0;
        }
      }
      
      /* Confirm Modal & Toast styles */
      .confirm-modal {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 9999;
      }
      .confirm-modal-backdrop {
        position: absolute;
        inset: 0;
        background: rgba(0,0,0,0.85);
        backdrop-filter: blur(5px);
      }
      .confirm-modal-content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #0a0a0a;
        border: 1px solid #333;
        padding: 30px;
        width: 90%;
        max-width: 400px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.8);
        text-align: center;
      }
      .confirm-modal-message {
        font-family: monospace;
        font-size: 14px;
        margin-bottom: 25px;
        line-height: 1.5;
        color: #fff;
      }
      .confirm-modal-actions {
        display: flex;
        justify-content: center;
        gap: 15px;
      }
      .toast-container {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .toast-message {
        background: #111;
        border: 1px solid #333;
        color: #fff;
        padding: 12px 20px;
        font-family: monospace;
        font-size: 13px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        min-width: 250px;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .toast-message.show {
        opacity: 1;
        transform: translateY(0);
      }
      .toast-message.success {
        border-left: 4px solid #246BFD;
      }
      .toast-message.error {
        border-left: 4px solid #FF3347;
      }
      .toast-close {
        background: none;
        border: none;
        color: #888;
        cursor: pointer;
        font-size: 16px;
      }
      .toast-close:hover {
        color: #fff;
      }
    </style>
  `;

  if (!isAuthenticated()) {
    return `
      ${inlineStyles}
      <div class="admin-login-box">
        <h2 style="margin-top: 0; margin-bottom: 20px; text-align: center; letter-spacing: 0.05em;">ADMIN LOGIN</h2>
        <form id="admin-login-form">
          <div class="admin-form-group">
            <label class="admin-label">USERNAME</label>
            <input required type="text" id="login-username" class="admin-input" placeholder="admin">
          </div>
          <div class="admin-form-group">
            <label class="admin-label">PASSWORD</label>
            <input required type="password" id="login-password" class="admin-input" placeholder="admin123">
          </div>
          <button class="admin-btn" type="submit" style="width: 100%; padding: 12px; margin-top: 10px;">AUTHENTICATE</button>
          <p id="login-error" style="color: #FF3347; text-align: center; font-size: 12px; font-weight: bold; margin-top: 15px;"></p>
        </form>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #222; font-size: 12px; color: #666; text-align: center;">
          <p>Default credentials: <strong>admin</strong> / <strong>admin123</strong></p>
        </div>
      </div>
    `;
  }

  // Initialize page and search states if not present
  window.adminState = window.adminState || {
    searchQuery: "",
    projectsPage: 1,
    servicesPage: 1,
    blogPage: 1,
    testimonialsPage: 1,
    loading: false
  };

  const projects = db.getProjects();
  const services = db.getServices();
  const testimonials = db.getTestimonials();
  const blogPosts = db.getBlogPosts();
  const seo = db.getSeo();

  const tabs = [
    { id: "projects", label: "PROJECTS" },
    { id: "services", label: "SERVICES" },
    { id: "blog", label: "BLOG POSTS" },
    { id: "testimonials", label: "TESTIMONIALS" },
    { id: "settings", label: "SETTINGS" },
    { id: "seo", label: "SEO ENGINE" }
  ];

  return `
    ${inlineStyles}
    <div class="admin-container">
      <header class="admin-header">
        <div>
          <div class="admin-title">${settings.site.wordmark}${settings.site.wordmarkAccent}</div>
          <span style="font-size: 12px; color: #888;">SYSTEM CONTROL PANEL</span>
        </div>
        <div style="display: flex; gap: 10px;">
          <button id="admin-reset-btn" class="admin-btn admin-btn-secondary admin-btn-danger">RESET DEFAULTS</button>
          <button id="admin-logout-btn" class="admin-btn admin-btn-secondary">LOGOUT</button>
        </div>
      </header>

      <div class="admin-tabs">
        ${tabs.map(t => `<button class="admin-tab-btn ${currentTab === t.id ? "active" : ""}" data-admin-tab="${t.id}">${t.label}</button>`).join("")}
      </div>

      <div id="admin-tab-content">
        ${window.adminState.loading 
          ? renderSkeleton() 
          : renderTabContent(currentTab, { projects, services, testimonials, blogPosts, settings, seo })}
      </div>
    </div>
  `;
};

/**
 * Renders skeleton screen when loading
 */
function renderSkeleton() {
  return `
    <div style="display: flex; flex-direction: column; gap: 15px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <div class="skeleton" style="width: 250px; height: 25px;"></div>
        <div class="skeleton" style="width: 120px; height: 35px;"></div>
      </div>
      ${[1, 2, 3].map(() => `
        <div class="admin-card skeleton-card" style="display: grid; grid-template-columns: 50px 1fr 150px 220px; align-items: center; gap: 20px;">
          <div class="skeleton" style="width: 30px; height: 20px;"></div>
          <div>
            <div class="skeleton" style="width: 180px; height: 20px; margin-bottom: 8px;"></div>
            <div class="skeleton" style="width: 100px; height: 12px;"></div>
          </div>
          <div class="skeleton" style="width: 80px; height: 16px;"></div>
          <div style="display: flex; gap: 8px; justify-content: flex-end;">
            <div class="skeleton" style="width: 50px; height: 30px;"></div>
            <div class="skeleton" style="width: 30px; height: 30px;"></div>
            <div class="skeleton" style="width: 30px; height: 30px;"></div>
            <div class="skeleton" style="width: 50px; height: 30px;"></div>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

/**
 * Inner tab renderer based on active administrator tab.
 */
function renderTabContent(tab, data) {
  const query = (window.adminState.searchQuery || "").toLowerCase();

  switch (tab) {
    case "projects": {
      if (window.editingProjectId) {
        const isNew = window.editingProjectId === "new";
        
        // Load target project state to transient memory if not already present
        if (!window.currentEditingProject || window.currentEditingProject.id !== window.editingProjectId) {
          let p = data.projects.find(x => x.id === window.editingProjectId);
          if (!p) {
            p = {
              id: "project-" + Date.now(),
              title: "",
              type: "Web Design",
              client: "",
              year: new Date().getFullYear().toString(),
              duration: "",
              tools: "",
              desc: "",
              accent: "#246BFD",
              thumbnail: "",
              sections: []
            };
          }
          window.currentEditingProject = {
            id: p.id,
            title: p.title || "",
            type: p.type || "Web Design",
            client: p.client || "",
            year: p.year || new Date().getFullYear().toString(),
            duration: p.duration || "",
            tools: p.tools || "",
            desc: p.desc || "",
            accent: p.accent || "#246BFD",
            thumbnail: p.thumbnail || p.image || "",
            sections: p.sections || [],
            // Project link fields
            prototypeLink: p.prototypeLink || "",
            behanceLink: p.behanceLink || "",
            dribbbleLink: p.dribbbleLink || "",
            figmaLink: p.figmaLink || "",
            isNew: isNew
          };
        }
        
        return `
          <div class="admin-card" style="max-width: 900px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 15px; margin-bottom: 25px;">
              <h3 style="margin: 0; font-size: 20px;">${isNew ? "ADD NEW PROJECT" : `EDIT PROJECT`}</h3>
              <button type="button" class="admin-btn admin-btn-secondary cancel-edit-btn">← CANCEL & GO BACK</button>
            </div>
            
            <div id="project-editor-form-wrapper">
              ${renderProjectEditorFormInner()}
            </div>
          </div>
        `;
      }

      // Filter and Paginate Projects
      const filtered = data.projects.filter(p => 
        p.title.toLowerCase().includes(query) || 
        (p.tag && p.tag.toLowerCase().includes(query)) || 
        (p.desc && p.desc.toLowerCase().includes(query))
      );

      const itemsPerPage = 5;
      const currentPage = window.adminState.projectsPage || 1;
      const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

      return `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px;">
          <h3 style="margin: 0; font-size: 20px;">MANAGE PROJECTS (${filtered.length})</h3>
          <button id="add-project-btn" class="admin-btn">+ ADD NEW PROJECT</button>
        </div>

        <div class="admin-search-wrapper">
          <input type="text" id="admin-search-input" class="admin-input" placeholder="SEARCH PROJECTS BY NAME OR DESCRIPTION..." value="${window.adminState.searchQuery}">
        </div>
        
        <div style="display: grid; gap: 15px;">
          ${filtered.length === 0 ? '<div class="admin-card" style="text-align: center; color: #888;">NO PROJECTS FOUND.</div>' : ''}
          ${paginated.map((p, i) => {
            const globalIndex = data.projects.indexOf(p);
            const thumb = p.thumbnail || p.image || "";
            return `
              <div class="admin-card" style="display: grid; grid-template-columns: 50px 100px 1fr 130px 220px; align-items: center; gap: 20px; margin-bottom: 0;">
                <span style="font-family: monospace; font-weight: bold; color: #246BFD;">${String(globalIndex + 1).padStart(2, "0")}</span>
                
                <div style="width: 80px; height: 50px; background: #111; border: 1px solid #222; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                  ${thumb 
                    ? `<img src="${thumb}" style="width: 100%; height: 100%; object-fit: cover;">` 
                    : `<span style="font-size: 8px; color: #444; font-family: monospace;">NO IMG</span>`
                  }
                </div>

                <div>
                  <strong style="font-size: 16px; display: block;">${p.title}</strong>
                  <span style="font-size: 12px; color: #888; display: block; margin-top: 3px;">${p.type} / ${p.year}</span>
                </div>
                <div style="font-family: monospace; font-size: 12px; display: flex; align-items: center; gap: 8px;">
                  <span style="display: inline-block; width: 12px; height: 12px; background: ${p.accent || '#246BFD'}; border: 1px solid #444;"></span> ${p.accent || '#246BFD'}
                </div>
                <div style="display: flex; gap: 8px; justify-content: flex-end;">
                  <button class="admin-btn admin-btn-secondary edit-project-btn" data-id="${p.id}">EDIT</button>
                  <button class="admin-btn admin-btn-secondary move-project-up" data-index="${globalIndex}" ${globalIndex === 0 ? "disabled" : ""}>↑</button>
                  <button class="admin-btn admin-btn-secondary move-project-down" data-index="${globalIndex}" ${globalIndex === data.projects.length - 1 ? "disabled" : ""}>↓</button>
                  <button class="admin-btn admin-btn-secondary admin-btn-danger delete-project-btn" data-id="${p.id}">DEL</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        ${renderPagination(filtered.length, currentPage, itemsPerPage)}
      `;
    }

    case "services": {
      if (window.editingServiceIndex !== undefined && window.editingServiceIndex !== null) {
        const isNew = window.editingServiceIndex === "new";
        let s = data.services[window.editingServiceIndex];
        if (!s) {
          s = {
            index: data.services.length + 1,
            title: "",
            price: "",
            desc: "",
            deliverables: ""
          };
        }
        return `
          <div class="admin-card" style="max-width: 900px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 15px; margin-bottom: 25px;">
              <h3 style="margin: 0; font-size: 20px;">${isNew ? "ADD NEW SERVICE" : `EDIT SERVICE`}</h3>
              <button type="button" class="admin-btn admin-btn-secondary cancel-service-edit-btn">← CANCEL & GO BACK</button>
            </div>
            
            <form id="service-editor-form" style="display: grid; gap: 20px;">
              <input type="hidden" name="service_index" value="${window.editingServiceIndex}">
              <input type="hidden" name="is_new" value="${isNew}">
              
              <div class="admin-row">
                <div class="admin-form-group">
                  <label class="admin-label">SERVICE TITLE</label>
                  <input required type="text" name="service_title" value="${s.title}" class="admin-input">
                </div>
                <div class="admin-form-group">
                  <label class="admin-label">STARTING PRICE</label>
                  <input required type="text" name="service_price" value="${s.price}" class="admin-input">
                </div>
              </div>
              
              <div class="admin-form-group">
                <label class="admin-label">DESCRIPTION</label>
                <input required type="text" name="service_desc" value="${s.desc}" class="admin-input">
              </div>
              
              <div class="admin-form-group">
                <label class="admin-label">DELIVERABLES (SEPARATE BY /)</label>
                <input required type="text" name="service_deliverables" value="${s.deliverables}" class="admin-input">
              </div>
              
              <div style="margin-top: 10px; border-top: 1px solid #222; padding-top: 20px; display: flex; gap: 15px;">
                <button type="submit" class="admin-btn" style="padding: 12px 24px;">SAVE SERVICE CHANGES</button>
                <button type="button" class="admin-btn admin-btn-secondary cancel-service-edit-btn" style="padding: 12px 24px;">CANCEL</button>
              </div>
            </form>
          </div>
        `;
      }

      // Filter and Paginate Services
      const filtered = data.services.filter(s => 
        s.title.toLowerCase().includes(query) || 
        s.desc.toLowerCase().includes(query) || 
        s.deliverables.toLowerCase().includes(query)
      );

      const itemsPerPage = 5;
      const currentPage = window.adminState.servicesPage || 1;
      const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

      return `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px;">
          <h3 style="margin: 0; font-size: 20px;">MANAGE SERVICES (${filtered.length})</h3>
          <button id="add-service-btn" class="admin-btn">+ ADD NEW SERVICE</button>
        </div>

        <div class="admin-search-wrapper">
          <input type="text" id="admin-search-input" class="admin-input" placeholder="SEARCH SERVICES BY TITLE, DESC OR DELIVERABLES..." value="${window.adminState.searchQuery}">
        </div>
        
        <div style="display: grid; gap: 15px;">
          ${filtered.length === 0 ? '<div class="admin-card" style="text-align: center; color: #888;">NO SERVICES FOUND.</div>' : ''}
          ${paginated.map((s, i) => {
            const globalIndex = data.services.indexOf(s);
            return `
              <div class="admin-card" style="display: grid; grid-template-columns: 50px 1fr 120px 180px; align-items: center; gap: 20px; margin-bottom: 0;">
                <span style="font-family: monospace; font-weight: bold; color: #246BFD;">${String(globalIndex + 1).padStart(2, "0")}</span>
                <div>
                  <strong style="font-size: 16px; display: block;">${s.title}</strong>
                  <span style="font-size: 12px; color: #888; display: block; margin-top: 3px; max-width: 500px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${s.desc}</span>
                </div>
                <div style="font-family: monospace; font-size: 13px; font-weight: bold; color: #246BFD;">
                  ${s.price}
                </div>
                <div style="display: flex; gap: 8px; justify-content: flex-end;">
                  <button class="admin-btn admin-btn-secondary edit-service-btn" data-index="${globalIndex}">EDIT</button>
                  <button class="admin-btn admin-btn-secondary admin-btn-danger delete-service-btn" data-index="${globalIndex}">DEL</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        ${renderPagination(filtered.length, currentPage, itemsPerPage)}
      `;
    }

    case "blog": {
      if (window.editingBlogId) {
        const isNew = window.editingBlogId === "new";
        
        if (!window.currentEditingBlog || window.currentEditingBlog.id !== window.editingBlogId) {
          let b = data.blogPosts.find(x => x.id === window.editingBlogId);
          if (!b) {
            b = {
              id: "blog-" + Date.now(),
              title: "",
              category: "",
              readTime: "",
              desc: "",
              content: "",
              coverImageUrl: "",
              date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
            };
          }
          window.currentEditingBlog = {
            id: b.id,
            title: b.title || "",
            category: b.category || "",
            readTime: b.readTime || "",
            date: b.date || "",
            desc: b.desc || "",
            content: b.content || "",
            coverImageUrl: b.coverImageUrl || b.cover_image_url || "",
            isNew: isNew
          };
        }
        
        return `
          <div class="admin-card" style="max-width: 900px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 15px; margin-bottom: 25px;">
              <h3 style="margin: 0; font-size: 20px;">${isNew ? "ADD NEW BLOG POST" : `EDIT BLOG POST`}</h3>
              <button type="button" class="admin-btn admin-btn-secondary cancel-blog-edit-btn">← CANCEL & GO BACK</button>
            </div>
            
            <div id="blog-editor-form-wrapper">
              ${renderBlogEditorFormInner()}
            </div>
          </div>
        `;
      }

      // Filter and Paginate Blog Posts
      const filtered = data.blogPosts.filter(b => 
        b.title.toLowerCase().includes(query) || 
        b.category.toLowerCase().includes(query) || 
        b.desc.toLowerCase().includes(query)
      );

      const itemsPerPage = 5;
      const currentPage = window.adminState.blogPage || 1;
      const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

      return `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px;">
          <h3 style="margin: 0; font-size: 20px;">MANAGE BLOG POSTS (${filtered.length})</h3>
          <button id="add-blog-btn" class="admin-btn">+ ADD NEW POST</button>
        </div>

        <div class="admin-search-wrapper">
          <input type="text" id="admin-search-input" class="admin-input" placeholder="SEARCH BLOG BY TITLE, CATEGORY OR BODY..." value="${window.adminState.searchQuery}">
        </div>
        
        <div style="display: grid; gap: 15px;">
          ${filtered.length === 0 ? '<div class="admin-card" style="text-align: center; color: #888;">NO BLOG POSTS FOUND.</div>' : ''}
          ${paginated.map((b, i) => {
            const globalIndex = data.blogPosts.indexOf(b);
            return `
              <div class="admin-card" style="display: grid; grid-template-columns: 50px 1fr 140px 180px; align-items: center; gap: 20px; margin-bottom: 0;">
                <span style="font-family: monospace; font-weight: bold; color: #246BFD;">${String(globalIndex + 1).padStart(2, "0")}</span>
                <div>
                  <strong style="font-size: 16px; display: block;">${b.title}</strong>
                  <span style="font-size: 12px; color: #888; display: block; margin-top: 3px;">${b.category} / ${b.date}</span>
                </div>
                <div style="font-family: monospace; font-size: 12px; color: #ccc;">
                  ${b.readTime}
                </div>
                <div style="display: flex; gap: 8px; justify-content: flex-end;">
                  <button class="admin-btn admin-btn-secondary edit-blog-btn" data-id="${b.id}">EDIT</button>
                  <button class="admin-btn admin-btn-secondary admin-btn-danger delete-blog-btn" data-id="${b.id}">DEL</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        ${renderPagination(filtered.length, currentPage, itemsPerPage)}
      `;
    }

    case "testimonials": {
      if (window.editingTestimonialIndex !== undefined && window.editingTestimonialIndex !== null) {
        const isNew = window.editingTestimonialIndex === "new";
        let t = data.testimonials[window.editingTestimonialIndex];
        if (!t) {
          t = {
            quote: "",
            author: "",
            role: ""
          };
        }
        return `
          <div class="admin-card" style="max-width: 900px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 15px; margin-bottom: 25px;">
              <h3 style="margin: 0; font-size: 20px;">${isNew ? "ADD NEW TESTIMONIAL" : `EDIT TESTIMONIAL`}</h3>
              <button type="button" class="admin-btn admin-btn-secondary cancel-testimonial-edit-btn">← CANCEL & GO BACK</button>
            </div>
            
            <form id="testimonial-editor-form" style="display: grid; gap: 20px;">
              <input type="hidden" name="test_index" value="${window.editingTestimonialIndex}">
              <input type="hidden" name="is_new" value="${isNew}">
              
              <div class="admin-form-group">
                <label class="admin-label">CLIENT QUOTE</label>
                <textarea required name="test_quote" rows="4" class="admin-textarea">${t.quote}</textarea>
              </div>
              
              <div class="admin-row">
                <div class="admin-form-group">
                  <label class="admin-label">CLIENT NAME</label>
                  <input required type="text" name="test_author" value="${t.author}" class="admin-input">
                </div>
                <div class="admin-form-group">
                  <label class="admin-label">ROLE / COMPANY</label>
                  <input required type="text" name="test_role" value="${t.role}" class="admin-input">
                </div>
              </div>
              
              <div style="margin-top: 10px; border-top: 1px solid #222; padding-top: 20px; display: flex; gap: 15px;">
                <button type="submit" class="admin-btn" style="padding: 12px 24px;">SAVE TESTIMONIAL CHANGES</button>
                <button type="button" class="admin-btn admin-btn-secondary cancel-testimonial-edit-btn" style="padding: 12px 24px;">CANCEL</button>
              </div>
            </form>
          </div>
        `;
      }

      // Filter and Paginate Testimonials
      const filtered = data.testimonials.filter(t => 
        t.quote.toLowerCase().includes(query) || 
        t.author.toLowerCase().includes(query) || 
        t.role.toLowerCase().includes(query)
      );

      const itemsPerPage = 5;
      const currentPage = window.adminState.testimonialsPage || 1;
      const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

      return `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px;">
          <h3 style="margin: 0; font-size: 20px;">MANAGE TESTIMONIALS (${filtered.length})</h3>
          <button id="add-testimonial-btn" class="admin-btn">+ ADD NEW TESTIMONIAL</button>
        </div>

        <div class="admin-search-wrapper">
          <input type="text" id="admin-search-input" class="admin-input" placeholder="SEARCH TESTIMONIALS BY AUTHOR, QUOTE OR ROLE..." value="${window.adminState.searchQuery}">
        </div>
        
        <div style="display: grid; gap: 15px;">
          ${filtered.length === 0 ? '<div class="admin-card" style="text-align: center; color: #888;">NO TESTIMONIALS FOUND.</div>' : ''}
          ${paginated.map((t, i) => {
            const globalIndex = data.testimonials.indexOf(t);
            return `
              <div class="admin-card" style="display: grid; grid-template-columns: 50px 1fr 180px; align-items: center; gap: 20px; margin-bottom: 0;">
                <span style="font-family: monospace; font-weight: bold; color: #246BFD;">${String(globalIndex + 1).padStart(2, "0")}</span>
                <div>
                  <strong style="font-size: 15px; display: block;">"${t.quote.slice(0, 80)}${t.quote.length > 80 ? '...' : ''}"</strong>
                  <span style="font-size: 12px; color: #888; display: block; margin-top: 3px;">${t.author} / ${t.role}</span>
                </div>
                <div style="display: flex; gap: 8px; justify-content: flex-end;">
                  <button class="admin-btn admin-btn-secondary edit-testimonial-btn" data-index="${globalIndex}">EDIT</button>
                  <button class="admin-btn admin-btn-secondary admin-btn-danger delete-testimonial-btn" data-index="${globalIndex}">DEL</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        ${renderPagination(filtered.length, currentPage, itemsPerPage)}
      `;
    }

    case "settings":
      return `
        <div style="margin-bottom: 20px;">
          <h3 style="margin: 0; font-size: 20px;">SITE & GENERAL SETTINGS</h3>
        </div>
        <form id="admin-settings-form" style="display: grid; gap: 25px;">
          <div class="admin-card" style="display: grid; gap: 15px;">
            <div style="font-weight: bold; color: #246BFD; border-bottom: 1px solid #222; padding-bottom: 8px;">1. HEADER & META DETAILS</div>
            <div class="admin-row">
              <div class="admin-form-group">
                <label class="admin-label">WORDMARK LOGO</label>
                <input required type="text" name="site_wordmark" value="${data.settings.site.wordmark}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">WORDMARK ACCENT</label>
                <input required type="text" name="site_wordmarkAccent" value="${data.settings.site.wordmarkAccent}" class="admin-input">
              </div>
            </div>
            <div class="admin-row">
              <div class="admin-form-group">
                <label class="admin-label">AVAILABILITY STATUS</label>
                <input required type="text" name="site_availability" value="${data.settings.site.availability}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">LOCATION INFO</label>
                <input required type="text" name="site_location" value="${data.settings.site.location}" class="admin-input">
              </div>
            </div>
            <div class="admin-row">
              <div class="admin-form-group">
                <label class="admin-label">CONTACT EMAIL</label>
                <input required type="email" name="site_email" value="${data.settings.site.email}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">RESUME LINK</label>
                <input required type="text" name="site_resumeUrl" value="${data.settings.site.resumeUrl}" class="admin-input">
              </div>
            </div>
          </div>

          <div class="admin-card" style="display: grid; gap: 15px;">
            <div style="font-weight: bold; color: #246BFD; border-bottom: 1px solid #222; padding-bottom: 8px;">2. HOME PAGE HERO COPY</div>
            <div class="admin-row">
              <div class="admin-form-group">
                <label class="admin-label">HERO LEFT LABEL</label>
                <input required type="text" name="home_heroLabelLeft" value="${data.settings.home.heroLabelLeft}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">HERO RIGHT LABEL</label>
                <input required type="text" name="home_heroLabelRight" value="${data.settings.home.heroLabelRight}" class="admin-input">
              </div>
            </div>
            <div class="admin-row-three">
              <div class="admin-form-group">
                <label class="admin-label">HERO TITLE LINE 1</label>
                <input required type="text" name="home_heroTitle1" value="${data.settings.home.heroTitle1}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">HERO TITLE LINE 2 (OUTLINED)</label>
                <input required type="text" name="home_heroTitle2" value="${data.settings.home.heroTitle2}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">HERO TITLE LINE 3</label>
                <input required type="text" name="home_heroTitle3" value="${data.settings.home.heroTitle3}" class="admin-input">
              </div>
            </div>
            <div class="admin-form-group">
              <label class="admin-label">HERO BRIEF DESCRIPTION</label>
              <input required type="text" name="home_heroDescription" value="${data.settings.home.heroDescription}" class="admin-input">
            </div>
          </div>

          <div class="admin-card" style="display: grid; gap: 15px;">
            <div style="font-weight: bold; color: #246BFD; border-bottom: 1px solid #222; padding-bottom: 8px;">3. ACCENT THEMES (HEX LIST)</div>
            <div class="admin-form-group">
              <label class="admin-label">THEME ACCENTS (SEPARATE BY COMMAS)</label>
              <input required type="text" name="theme_accents" value="${data.settings.theme.accents.join(", ")}" class="admin-input">
            </div>
          </div>

          <div class="admin-card" style="display: grid; gap: 15px;">
            <div style="font-weight: bold; color: #246BFD; border-bottom: 1px solid #222; padding-bottom: 8px;">4. ABOUT PAGE COPY & LISTS</div>
            <div class="admin-row">
              <div class="admin-form-group">
                <label class="admin-label">ABOUT HERO TITLE (HTML ALLOWED)</label>
                <input required type="text" name="about_heroTitle" value="${data.settings.about?.heroTitle || 'DESIGNER.<br>THINKER.<br><i>PROBLEM SOLVER.</i>'}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">ABOUT HERO DESCRIPTION</label>
                <input required type="text" name="about_heroDescription" value="${data.settings.about?.heroDescription || 'I help ambitious teams turn complicated ideas into products people understand, trust and enjoy using.'}" class="admin-input">
              </div>
            </div>
            <div class="admin-row">
              <div class="admin-form-group">
                <label class="admin-label">ABOUT INTRO TITLE (HTML ALLOWED)</label>
                <input required type="text" name="about_introTitle" value="${data.settings.about?.introTitle || 'DESIGN WITH PURPOSE.<br>EXECUTED WITH PRECISION.'}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">ABOUT INTRO PARAGRAPHS (ONE PER LINE)</label>
                <textarea required name="about_introParagraphs" rows="3" class="admin-textarea">${(data.settings.about?.introParagraphs || [
                  "I am Devansh, an independent UI/UX designer working across product strategy, research and interface design. For seven years I have helped teams move from uncertainty to clear digital experiences.",
                  "My work is driven by one belief: premium design is not decoration. It is the careful removal of friction."
                ]).join("\n")}</textarea>
              </div>
            </div>
            <div class="admin-form-group">
              <label class="admin-label">ABOUT TIMELINE (JSON ARRAY FORMAT)</label>
              <textarea required name="about_timeline" rows="6" class="admin-textarea" style="font-family: monospace;">${JSON.stringify(data.settings.about?.timeline || [
                { "period": "2026 / NOW", "role": "INDEPENDENT PRODUCT DESIGNER", "company": "Global product teams and founders" },
                { "period": "2023 / 2026", "role": "LEAD PRODUCT DESIGNER", "company": "Northstar — SaaS products" },
                { "period": "2021 / 2023", "role": "SENIOR UI/UX DESIGNER", "company": "Studio Nine — Digital studio" },
                { "period": "2019 / 2021", "role": "PRODUCT DESIGNER", "company": "Kinetic — Product team" }
              ], null, 2)}</textarea>
              <span style="font-size: 10px; color: #666;">Must be a valid JSON array of objects with keys: period, role, company.</span>
            </div>
            <div class="admin-form-group">
              <label class="admin-label">ABOUT CAPABILITIES (SEPARATE BY COMMAS)</label>
              <input required type="text" name="about_capabilities" value="${(data.settings.about?.capabilities || [
                "PRODUCT STRATEGY", "USER RESEARCH", "UX DESIGN", "UI DESIGN",
                "DESIGN SYSTEMS", "PROTOTYPING", "FIGMA", "FRAMER",
                "PROTOPIE", "RIVE", "NOTION", "MAZE"
              ]).join(", ")}" class="admin-input">
            </div>
          </div>

          <button class="admin-btn" type="submit" style="width: 200px; padding: 12px;">SAVE SETTINGS</button>
        </form>
      `;

    case "seo":
      return `
        <div style="margin-bottom: 20px;">
          <h3 style="margin: 0; font-size: 20px;">SEO ENGINE METADATA</h3>
        </div>
        <form id="admin-seo-form" style="display: grid; gap: 25px;">
          <div class="admin-card" style="display: grid; gap: 15px;">
            <div class="admin-row">
              <div class="admin-form-group">
                <label class="admin-label">META TITLE</label>
                <input required type="text" name="seo_title" value="${data.seo.title}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">CANONICAL URL</label>
                <input required type="text" name="seo_canonicalUrl" value="${data.seo.canonicalUrl}" class="admin-input">
              </div>
            </div>
            <div class="admin-form-group">
              <label class="admin-label">META DESCRIPTION</label>
              <input required type="text" name="seo_description" value="${data.seo.description}" class="admin-input">
            </div>
            <div class="admin-form-group">
              <label class="admin-label">KEYWORDS (SEPARATE BY COMMAS)</label>
              <input required type="text" name="seo_keywords" value="${data.seo.keywords}" class="admin-input">
            </div>
            <div class="admin-row">
              <div class="admin-form-group">
                <label class="admin-label">OG SHARE IMAGE PATH</label>
                <input required type="text" name="seo_ogImage" value="${data.seo.ogImage}" class="admin-input">
              </div>
              <div class="admin-form-group">
                <label class="admin-label">TWITTER CARD TYPE</label>
                <input required type="text" name="seo_twitterCard" value="${data.seo.twitterCard}" class="admin-input">
              </div>
            </div>
            <div class="admin-form-group">
              <label class="admin-label">ROBOTS.TXT RULES</label>
              <textarea name="seo_robots" rows="4" class="admin-textarea" style="font-family: monospace;">${data.seo.robots}</textarea>
            </div>
            <div class="admin-form-group">
              <label class="admin-label">SCHEMA.ORG JSON-LD MARKUP</label>
              <textarea name="seo_schemaMarkup" rows="8" class="admin-textarea" style="font-family: monospace;">${data.seo.schemaMarkup}</textarea>
            </div>
          </div>
          <button class="admin-btn" type="submit" style="width: 200px; padding: 12px;">SAVE SEO ENGINE</button>
        </form>
      `;

    default:
      return ``;
  }
}

/**
 * Renders reusable pagination controls
 */
function renderPagination(totalItems, currentPage, pageSize = 5) {
  const totalPages = Math.ceil(totalItems / pageSize);
  if (totalPages <= 1) return "";
  
  let buttons = "";
  for (let i = 1; i <= totalPages; i++) {
    buttons += `
      <button class="admin-btn ${currentPage === i ? "" : "admin-btn-secondary"} page-btn" data-page="${i}" style="padding: 6px 12px; font-size: 11px;">
        ${i}
      </button>
    `;
  }
  
  return `
    <div style="display: flex; gap: 8px; justify-content: center; margin-top: 25px; align-items: center;">
      <button class="admin-btn admin-btn-secondary prev-page-btn" ${currentPage === 1 ? "disabled" : ""} style="padding: 6px 12px; font-size: 11px;">PREV</button>
      ${buttons}
      <button class="admin-btn admin-btn-secondary next-page-btn" ${currentPage === totalPages ? "disabled" : ""} style="padding: 6px 12px; font-size: 11px;">NEXT</button>
    </div>
  `;
}

/**
 * Success/error toast system notification
 */
export function showToast(message, isError = false) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast-message ${isError ? "error" : "success"}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button class="toast-close">&times;</button>
  `;
  container.appendChild(toast);
  
  toast.querySelector(".toast-close").onclick = () => {
    toast.remove();
  };
  
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);
  
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/**
 * Reusable stylized confirmation dialog
 */
export function showConfirm(message, onConfirm) {
  let modal = document.querySelector(".confirm-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.className = "confirm-modal";
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="confirm-modal-backdrop"></div>
    <div class="confirm-modal-content">
      <p class="confirm-modal-message">${message}</p>
      <div class="confirm-modal-actions">
        <button class="admin-btn admin-btn-danger confirm-yes">YES, DELETE</button>
        <button class="admin-btn admin-btn-secondary confirm-no">CANCEL</button>
      </div>
    </div>
  `;
  
  modal.style.display = "block";
  
  const close = () => {
    modal.style.display = "none";
  };
  
  modal.querySelector(".confirm-no").onclick = close;
  modal.querySelector(".confirm-modal-backdrop").onclick = close;
  modal.querySelector(".confirm-yes").onclick = () => {
    close();
    onConfirm();
  };
}

/**
 * Renders the inside Project Create/Edit form fields with transient memory states
 */
export function renderProjectEditorFormInner() {
  const p = window.currentEditingProject;
  if (!p) return "";
  
  return `
    <form id="project-editor-form" style="display: grid; gap: 20px;" onsubmit="return false;">
      <input type="hidden" name="project_id" value="${p.id}">
      
      <div class="admin-row">
        <div class="admin-form-group">
          <label class="admin-label">PROJECT NAME / TITLE</label>
          <input required type="text" id="edit-proj-title" name="project_title" value="${p.title}" class="admin-input">
        </div>
        <div class="admin-form-group">
          <label class="admin-label">CATEGORY / TYPE</label>
          <select id="edit-proj-type" name="project_type" class="admin-select">
            <option value="Web Design" ${p.type === "Web Design" ? "selected" : ""}>Web Design</option>
            <option value="Mobile Apps" ${p.type === "Mobile Apps" ? "selected" : ""}>Mobile Apps</option>
            <option value="Dashboard" ${p.type === "Dashboard" ? "selected" : ""}>Dashboard</option>
            <option value="SaaS" ${p.type === "SaaS" ? "selected" : ""}>SaaS</option>
            <option value="E-Commerce" ${p.type === "E-Commerce" ? "selected" : ""}>E-Commerce</option>
            <option value="Branding" ${p.type === "Branding" ? "selected" : ""}>Branding</option>
          </select>
        </div>
      </div>
      
      <div class="admin-row-three">
        <div class="admin-form-group">
          <label class="admin-label">CLIENT</label>
          <input required type="text" id="edit-proj-client" name="project_client" value="${p.client}" class="admin-input">
        </div>
        <div class="admin-form-group">
          <label class="admin-label">YEAR</label>
          <input required type="text" id="edit-proj-year" name="project_year" value="${p.year}" class="admin-input">
        </div>
        <div class="admin-form-group">
          <label class="admin-label">DURATION (E.G. 4 WEEKS)</label>
          <input required type="text" id="edit-proj-duration" name="project_duration" value="${p.duration}" class="admin-input">
        </div>
      </div>
      
      <div class="admin-row">
        <div class="admin-form-group">
          <label class="admin-label">TOOLS USED (E.G. FIGMA / REACT)</label>
          <input required type="text" id="edit-proj-tools" name="project_tools" value="${p.tools}" class="admin-input">
        </div>
        <div class="admin-form-group">
          <label class="admin-label">ACCENT COLOR (HEX)</label>
          <input required type="color" id="edit-proj-accent" name="project_accent" value="${p.accent || "#246BFD"}" class="admin-input" style="padding:0; height:40px; cursor:pointer;">
        </div>
      </div>
      
      <div class="admin-form-group">
        <label class="admin-label">PROJECT BRIEF DESCRIPTION</label>
        <textarea required id="edit-proj-desc" name="project_desc" rows="3" class="admin-textarea">${p.desc}</textarea>
      </div>

      <!-- ── Project Links Section ──────────────────────────────── -->
      <div style="border-top: 1px solid #222; padding-top: 20px; margin-top: 10px;">
        <div style="font-weight: bold; color: #246BFD; font-family: monospace; font-size: 13px; margin-bottom: 15px; letter-spacing: 0.05em;">PROJECT LINKS (OPTIONAL)</div>
        <div class="admin-row">
          <div class="admin-form-group">
            <label class="admin-label">PROTOTYPE LINK (E.G. INVISION / MARVEL)</label>
            <input type="url" id="edit-proj-prototype" name="project_prototype" value="${p.prototypeLink || ''}" class="admin-input" placeholder="https://...">
          </div>
          <div class="admin-form-group">
            <label class="admin-label">FIGMA FILE LINK</label>
            <input type="url" id="edit-proj-figma" name="project_figma" value="${p.figmaLink || ''}" class="admin-input" placeholder="https://figma.com/...">
          </div>
        </div>
        <div class="admin-row">
          <div class="admin-form-group">
            <label class="admin-label">BEHANCE PROJECT LINK</label>
            <input type="url" id="edit-proj-behance" name="project_behance" value="${p.behanceLink || ''}" class="admin-input" placeholder="https://behance.net/...">
          </div>
          <div class="admin-form-group">
            <label class="admin-label">DRIBBBLE SHOT LINK</label>
            <input type="url" id="edit-proj-dribbble" name="project_dribbble" value="${p.dribbbleLink || ''}" class="admin-input" placeholder="https://dribbble.com/...">
          </div>
        </div>
      </div>

      <!-- Thumbnail Cover Image Section -->
      <div class="admin-form-group" style="border-top: 1px solid #222; padding-top: 20px; margin-top: 10px;">
        <label class="admin-label">PROJECT THUMBNAIL (MAIN CARD COVER IMAGE)</label>
        <div class="image-upload-zone single-upload-zone ${p.thumbnail ? 'has-image' : ''}" id="project-thumbnail-zone" style="padding: 25px;">
          <input type="file" id="project-thumbnail-input" accept="image/png, image/jpeg, image/webp, image/svg+xml" style="display: none;">
          
          <div class="upload-placeholder" style="pointer-events: none;">
            <span class="upload-icon">↑</span>
            <span>DRAG & DROP IMAGE HERE OR <strong style="color: #246BFD; cursor: pointer; pointer-events: auto;">BROWSE</strong></span>
            <span style="font-size: 10px; color: #666;">JPG, PNG, WEBP, SVG (MAX 5MB)</span>
          </div>
          
          <div class="upload-preview-container">
            <img src="${p.thumbnail || ''}" class="upload-preview-img" alt="Preview">
            <div class="upload-actions">
              <button type="button" class="admin-btn admin-btn-secondary replace-thumbnail-btn">REPLACE IMAGE</button>
              <button type="button" class="admin-btn admin-btn-secondary admin-btn-danger delete-thumbnail-btn">REMOVE</button>
            </div>
          </div>
          
          <div class="upload-progress-container">
            <div class="upload-progress-bar"></div>
            <span class="upload-progress-text">UPLOADING: 0%</span>
          </div>
        </div>
      </div>

      <!-- Project Sections Builder -->
      <div style="border-top: 1px solid #222; padding-top: 25px; margin-top: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
          <h4 style="margin: 0; color: #246BFD; font-size: 16px; font-weight: bold;">PROJECT SECTIONS BUILDER</h4>
          <button type="button" id="add-section-btn" class="admin-btn" style="font-size: 12px; padding: 6px 12px;">+ ADD NEW SECTION</button>
        </div>
        
        <div id="sections-builder-container" style="display: flex; flex-direction: column; gap: 20px;">
          ${p.sections.length === 0 
            ? '<div style="text-align: center; color: #555; padding: 45px; border: 1px dashed #222; background: #050505; font-family: monospace;">NO SECTIONS CREATED YET. CLICK "+ ADD NEW SECTION" TO BEGIN.</div>'
            : p.sections.map((sec, idx) => renderSectionBuilderItem(sec, idx)).join("")
          }
        </div>
      </div>
      
      <div style="margin-top: 30px; border-top: 1px solid #222; padding-top: 20px; display: flex; gap: 15px;">
        <button type="button" id="save-project-form-btn" class="admin-btn" style="padding: 12px 24px;">SAVE PROJECT CHANGES</button>
        <button type="button" class="admin-btn admin-btn-secondary cancel-edit-btn" style="padding: 12px 24px;">CANCEL</button>
      </div>
    </form>
  `;
}

/**
 * Renders a single section builder card item
 */
export function renderSectionBuilderItem(section, sIdx) {
  const images = section.images || [];
  return `
    <div class="section-builder-card" data-section-id="${section.id}" style="border: 1px solid #222; background: #070707; padding: 20px; position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #222; padding-bottom: 10px; margin-bottom: 15px;">
        <span style="font-family: monospace; font-weight: bold; color: #246BFD;">SECTION #${sIdx + 1}</span>
        <div style="display: flex; gap: 8px;">
          <button type="button" class="admin-btn admin-btn-secondary move-section-up" data-index="${sIdx}" ${sIdx === 0 ? "disabled" : ""} style="padding: 4px 8px; font-size: 11px;">↑</button>
          <button type="button" class="admin-btn admin-btn-secondary move-section-down" data-index="${sIdx}" ${sIdx === window.currentEditingProject.sections.length - 1 ? "disabled" : ""} style="padding: 4px 8px; font-size: 11px;">↓</button>
          <button type="button" class="admin-btn admin-btn-secondary admin-btn-danger delete-section-btn" data-index="${sIdx}" style="padding: 4px 8px; font-size: 11px;">DELETE</button>
        </div>
      </div>
      
      <div class="admin-form-group">
        <label class="admin-label">SECTION TITLE</label>
        <input type="text" class="admin-input section-title-input" data-index="${sIdx}" value="${section.title || ''}" placeholder="e.g. User Research / Wireframes / Final UI / User Flows">
      </div>
      
      <div class="admin-form-group">
        <label class="admin-label">DESCRIPTION</label>
        <textarea class="admin-textarea section-desc-input" data-index="${sIdx}" rows="4" placeholder="Enter section description text here...">${section.description || ''}</textarea>
      </div>

      <!-- Multi Image Upload for this section -->
      <div class="admin-form-group" style="margin-top: 15px;">
        <label class="admin-label" style="display: flex; justify-content: space-between; align-items: center;">
          <span>GALLERY IMAGES (${images.length})</span>
          <span style="font-size: 10px; color: #888;">DRAG IMAGES TO REORDER</span>
        </label>
        
        <div class="image-upload-zone section-multi-upload-zone" data-section-index="${sIdx}" style="padding: 15px;">
          <input type="file" class="section-gallery-input" data-section-index="${sIdx}" accept="image/png, image/jpeg, image/webp, image/svg+xml" multiple style="display: none;">
          <div class="upload-placeholder" style="pointer-events: none;">
            <span class="upload-icon" style="font-size: 20px;">↑</span>
            <span>DRAG & DROP IMAGES OR <strong style="color: #246BFD; cursor: pointer; pointer-events: auto;">BROWSE</strong></span>
          </div>
        </div>

        <!-- Section Images Sortable Grid -->
        ${images.length > 0 ? `
          <div class="section-images-grid" data-section-index="${sIdx}" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 15px; margin-top: 15px; background: #030303; border: 1px solid #151515; padding: 15px;">
            ${images.map((img, imgIdx) => `
              <div class="sort-image-card" draggable="true" data-section-index="${sIdx}" data-image-index="${imgIdx}" style="position: relative; background: #111; border: 1px solid #222; cursor: grab; overflow: hidden; display: flex; flex-direction: column; user-select: none;">
                <div style="aspect-ratio: 4/3; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                  <img src="${img.src}" style="width: 100%; height: 100%; object-fit: cover; pointer-events: none;">
                </div>
                
                <!-- Optional Caption Input -->
                <input type="text" class="section-img-caption-input" data-section-index="${sIdx}" data-image-index="${imgIdx}" value="${img.caption || ''}" placeholder="Caption (optional)" style="background: #151515; border: none; border-top: 1px solid #222; color: #ccc; font-size: 10px; padding: 5px; box-sizing: border-box; width: 100%; font-family: monospace;">
                
                <div style="background: rgba(0,0,0,0.95); padding: 4px 6px; display: flex; justify-content: space-between; align-items: center; font-size: 9px; font-family: monospace; border-top: 1px solid #222;">
                  <span style="color: #666;">#${imgIdx + 1}</span>
                  <button type="button" class="delete-section-image-btn" data-section-index="${sIdx}" data-image-index="${imgIdx}" style="background: none; border: none; color: #FF3347; cursor: pointer; padding: 0 4px; font-weight: bold; font-size: 11px;">DEL</button>
                </div>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

/**
 * Renders the inside Blog Create/Edit form fields with transient memory states
 */
export function renderBlogEditorFormInner() {
  const b = window.currentEditingBlog;
  if (!b) return "";

  return `
    <form id="blog-editor-form" style="display: grid; gap: 20px;" onsubmit="return false;">
      <input type="hidden" name="blog_id" value="${b.id}">
      
      <div class="admin-row">
        <div class="admin-form-group">
          <label class="admin-label">BLOG POST TITLE</label>
          <input required type="text" id="edit-blog-title" name="blog_title" value="${b.title}" class="admin-input">
        </div>
        <div class="admin-form-group">
          <label class="admin-label">CATEGORY (E.G. Strategy / Development)</label>
          <input required type="text" id="edit-blog-category" name="blog_category" value="${b.category}" class="admin-input">
        </div>
      </div>
      
      <div class="admin-row">
        <div class="admin-form-group">
          <label class="admin-label">READ TIME (E.G. 5 min read)</label>
          <input required type="text" id="edit-blog-read-time" name="blog_read_time" value="${b.readTime}" class="admin-input">
        </div>
        <div class="admin-form-group">
          <label class="admin-label">PUBLICATION DATE</label>
          <input required type="text" id="edit-blog-date" name="blog_date" value="${b.date}" class="admin-input">
        </div>
      </div>
      
      <div class="admin-form-group">
        <label class="admin-label">SHORT DESCRIPTION</label>
        <textarea required id="edit-blog-desc" name="blog_desc" rows="3" class="admin-textarea">${b.desc}</textarea>
      </div>

      <div class="admin-form-group">
        <label class="admin-label">FULL CONTENT</label>
        <textarea required id="edit-blog-content" name="blog_content" rows="10" class="admin-textarea" style="font-family: monospace; line-height: 1.5;" placeholder="Write your blog content here... Support HTML or plain text.">${b.content || ""}</textarea>
      </div>

      <!-- Cover Image Section -->
      <div class="admin-form-group" style="border-top: 1px solid #222; padding-top: 20px; margin-top: 10px;">
        <label class="admin-label">COVER IMAGE (BLOG HEADER IMAGE)</label>
        <div class="image-upload-zone single-upload-zone ${b.coverImageUrl ? 'has-image' : ''}" id="blog-cover-zone" style="padding: 25px;">
          <input type="file" id="blog-cover-input" accept="image/png, image/jpeg, image/webp, image/svg+xml" style="display: none;">
          
          <div class="upload-placeholder" style="pointer-events: none;">
            <span class="upload-icon">↑</span>
            <span>DRAG & DROP COVER IMAGE HERE OR <strong style="color: #246BFD; cursor: pointer; pointer-events: auto;">BROWSE</strong></span>
            <span style="font-size: 10px; color: #666;">JPG, PNG, WEBP, SVG (MAX 5MB)</span>
          </div>
          
          <div class="upload-preview-container">
            <img src="${b.coverImageUrl || ''}" class="upload-preview-img" alt="Preview">
            <div class="upload-actions">
              <button type="button" class="admin-btn admin-btn-secondary replace-cover-btn">REPLACE IMAGE</button>
              <button type="button" class="admin-btn admin-btn-secondary admin-btn-danger delete-cover-btn">REMOVE</button>
            </div>
          </div>
          
          <div class="upload-progress-container">
            <div class="upload-progress-bar"></div>
            <span class="upload-progress-text">UPLOADING: 0%</span>
          </div>
        </div>
      </div>
      
      <div style="margin-top: 20px; border-top: 1px solid #222; padding-top: 20px; display: flex; gap: 15px;">
        <button type="button" id="save-blog-form-btn" class="admin-btn" style="padding: 12px 24px;">SAVE POST CHANGES</button>
        <button type="button" class="admin-btn admin-btn-secondary cancel-blog-edit-btn" style="padding: 12px 24px;">CANCEL</button>
      </div>
    </form>
  `;
}
