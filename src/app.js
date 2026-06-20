import { db } from "./utils/db.js";
import gsap from "gsap";
import { Shell } from "./layouts/Shell.js";
import { drawColorWheel, hexToHsl, hslToHex, getHslFromCoords } from "./utils/color.js";
import { Home } from "./pages/Home.js";
import { About } from "./pages/About.js";
import { Work } from "./pages/Work.js";
import { CaseStudies } from "./pages/CaseStudies.js";
import { Services } from "./pages/Services.js";
import { Contact } from "./pages/Contact.js";
import { Placeholder } from "./pages/Placeholder.js";
import { Blog, BlogDetail } from "./pages/Blog.js";
import { Admin, isAuthenticated, login, logout, showToast, showConfirm, renderProjectEditorFormInner, renderBlogEditorFormInner } from "./pages/Admin.js";
import { Modal } from "./components/Modal.js";
import { initMotion } from "./animations/index.js";

// 1. Initialize Page Context & Databases
const page = document.body.dataset.page || "home";
const app = document.querySelector("#app");

let projects = [];
let settings = {};
let navigation = [];
let socials = [];
let seo = {};
let savedAccent = "#246BFD";

function loadStateFromCache() {
  projects = db.getProjects();
  settings = db.getSettings();
  navigation = db.getNavigation();
  socials = db.getSocials();
  seo = db.getSeo();
}
loadStateFromCache();

// 2. SEO Tags Automator
function updateSEO() {
  const currentSettings = db.getSettings();
  const currentSeo = db.getSeo();
  document.title = (page === "home") ? currentSeo.title : `${page.charAt(0).toUpperCase() + page.slice(1).replace("-", " ")} — ${currentSettings.site?.wordmark || 'DEVANSH'}${currentSettings.site?.wordmarkAccent || 'DESIGN'}`;
  
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement("meta");
    metaDesc.setAttribute("name", "description");
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute("content", currentSeo.description);

  let metaKeywords = document.querySelector('meta[name="keywords"]');
  if (!metaKeywords) {
    metaKeywords = document.createElement("meta");
    metaKeywords.setAttribute("name", "keywords");
    document.head.appendChild(metaKeywords);
  }
  metaKeywords.setAttribute("content", currentSeo.keywords);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", `${currentSeo.canonicalUrl}/${page === "home" ? "" : page + ".html"}`);
}

// Initialize Admin Dashboard State
window.adminState = window.adminState || {
  searchQuery: "",
  projectsPage: 1,
  servicesPage: 1,
  blogPage: 1,
  testimonialsPage: 1,
  loading: false
};

// Simulated Loading Spinner state for premium UI transitions
function triggerLoadingState(callback) {
  window.adminState.loading = true;
  renderPage();
  bindAdminEvents();
  setTimeout(() => {
    window.adminState.loading = false;
    renderPage();
    bindAdminEvents();
    if (callback) callback();
  }, 200);
}

// 3. Page Router Rendering
const renderPage = () => {
  const currentProjects = db.getProjects();
  const currentServices = db.getServices();
  const currentTestimonials = db.getTestimonials();
  const currentSettings = db.getSettings();
  const currentSocials = db.getSocials();
  const currentNavigation = db.getNavigation();
  const currentBlogPosts = db.getBlogPosts();

  // Filter out draft projects on public facing pages
  const publishedProjects = currentProjects.filter(p => p.status === 'published');

  let content = "";
  switch (page) {
    case "home":
      content = Home(publishedProjects, currentTestimonials, currentSettings);
      break;
    case "about":
      content = About(currentSettings);
      break;
    case "work":
      content = Work(publishedProjects);
      break;
    case "case-studies":
      content = CaseStudies(publishedProjects);
      break;
    case "services":
      content = Services(currentServices);
      break;
    case "contact":
      content = Contact(currentSocials, currentSettings);
      break;
    case "blog":
      content = Blog(currentBlogPosts);
      break;
    case "admin":
      content = Admin(window.currentAdminTab || "projects");
      break;
    default:
      content = Placeholder(page);
  }
  app.innerHTML = Shell(content, currentNavigation, page, currentSettings);
};

// ── Supabase startup check & hydration flow ──
async function init() {
  console.log("Supabase Startup Check: Syncing database state...");
  try {
    const synced = await db.fetchAndSyncAll();
    if (synced) {
      console.log("Supabase Startup Success: Database is connected and cache synced.");
    } else {
      console.warn("Supabase Startup Warn: Sync returned false. Using offline local storage cache.");
    }
  } catch (err) {
    console.error("Supabase Startup Error: Database sync failed:", err);
  }
  loadStateFromCache();
  savedAccent = localStorage.getItem("accent") || settings.theme?.currentAccent || "#246BFD";
  document.documentElement.style.setProperty("--accent", savedAccent);
  updateSEO();
  renderPage();
  bindAdminEvents();
  if (page !== 'admin') {
    initGlobalCursorGlow();
    initColorPicker();
    initMotion();
    if (page === 'home') {
      initHeroEffects();
    } else if (page === 'about') {
      initAboutEffects();
    } else if (page === 'services') {
      initServicesEffects();
    } else if (page === 'blog') {
      initBlogEffects();
    }
  }
}
init();

// 4. Case Studies Modal Manager
// NOTE: always query live — renderPage() replaces innerHTML so any
// cached reference becomes a detached (dead) element.
function getModal() {
  return document.querySelector(".modal");
}

function openProject(id) {
  const currentProjects = db.getProjects();
  const p = currentProjects.find(x => x.id === id);
  if (!p) { console.warn("openProject: no project found for id", id); return; }

  // Apply project-specific accent color
  if (p.accent) {
    document.documentElement.style.setProperty("--accent", p.accent);
  }

  const modalContainer = getModal();
  if (!modalContainer) { console.error("openProject: .modal element not found in DOM"); return; }

  modalContainer.innerHTML = Modal(p, currentProjects);
  modalContainer.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  window.lenis?.stop();

  const article = modalContainer.querySelector("article");
  if (article) {
    // Reset scroll position on open
    article.scrollTop = 0;
    article.setAttribute("tabindex", "-1");
    article.focus();
  }

  modalContainer.querySelector(".close").onclick = closeModal;
  modalContainer.querySelector(".modal-backdrop").onclick = closeModal;

  const nextBtn = modalContainer.querySelector(".next");
  if (nextBtn) {
    nextBtn.onclick = () => openProject(nextBtn.dataset.nextId);
  }
}

function openBlogDetail(id) {
  const currentBlogPosts = db.getBlogPosts();
  const b = currentBlogPosts.find(x => x.id === id);
  if (!b) { console.warn("openBlogDetail: no blog found for id", id); return; }

  const modalContainer = getModal();
  if (!modalContainer) { console.error("openBlogDetail: .modal element not found in DOM"); return; }

  modalContainer.innerHTML = BlogDetail(b);
  modalContainer.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  window.lenis?.stop();

  const article = modalContainer.querySelector("article");
  if (article) {
    article.scrollTop = 0;
    article.setAttribute("tabindex", "-1");
    article.focus();
  }

  modalContainer.querySelector(".close").onclick = closeModal;
  modalContainer.querySelector(".modal-backdrop").onclick = closeModal;
}

function closeModal() {
  const modalContainer = getModal();
  if (modalContainer) modalContainer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
  window.lenis?.start();
  
  // Restore global accent theme
  document.documentElement.style.setProperty("--accent", savedAccent);
}

function toggleQuickNav(open = true) {
  document.querySelector(".quick-nav").setAttribute("aria-hidden", String(!open));
}

// Global Lightbox Utility
function openLightbox(src) {
  let lb = document.querySelector(".lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `
      <div class="lightbox-backdrop"></div>
      <div class="lightbox-content">
        <button class="lightbox-close">&times;</button>
        <img class="lightbox-img" src="" alt="Zoomed view">
      </div>
    `;
    document.body.appendChild(lb);
    lb.querySelector(".lightbox-close").onclick = () => lb.classList.remove("active");
    lb.querySelector(".lightbox-backdrop").onclick = () => lb.classList.remove("active");
  }
  lb.querySelector(".lightbox-img").src = src;
  lb.classList.add("active");
}

// 5. Global Event Listener Routing
document.addEventListener("click", async e => {
  // Case Study clicks
  const projEl = e.target.closest("[data-project]");
  if (projEl && page !== "admin") {
    openProject(projEl.dataset.project);
  }

  // Blog clicks
  const blogEl = e.target.closest("[data-blog-id]");
  if (blogEl && page !== "admin") {
    openBlogDetail(blogEl.dataset.blogId);
  }

  // Lightbox viewer triggers
  const lightboxTrigger = e.target.closest(".lightbox-trigger");
  if (lightboxTrigger) {
    openLightbox(lightboxTrigger.src);
  }

  // Work Filters
  const filterBtn = e.target.closest("[data-filter]");
  if (filterBtn) {
    document.querySelectorAll("[data-filter]").forEach(x => x.classList.toggle("active", x === filterBtn));
    document.querySelectorAll(".project-card").forEach(x => {
      x.hidden = filterBtn.dataset.filter !== "ALL" && x.dataset.type !== filterBtn.dataset.filter;
    });
  }

  // Quick Nav / Hamburger
  if (e.target.closest(".quick-trigger")) toggleQuickNav(true);
  if (e.target.closest(".quick-nav button")) toggleQuickNav(false);
  if (e.target.closest(".menu")) document.querySelector(".nav-links").classList.toggle("open");

  // Accent Switcher click event is now handled inside initColorPicker() to toggle the dropdown panel

  // Admin Tab Switch
  const adminTabBtn = e.target.closest("[data-admin-tab]");
  if (adminTabBtn) {
    window.currentAdminTab = adminTabBtn.dataset.adminTab;
    window.adminState.searchQuery = "";
    window.adminState.projectsPage = 1;
    window.adminState.servicesPage = 1;
    window.adminState.blogPage = 1;
    window.adminState.testimonialsPage = 1;
    triggerLoadingState();
  }

  // Project re-ordering / actions
  if (e.target.closest(".move-project-up")) {
    const idx = parseInt(e.target.closest(".move-project-up").dataset.index);
    if (idx > 0) {
      const pList = db.getProjects();
      [pList[idx], pList[idx - 1]] = [pList[idx - 1], pList[idx]];
      const orderedIds = pList.map(p => p._supabaseId || p.id);
      
      window.adminState.loading = true;
      renderPage();
      bindAdminEvents();
      
      try {
        await db.saveProjectOrderToSupabase(orderedIds);
        showToast("PROJECT RE-ORDERED ✓");
      } catch (err) {
        console.error("Failed to reorder projects:", err);
        showToast("FAILED TO RE-ORDER PROJECTS.", true);
      } finally {
        window.adminState.loading = false;
        renderPage();
        bindAdminEvents();
      }
    }
  }

  if (e.target.closest(".move-project-down")) {
    const idx = parseInt(e.target.closest(".move-project-down").dataset.index);
    const pList = db.getProjects();
    if (idx < pList.length - 1) {
      [pList[idx], pList[idx + 1]] = [pList[idx + 1], pList[idx]];
      const orderedIds = pList.map(p => p._supabaseId || p.id);
      
      window.adminState.loading = true;
      renderPage();
      bindAdminEvents();
      
      try {
        await db.saveProjectOrderToSupabase(orderedIds);
        showToast("PROJECT RE-ORDERED ✓");
      } catch (err) {
        console.error("Failed to reorder projects:", err);
        showToast("FAILED TO RE-ORDER PROJECTS.", true);
      } finally {
        window.adminState.loading = false;
        renderPage();
        bindAdminEvents();
      }
    }
  }

  if (e.target.closest(".delete-project-btn")) {
    const id = e.target.closest(".delete-project-btn").dataset.id;
    showConfirm("Are you sure you want to delete this project?", async () => {
      try {
        await db.deleteProjectFromSupabase(id);
        triggerLoadingState(() => {
          showToast("PROJECT DELETED PERMANENTLY.");
        });
      } catch (err) {
        console.error("Failed to delete project:", err);
        showToast("FAILED TO DELETE PROJECT FROM SUPABASE.", true);
      }
    });
  }

  if (e.target.closest("#add-project-btn")) {
    window.editingProjectId = "new";
    triggerLoadingState();
  }

  if (e.target.closest(".edit-project-btn")) {
    const id = e.target.closest(".edit-project-btn").dataset.id;
    window.editingProjectId = id;
    triggerLoadingState();
  }

  if (e.target.closest(".cancel-edit-btn")) {
    window.editingProjectId = null;
    window.currentEditingProject = null;
    triggerLoadingState();
  }

  // Services CRUD Clicks
  if (e.target.closest("#add-service-btn")) {
    window.editingServiceIndex = "new";
    triggerLoadingState();
  }

  if (e.target.closest(".edit-service-btn")) {
    window.editingServiceIndex = e.target.closest(".edit-service-btn").dataset.index;
    triggerLoadingState();
  }

  if (e.target.closest(".cancel-service-edit-btn")) {
    window.editingServiceIndex = null;
    triggerLoadingState();
  }

  if (e.target.closest(".delete-service-btn")) {
    const idx = parseInt(e.target.closest(".delete-service-btn").dataset.index);
    showConfirm("Are you sure you want to delete this service?", async () => {
      try {
        const service = db.getServices()[idx];
        await db.deleteServiceFromSupabase(service.id);
        triggerLoadingState(() => {
          showToast("SERVICE DELETED PERMANENTLY.");
        });
      } catch (err) {
        console.error("Failed to delete service:", err);
        showToast("FAILED TO DELETE SERVICE FROM SUPABASE.", true);
      }
    });
  }

  // Blog CRUD Clicks
  if (e.target.closest("#add-blog-btn")) {
    window.editingBlogId = "new";
    triggerLoadingState();
  }

  if (e.target.closest(".edit-blog-btn")) {
    window.editingBlogId = e.target.closest(".edit-blog-btn").dataset.id;
    triggerLoadingState();
  }

  if (e.target.closest(".cancel-blog-edit-btn")) {
    window.editingBlogId = null;
    triggerLoadingState();
  }

  if (e.target.closest(".delete-blog-btn")) {
    const id = e.target.closest(".delete-blog-btn").dataset.id;
    showConfirm("Are you sure you want to delete this blog post?", async () => {
      try {
        await db.deleteBlogFromSupabase(id);
        triggerLoadingState(() => {
          showToast("BLOG POST DELETED PERMANENTLY.");
        });
      } catch (err) {
        console.error("Failed to delete blog post:", err);
        showToast("FAILED TO DELETE BLOG POST FROM SUPABASE.", true);
      }
    });
  }

  // Testimonials CRUD Clicks
  if (e.target.closest("#add-testimonial-btn")) {
    window.editingTestimonialIndex = "new";
    triggerLoadingState();
  }

  if (e.target.closest(".edit-testimonial-btn")) {
    window.editingTestimonialIndex = e.target.closest(".edit-testimonial-btn").dataset.index;
    triggerLoadingState();
  }

  if (e.target.closest(".cancel-testimonial-edit-btn")) {
    window.editingTestimonialIndex = null;
    triggerLoadingState();
  }

  if (e.target.closest(".delete-testimonial-btn")) {
    const idx = parseInt(e.target.closest(".delete-testimonial-btn").dataset.index);
    showConfirm("Are you sure you want to delete this testimonial?", async () => {
      try {
        const testimonial = db.getTestimonials()[idx];
        await db.deleteTestimonialFromSupabase(testimonial.id);
        triggerLoadingState(() => {
          showToast("TESTIMONIAL DELETED PERMANENTLY.");
        });
      } catch (err) {
        console.error("Failed to delete testimonial:", err);
        showToast("FAILED TO DELETE TESTIMONIAL FROM SUPABASE.", true);
      }
    });
  }

  if (e.target.closest("#admin-logout-btn")) {
    logout();
  }

  if (e.target.closest("#admin-reset-btn")) {
    showConfirm("Restore all defaults and erase admin changes?", () => {
      db.reset();
    });
  }
});

// Keyboard Nav
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal();
    toggleQuickNav(false);
    
    // Close lightbox
    const lb = document.querySelector(".lightbox");
    if (lb && lb.classList.contains("active")) {
      lb.classList.remove("active");
    }

    if (page === "admin") {
      window.editingProjectId = null;
      window.currentEditingProject = null;
      window.editingServiceIndex = null;
      window.editingBlogId = null;
      window.editingTestimonialIndex = null;
      triggerLoadingState();
    }
  }
  if (e.ctrlKey && e.key.toLowerCase() === "k") {
    e.preventDefault();
    toggleQuickNav(true);
  }
  const focusEl = e.target.closest?.("[data-project]");
  if (focusEl && e.key === "Enter" && page !== "admin") {
    openProject(focusEl.dataset.project);
  }
});

// 6. Admin Forms Event Bindings
function bindAdminEvents() {
  if (page !== "admin") return;

  const loginForm = document.querySelector("#admin-login-form");
  if (loginForm) {
    loginForm.onsubmit = e => {
      e.preventDefault();
      const u = loginForm.querySelector("#login-username").value;
      const p = loginForm.querySelector("#login-password").value;
      if (login(u, p)) {
        renderPage();
        bindAdminEvents();
      } else {
        loginForm.querySelector("#login-error").textContent = "INVALID USERNAME OR PASSWORD.";
      }
    };
  }

  // Search input preservation
  const searchInput = document.querySelector("#admin-search-input");
  if (searchInput) {
    searchInput.oninput = e => {
      window.adminState.searchQuery = e.target.value;
      
      if (window.currentAdminTab === "projects") window.adminState.projectsPage = 1;
      if (window.currentAdminTab === "services") window.adminState.servicesPage = 1;
      if (window.currentAdminTab === "blog") window.adminState.blogPage = 1;
      if (window.currentAdminTab === "testimonials") window.adminState.testimonialsPage = 1;

      const tabContent = document.querySelector("#admin-tab-content");
      if (tabContent) {
        tabContent.innerHTML = Admin(window.currentAdminTab || "projects")
          .split('<div id="admin-tab-content">')[1]
          .split('</div>\n    </div>')[0];
        
        const newSearchInput = document.querySelector("#admin-search-input");
        if (newSearchInput) {
          newSearchInput.focus();
          newSearchInput.setSelectionRange(newSearchInput.value.length, newSearchInput.value.length);
        }
        bindAdminEvents();
      }
    };
  }

  // Pagination clicks
  const tabContentEl = document.querySelector("#admin-tab-content");
  if (tabContentEl) {
    tabContentEl.querySelectorAll(".page-btn").forEach(btn => {
      btn.onclick = () => {
        const pageNum = parseInt(btn.dataset.page);
        setPage(pageNum);
      };
    });
    
    const prevBtn = tabContentEl.querySelector(".prev-page-btn");
    if (prevBtn) {
      prevBtn.onclick = () => {
        setPage(getCurrentPage() - 1);
      };
    }
    
    const nextBtn = tabContentEl.querySelector(".next-page-btn");
    if (nextBtn) {
      nextBtn.onclick = () => {
        setPage(getCurrentPage() + 1);
      };
    }
  }

  function getCurrentPage() {
    if (window.currentAdminTab === "projects") return window.adminState.projectsPage;
    if (window.currentAdminTab === "services") return window.adminState.servicesPage;
    if (window.currentAdminTab === "blog") return window.adminState.blogPage;
    if (window.currentAdminTab === "testimonials") return window.adminState.testimonialsPage;
    return 1;
  }
  
  function setPage(num) {
    if (window.currentAdminTab === "projects") window.adminState.projectsPage = num;
    if (window.currentAdminTab === "services") window.adminState.servicesPage = num;
    if (window.currentAdminTab === "blog") window.adminState.blogPage = num;
    if (window.currentAdminTab === "testimonials") window.adminState.testimonialsPage = num;
    triggerLoadingState();
  }

  // Project Editor Drag-and-Drop & Galleries upload logic
  bindProjectFormEvents();
  bindBlogFormEvents();

  function bindProjectFormEvents() {
    const p = window.currentEditingProject;
    if (!p) return;

    // 1. Single thumbnail upload zone
    const thumbZone = document.querySelector("#project-thumbnail-zone");
    const thumbInput = document.querySelector("#project-thumbnail-input");
    if (thumbZone && thumbInput) {
      ['dragenter', 'dragover'].forEach(name => {
        thumbZone.addEventListener(name, e => {
          e.preventDefault();
          thumbZone.classList.add("dragover");
        }, false);
      });
      ['dragleave', 'drop'].forEach(name => {
        thumbZone.addEventListener(name, e => {
          e.preventDefault();
          thumbZone.classList.remove("dragover");
        }, false);
      });
      thumbZone.addEventListener("drop", e => {
        e.preventDefault();
        if (e.dataTransfer.files.length > 0) {
          handleSingleImage(e.dataTransfer.files[0]);
        }
      }, false);

      thumbZone.onclick = e => {
        if (e.target.closest(".replace-thumbnail-btn")) {
          thumbInput.click();
          return;
        }
        if (e.target.closest(".delete-thumbnail-btn")) {
          p.thumbnail = "";
          refreshProjectForm();
          showToast("THUMBNAIL IMAGE REMOVED.");
          return;
        }
        if (e.target.closest(".upload-progress-container") || e.target.closest(".upload-actions")) return;
        thumbInput.click();
      };

      thumbInput.onchange = e => {
        if (e.target.files.length > 0) {
          handleSingleImage(e.target.files[0]);
        }
      };

      function handleSingleImage(file) {
        if (!validateFile(file)) return;
        
        const progressContainer = thumbZone.querySelector(".upload-progress-container");
        const progressBar = thumbZone.querySelector(".upload-progress-bar");
        const progressText = thumbZone.querySelector(".upload-progress-text");
        
        progressContainer.style.display = "flex";
        progressBar.style.width = "0%";
        progressText.textContent = "UPLOADING: 0%";
        
        simulateUploadProgress(progressBar, progressText, () => {
          compressImage(file, base64 => {
            p.thumbnail = base64;
            refreshProjectForm();
            showToast("THUMBNAIL UPLOADED & COMPRESSED.");
          });
        });
      }
    }

    // 2. Sections Builder buttons and events
    const addSectionBtn = document.querySelector("#add-section-btn");
    if (addSectionBtn) {
      addSectionBtn.onclick = e => {
        e.preventDefault();
        p.sections.push({
          id: "sec-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9),
          title: "",
          description: "",
          images: []
        });
        refreshProjectForm();
        showToast("NEW SECTION ADDED.");
      };
    }

    document.querySelectorAll(".delete-section-btn").forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        const idx = parseInt(btn.dataset.index);
        p.sections.splice(idx, 1);
        refreshProjectForm();
        showToast("SECTION REMOVED.");
      };
    });

    document.querySelectorAll(".move-section-up").forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        const idx = parseInt(btn.dataset.index);
        if (idx > 0) {
          [p.sections[idx], p.sections[idx - 1]] = [p.sections[idx - 1], p.sections[idx]];
          refreshProjectForm();
          showToast("SECTION MOVED UP.");
        }
      };
    });

    document.querySelectorAll(".move-section-down").forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        const idx = parseInt(btn.dataset.index);
        if (idx < p.sections.length - 1) {
          [p.sections[idx], p.sections[idx + 1]] = [p.sections[idx + 1], p.sections[idx]];
          refreshProjectForm();
          showToast("SECTION MOVED DOWN.");
        }
      };
    });

    // 3. Multi-image galleries per section
    document.querySelectorAll(".section-multi-upload-zone").forEach(zone => {
      const secIdx = parseInt(zone.dataset.sectionIndex);
      const input = zone.querySelector(".section-gallery-input");
      
      ['dragenter', 'dragover'].forEach(name => {
        zone.addEventListener(name, e => {
          e.preventDefault();
          zone.classList.add("dragover");
        }, false);
      });
      ['dragleave', 'drop'].forEach(name => {
        zone.addEventListener(name, e => {
          e.preventDefault();
          zone.classList.remove("dragover");
        }, false);
      });
      zone.addEventListener("drop", e => {
        e.preventDefault();
        if (e.dataTransfer.files.length > 0) {
          handleSectionMultiImages(e.dataTransfer.files, secIdx);
        }
      }, false);

      zone.onclick = e => {
        if (e.target.closest(".section-gallery-input")) return;
        input.click();
      };

      input.onchange = e => {
        if (e.target.files.length > 0) {
          handleSectionMultiImages(e.target.files, secIdx);
        }
      };
    });

    function handleSectionMultiImages(files, secIdx) {
      let remaining = files.length;
      let count = 0;
      showToast(`COMPRESSING & UPLOADING ${files.length} IMAGES...`);
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!validateFile(file)) {
          remaining--;
          continue;
        }
        compressImage(file, base64 => {
          p.sections[secIdx].images.push({
            src: base64,
            caption: ""
          });
          count++;
          remaining--;
          if (remaining === 0) {
            refreshProjectForm();
            showToast(`ADDED ${count} IMAGES TO SECTION.`);
          }
        });
      }
    }

    // 4. Sort image card drag & drop
    document.querySelectorAll(".sort-image-card").forEach(card => {
      card.ondragstart = e => {
        e.dataTransfer.setData("text/plain", JSON.stringify({
          sectionIndex: parseInt(card.dataset.sectionIndex),
          imageIndex: parseInt(card.dataset.imageIndex)
        }));
        card.style.opacity = "0.4";
      };
      card.ondragend = () => {
        card.style.opacity = "1";
      };
      card.ondragover = e => {
        e.preventDefault();
      };
      card.ondrop = e => {
        e.preventDefault();
        try {
          const data = JSON.parse(e.dataTransfer.getData("text/plain"));
          const targetSecIdx = parseInt(card.dataset.sectionIndex);
          const targetImgIdx = parseInt(card.dataset.imageIndex);
          
          if (data.sectionIndex === targetSecIdx && data.imageIndex !== targetImgIdx) {
            const list = p.sections[targetSecIdx].images;
            const [movedItem] = list.splice(data.imageIndex, 1);
            list.splice(targetImgIdx, 0, movedItem);
            refreshProjectForm();
            showToast("IMAGE REORDERED.");
          }
        } catch (err) {
          console.error(err);
        }
      };
    });

    // 5. Delete individual gallery images
    document.querySelectorAll(".delete-section-image-btn").forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        e.stopPropagation();
        const secIdx = parseInt(btn.dataset.sectionIndex);
        const imgIdx = parseInt(btn.dataset.imageIndex);
        p.sections[secIdx].images.splice(imgIdx, 1);
        refreshProjectForm();
        showToast("IMAGE REMOVED FROM SECTION.");
      };
    });

    // 6. Text input sync (core fields + project links)
    const inputs = [
      { id: "edit-proj-title", prop: "title" },
      { id: "edit-proj-type", prop: "type" },
      { id: "edit-proj-client", prop: "client" },
      { id: "edit-proj-year", prop: "year" },
      { id: "edit-proj-duration", prop: "duration" },
      { id: "edit-proj-tools", prop: "tools" },
      { id: "edit-proj-accent", prop: "accent" },
      { id: "edit-proj-desc", prop: "desc" },
      { id: "edit-proj-prototype", prop: "prototypeLink" },
      { id: "edit-proj-behance", prop: "behanceLink" },
      { id: "edit-proj-dribbble", prop: "dribbbleLink" },
      { id: "edit-proj-figma", prop: "figmaLink" }
    ];
    inputs.forEach(item => {
      const el = document.getElementById(item.id);
      if (el) {
        el.oninput = () => {
          p[item.prop] = el.value;
        };
      }
    });

    // Sync section titles, descriptions and captions on input
    document.querySelectorAll(".section-title-input").forEach(el => {
      el.oninput = () => {
        const idx = parseInt(el.dataset.index);
        p.sections[idx].title = el.value;
      };
    });
    
    document.querySelectorAll(".section-desc-input").forEach(el => {
      el.oninput = () => {
        const idx = parseInt(el.dataset.index);
        p.sections[idx].description = el.value;
      };
    });

    document.querySelectorAll(".section-img-caption-input").forEach(el => {
      el.oninput = () => {
        const secIdx = parseInt(el.dataset.sectionIndex);
        const imgIdx = parseInt(el.dataset.imageIndex);
        p.sections[secIdx].images[imgIdx].caption = el.value;
      };
    });

    // 7. Save form action click handler
    const saveBtn = document.querySelector("#save-project-form-btn");
    if (saveBtn) {
      saveBtn.onclick = async e => {
        e.preventDefault();
        try {
          // Sync latest typed values into transient state
          p.title = document.querySelector("#edit-proj-title")?.value || p.title;
          p.type = document.querySelector("#edit-proj-type")?.value || p.type;
          p.client = document.querySelector("#edit-proj-client")?.value || p.client;
          p.year = document.querySelector("#edit-proj-year")?.value || p.year;
          p.duration = document.querySelector("#edit-proj-duration")?.value || p.duration;
          p.tools = document.querySelector("#edit-proj-tools")?.value || p.tools;
          p.accent = document.querySelector("#edit-proj-accent")?.value || p.accent;
          p.desc = document.querySelector("#edit-proj-desc")?.value || p.desc;
          // Sync project link fields
          p.prototypeLink = document.querySelector("#edit-proj-prototype")?.value || p.prototypeLink || "";
          p.behanceLink = document.querySelector("#edit-proj-behance")?.value || p.behanceLink || "";
          p.dribbbleLink = document.querySelector("#edit-proj-dribbble")?.value || p.dribbbleLink || "";
          p.figmaLink = document.querySelector("#edit-proj-figma")?.value || p.figmaLink || "";

          // Disable button and show loading state
          saveBtn.disabled = true;
          saveBtn.textContent = "SAVING TO SUPABASE...";

          await db.saveProjectToSupabase(p);
          showToast("PROJECT SAVED TO SUPABASE ✓");

          window.editingProjectId = null;
          window.currentEditingProject = null;
          triggerLoadingState();
        } catch (err) {
          showToast("FAILED TO SAVE PROJECT.", true);
          console.error("Failed to save project to Supabase:", err);
          saveBtn.disabled = false;
          saveBtn.textContent = "SAVE PROJECT CHANGES";
        }
      };
    }
  }

  function refreshProjectForm() {
    const wrapper = document.querySelector("#project-editor-form-wrapper");
    if (wrapper) {
      wrapper.innerHTML = renderProjectEditorFormInner();
      bindProjectFormEvents();
    }
  }

  function bindBlogFormEvents() {
    const b = window.currentEditingBlog;
    if (!b) return;

    // 1. Cover image upload zone
    const coverZone = document.querySelector("#blog-cover-zone");
    const coverInput = document.querySelector("#blog-cover-input");
    if (coverZone && coverInput) {
      ['dragenter', 'dragover'].forEach(name => {
        coverZone.addEventListener(name, e => {
          e.preventDefault();
          coverZone.classList.add("dragover");
        }, false);
      });
      ['dragleave', 'drop'].forEach(name => {
        coverZone.addEventListener(name, e => {
          e.preventDefault();
          coverZone.classList.remove("dragover");
        }, false);
      });
      coverZone.addEventListener("drop", e => {
        e.preventDefault();
        if (e.dataTransfer.files.length > 0) {
          handleBlogCover(e.dataTransfer.files[0]);
        }
      }, false);

      coverZone.onclick = e => {
        if (e.target.closest(".replace-cover-btn")) {
          coverInput.click();
          return;
        }
        if (e.target.closest(".delete-cover-btn")) {
          b.coverImageUrl = "";
          refreshBlogForm();
          showToast("COVER IMAGE REMOVED.");
          return;
        }
        if (e.target.closest(".upload-progress-container") || e.target.closest(".upload-actions")) return;
        coverInput.click();
      };

      coverInput.onchange = e => {
        if (e.target.files.length > 0) {
          handleBlogCover(e.target.files[0]);
        }
      };

      function handleBlogCover(file) {
        if (!validateFile(file)) return;
        
        const progressContainer = coverZone.querySelector(".upload-progress-container");
        const progressBar = coverZone.querySelector(".upload-progress-bar");
        const progressText = coverZone.querySelector(".upload-progress-text");
        
        progressContainer.style.display = "flex";
        progressBar.style.width = "0%";
        progressText.textContent = "UPLOADING: 0%";
        
        simulateUploadProgress(progressBar, progressText, () => {
          compressImage(file, base64 => {
            b.coverImageUrl = base64;
            refreshBlogForm();
            showToast("COVER IMAGE UPLOADED.");
          });
        });
      }
    }

    // 2. Sync text inputs
    const inputs = [
      { id: "edit-blog-title", prop: "title" },
      { id: "edit-blog-category", prop: "category" },
      { id: "edit-blog-read-time", prop: "readTime" },
      { id: "edit-blog-date", prop: "date" },
      { id: "edit-blog-desc", prop: "desc" },
      { id: "edit-blog-content", prop: "content" }
    ];
    inputs.forEach(item => {
      const el = document.getElementById(item.id);
      if (el) {
        el.oninput = () => {
          b[item.prop] = el.value;
        };
      }
    });

    // 3. Save blog form action click handler
    const saveBlogBtn = document.querySelector("#save-blog-form-btn");
    if (saveBlogBtn) {
      saveBlogBtn.onclick = async e => {
        e.preventDefault();
        try {
          // Sync values
          b.title = document.querySelector("#edit-blog-title")?.value || b.title;
          b.category = document.querySelector("#edit-blog-category")?.value || b.category;
          b.readTime = document.querySelector("#edit-blog-read-time")?.value || b.readTime;
          b.date = document.querySelector("#edit-blog-date")?.value || b.date;
          b.desc = document.querySelector("#edit-blog-desc")?.value || b.desc;
          b.content = document.querySelector("#edit-blog-content")?.value || b.content;

          // Validation
          if (!b.title || !b.category || !b.readTime || !b.date || !b.desc || !b.content) {
            showToast("ALL FIELDS ARE REQUIRED BEFORE SAVING.", true);
            return;
          }

          saveBlogBtn.disabled = true;
          saveBlogBtn.textContent = "SAVING TO SUPABASE...";

          await db.saveBlogToSupabase(b, b.isNew);
          showToast("BLOG POST SAVED TO SUPABASE ✓");

          window.editingBlogId = null;
          window.currentEditingBlog = null;
          triggerLoadingState();
        } catch (err) {
          showToast("FAILED TO SAVE BLOG POST.", true);
          console.error("Failed to save blog post to Supabase:", err);
          saveBlogBtn.disabled = false;
          saveBlogBtn.textContent = "SAVE POST CHANGES";
        }
      };
    }
  }

  function refreshBlogForm() {
    const wrapper = document.querySelector("#blog-editor-form-wrapper");
    if (wrapper) {
      wrapper.innerHTML = renderBlogEditorFormInner();
      bindBlogFormEvents();
    }
  }

  function validateFile(file) {
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
    if (!validTypes.includes(file.type)) {
      showToast("INVALID FILE TYPE. ONLY JPG, PNG, WEBP, AND SVG ALLOWED.", true);
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("FILE EXCEEDS 5MB LIMIT.", true);
      return false;
    }
    return true;
  }

  function simulateUploadProgress(progressBar, progressText, callback) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      progressBar.style.width = `${progress}%`;
      progressText.textContent = `UPLOADING: ${progress}%`;
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(callback, 100);
      }
    }, 40);
  }

  function compressImage(file, callback) {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        const maxDim = 800; // optimized size for local storage quota
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        
        // Compress to jpeg format with 0.6 quality for optimal size
        const base64 = canvas.toDataURL("image/jpeg", 0.6);
        callback(base64);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Form Submissions
  const servicesEditorForm = document.querySelector("#service-editor-form");
  if (servicesEditorForm) {
    servicesEditorForm.onsubmit = async e => {
      e.preventDefault();
      const saveBtn = servicesEditorForm.querySelector("button[type='submit']");
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = "SAVING TO SUPABASE...";
      }
      try {
        const formData = new FormData(servicesEditorForm);
        const isNew = formData.get("is_new") === "true";
        const serviceIdx = formData.get("service_index");
        
        const serviceData = {
          id: isNew ? undefined : db.getServices()[parseInt(serviceIdx)]?.id,
          index: isNew ? db.getServices().length + 1 : parseInt(serviceIdx) + 1,
          title: formData.get("service_title"),
          price: formData.get("service_price"),
          desc: formData.get("service_desc"),
          deliverables: formData.get("service_deliverables")
        };

        if (!serviceData.title || !serviceData.price || !serviceData.desc || !serviceData.deliverables) {
          showToast("ALL FIELDS ARE REQUIRED BEFORE SAVING.", true);
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = "SAVE SERVICE CHANGES";
          }
          return;
        }

        await db.saveServiceToSupabase(serviceData, isNew);
        showToast("SERVICE SAVED TO SUPABASE ✓");

        window.editingServiceIndex = null;
        triggerLoadingState();
      } catch (err) {
        showToast("FAILED TO SAVE SERVICE.", true);
        console.error("Failed to save service to Supabase:", err);
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.textContent = "SAVE SERVICE CHANGES";
        }
      }
    };
  }

  const testimonialEditorForm = document.querySelector("#testimonial-editor-form");
  if (testimonialEditorForm) {
    testimonialEditorForm.onsubmit = async e => {
      e.preventDefault();
      const saveBtn = testimonialEditorForm.querySelector("button[type='submit']");
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = "SAVING TO SUPABASE...";
      }
      try {
        const formData = new FormData(testimonialEditorForm);
        const isNew = formData.get("is_new") === "true";
        const testIdx = formData.get("test_index");

        const testimonialData = {
          id: isNew ? undefined : db.getTestimonials()[parseInt(testIdx)]?.id,
          quote: formData.get("test_quote"),
          author: formData.get("test_author"),
          role: formData.get("test_role")
        };

        if (!testimonialData.quote || !testimonialData.author || !testimonialData.role) {
          showToast("ALL FIELDS ARE REQUIRED BEFORE SAVING.", true);
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = "SAVE TESTIMONIAL CHANGES";
          }
          return;
        }

        await db.saveTestimonialToSupabase(testimonialData, isNew);
        showToast("TESTIMONIAL SAVED TO SUPABASE ✓");

        window.editingTestimonialIndex = null;
        triggerLoadingState();
      } catch (err) {
        showToast("FAILED TO SAVE TESTIMONIAL.", true);
        console.error("Failed to save testimonial to Supabase:", err);
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.textContent = "SAVE TESTIMONIAL CHANGES";
        }
      }
    };
  }

  const settingsForm = document.querySelector("#admin-settings-form");
  if (settingsForm) {
    settingsForm.onsubmit = async e => {
      e.preventDefault();
      const saveBtn = settingsForm.querySelector("button[type='submit']");
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = "SAVING TO SUPABASE...";
      }
      try {
        const formData = new FormData(settingsForm);
        
        let timelineData = [];
        try {
          timelineData = JSON.parse(formData.get("about_timeline"));
          if (!Array.isArray(timelineData)) {
            showToast("ABOUT TIMELINE MUST BE A VALID JSON ARRAY.", true);
            if (saveBtn) {
              saveBtn.disabled = false;
              saveBtn.textContent = "SAVE SETTINGS";
            }
            return;
          }
        } catch (jsonErr) {
          showToast("INVALID JSON FORMAT FOR ABOUT TIMELINE.", true);
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = "SAVE SETTINGS";
          }
          return;
        }

        const updated = {
          theme: {
            accents: formData.get("theme_accents").split(",").map(x => x.trim()),
            currentAccent: savedAccent
          },
          site: {
            wordmark: formData.get("site_wordmark"),
            wordmarkAccent: formData.get("site_wordmarkAccent"),
            availability: formData.get("site_availability"),
            location: formData.get("site_location"),
            email: formData.get("site_email"),
            resumeUrl: formData.get("site_resumeUrl")
          },
          home: {
            heroLabelLeft: formData.get("home_heroLabelLeft"),
            heroLabelRight: formData.get("home_heroLabelRight"),
            heroTitle1: formData.get("home_heroTitle1"),
            heroTitle2: formData.get("home_heroTitle2"),
            heroTitle3: formData.get("home_heroTitle3"),
            heroDescription: formData.get("home_heroDescription"),
            philosophyQuote: settings.home.philosophyQuote,
            philosophyAuthor: settings.home.philosophyAuthor
          },
          about: {
            heroTitle: formData.get("about_heroTitle"),
            heroDescription: formData.get("about_heroDescription"),
            introTitle: formData.get("about_introTitle"),
            introParagraphs: formData.get("about_introParagraphs").split("\n").map(x => x.trim()).filter(Boolean),
            timeline: timelineData,
            capabilities: formData.get("about_capabilities").split(",").map(x => x.trim()).filter(Boolean)
          }
        };

        if (!updated.site.wordmark || !updated.site.email || !updated.home.heroTitle1 || !updated.home.heroDescription || !updated.about.heroTitle) {
          showToast("REQUIRED FIELDS ARE EMPTY.", true);
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = "SAVE SETTINGS";
          }
          return;
        }

        await db.saveSettingsToSupabase(updated);
        showToast("SITE SETTINGS SAVED TO SUPABASE ✓");
        setTimeout(() => location.reload(), 1000);
      } catch (err) {
        showToast("FAILED TO SAVE SITE SETTINGS.", true);
        console.error("Failed to save settings to Supabase:", err);
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.textContent = "SAVE SETTINGS";
        }
      }
    };
  }

  const seoForm = document.querySelector("#admin-seo-form");
  if (seoForm) {
    seoForm.onsubmit = async e => {
      e.preventDefault();
      const saveBtn = seoForm.querySelector("button[type='submit']");
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = "SAVING TO SUPABASE...";
      }
      try {
        const formData = new FormData(seoForm);
        const updated = {
          title: formData.get("seo_title"),
          description: formData.get("seo_description"),
          keywords: formData.get("seo_keywords"),
          ogImage: formData.get("seo_ogImage"),
          twitterCard: formData.get("seo_twitterCard"),
          canonicalUrl: formData.get("seo_canonicalUrl"),
          robots: formData.get("seo_robots"),
          schemaMarkup: formData.get("seo_schemaMarkup")
        };

        if (!updated.title || !updated.description || !updated.canonicalUrl) {
          showToast("REQUIRED SEO FIELDS ARE EMPTY.", true);
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = "SAVE SEO ENGINE";
          }
          return;
        }

        await db.saveSeoToSupabase(updated);
        showToast("SEO CONFIG SAVED TO SUPABASE ✓");
      } catch (err) {
        showToast("FAILED TO SAVE SEO CONFIG.", true);
        console.error("Failed to save SEO config to Supabase:", err);
      } finally {
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.textContent = "SAVE SEO ENGINE";
        }
      }
    };
  }
}
bindAdminEvents();

// 8. Form submissions listener (Contact page form submit)
if (page !== "admin") {
  document.querySelector("form")?.addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.target;
    const formNote = form.querySelector(".form-note");
    const submitBtn = form.querySelector("button.submit");

    if (formNote) {
      formNote.textContent = "SENDING MESSAGE...";
      formNote.style.color = "#888";
    }
    if (submitBtn) submitBtn.disabled = true;

    try {
      const formData = new FormData(form);
      const name = formData.get("name");
      const email = formData.get("email");
      const service = formData.get("service");
      const project = formData.get("project");

      if (!name || !email || !project) {
        if (formNote) {
          formNote.textContent = "PLEASE FILL ALL REQUIRED FIELDS.";
          formNote.style.color = "#FF3347";
        }
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      await db.submitContactMessage({
        name,
        email,
        subject: service || "General Inquiry",
        message: project
      });

      if (formNote) {
        formNote.textContent = "THANK YOU. YOUR MESSAGE HAS BEEN SENT SUCCESSFULLY ✓";
        formNote.style.color = "var(--accent)";
      }
      form.reset();
    } catch (err) {
      console.error(err);
      if (formNote) {
        formNote.textContent = "FAILED TO SEND MESSAGE. PLEASE TRY AGAIN.";
        formNote.style.color = "#FF3347";
      }
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  // 9. Start motion/animations
  addEventListener("mousemove", e => {
    document.documentElement.style.setProperty("--x", `${e.clientX}px`);
    document.documentElement.style.setProperty("--y", `${e.clientY}px`);
  });

  // ESC closes modal
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && getModal()?.getAttribute("aria-hidden") === "false") {
      closeModal();
    }
  });

  initMotion();
}

// ── Redesigned Hero Interactive & Dynamic Effects ──
function initHeroEffects() {
  // 1. Typing Animation for Headline
  const textContainer = document.querySelector(".rotating-headline .typing-text");
  if (textContainer) {
    const roles = [
      "UI/UX Designer",
      "Product Designer",
      "Design Systems Expert",
      "Web Experience Designer",
      "Interface Architect"
    ];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let speed = 80;

    function runTypist() {
      const currentRole = roles[wordIdx];
      if (isDeleting) {
        textContainer.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
        speed = 40;
      } else {
        textContainer.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
        speed = 80;
      }

      if (!isDeleting && charIdx === currentRole.length) {
        speed = 2500; // Pause at full word
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % roles.length;
        speed = 300; // Pause before typing next word
      }

      setTimeout(runTypist, speed);
    }
    runTypist();
  }

  // 2. Cycling Fade Animation for Taglines
  const taglines = document.querySelectorAll(".tagline-container .hero-tagline");
  if (taglines.length > 1) {
    let activeIdx = 0;
    setInterval(() => {
      taglines[activeIdx].classList.remove("active");
      activeIdx = (activeIdx + 1) % taglines.length;
      taglines[activeIdx].classList.add("active");
    }, 4500);
  }

  // 3. Page-Load Count-Up Animation for Metrics
  const metrics = document.querySelectorAll(".metric-number");
  metrics.forEach(el => {
    const target = parseInt(el.getAttribute("data-target"), 10) || 0;
    const duration = 1600;
    const startTime = performance.now();

    function animateCount(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuad
      const eased = progress * (2 - progress);
      const currentVal = Math.floor(eased * target);
      el.textContent = currentVal;

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(animateCount);
  });

  // 4. Parallax 3D Hover & Cursor Follow for Interactive Canvas
  const canvas = document.querySelector(".interactive-canvas");
  if (canvas) {
    const layers = canvas.querySelectorAll(".floating-layer");
    const cursor = canvas.querySelector(".floating-cursor-wrapper");

    canvas.addEventListener("mousemove", e => {
      const rect = canvas.getBoundingClientRect();
      const posX = e.clientX - rect.left;
      const posY = e.clientY - rect.top;

      // Normalized coordinates from -1 to 1
      const normX = (posX / rect.width) * 2 - 1;
      const normY = (posY / rect.height) * 2 - 1;

      // Canvas container 3D Tilt
      canvas.style.transform = `rotateY(${normX * 6}deg) rotateX(${-normY * 6}deg)`;

      // Elements translate based on speeds
      layers.forEach(layer => {
        const speed = parseFloat(layer.getAttribute("data-speed")) || 0.05;
        const tx = normX * speed * 70;
        const ty = normY * speed * 70;
        layer.style.transform = `translate3d(${tx}px, ${ty}px, 20px) rotateY(${normX * 6}deg) rotateX(${-normY * 6}deg)`;
      });

      // Cursor follower
      if (cursor) {
        const speed = parseFloat(cursor.getAttribute("data-speed")) || 0.12;
        const cx = normX * speed * 130;
        const cy = normY * speed * 130;
        cursor.style.transform = `translate3d(${cx}px, ${cy}px, 40px)`;
      }
    });

    canvas.addEventListener("mouseleave", () => {
      canvas.style.transform = "rotateY(0deg) rotateX(0deg)";
      layers.forEach(layer => {
        layer.style.transform = "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)";
      });
      if (cursor) {
        cursor.style.transform = "translate3d(0, 0, 0)";
      }
    });
  }
}

// ── Redesigned About Interactive & Dynamic Effects ──
function initAboutEffects() {
  const hero = document.querySelector(".about-hero-section");
  if (hero) {
    setTimeout(() => {
      hero.classList.add("is-visible");
    }, 100);
  }

  // 1. Mouse move spotlight tracking
  const wrapper = document.querySelector(".about-page-wrapper");
  if (wrapper) {
    window.addEventListener("mousemove", e => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      wrapper.style.setProperty("--mouse-x", `${x}px`);
      wrapper.style.setProperty("--mouse-y", `${y}px`);
    });
  }

  // 2. Scroll triggered count-up counters
  gsap.utils.toArray(".about-metric-num").forEach(el => {
    const target = parseInt(el.getAttribute("data-target"), 10) || 0;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true
      },
      onUpdate: () => {
        el.textContent = Math.floor(obj.val);
      }
    });
  });

  // 3. Cycling profile quotes
  const quotes = document.querySelectorAll(".profile-quote-item");
  if (quotes.length > 1) {
    let activeIdx = 0;
    setInterval(() => {
      quotes[activeIdx].classList.remove("active");
      activeIdx = (activeIdx + 1) % quotes.length;
      quotes[activeIdx].classList.add("active");
    }, 3000);
  }

  // 4. Timeline scroll progress line
  const timeline = document.querySelector(".timeline-wrapper");
  const progressLine = document.querySelector(".timeline-progress-line-inner");
  if (timeline && progressLine) {
    gsap.fromTo(progressLine, 
      { scaleY: 0 },
      { 
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "top 70%",
          end: "bottom 70%",
          scrub: true
        }
      }
    );
  }

  // 5. Timeline articles reveal triggers
  gsap.utils.toArray(".timeline article").forEach(item => {
    gsap.fromTo(item,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "top 85%",
          once: true
        }
      }
    );
  });

  // 6. Capability progress bar animation
  gsap.utils.toArray(".skills span").forEach(span => {
    const bar = span.querySelector(".skill-progress-bar-inner");
    if (bar) {
      gsap.fromTo(bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: span,
            start: "top 90%",
            once: true
          }
        }
      );
    }
  });

  // 7. Large Quote Reveal
  const quote = document.querySelector(".about-quote-reveal");
  if (quote) {
    gsap.fromTo(quote,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: quote,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // Directly reveal about title text lines
  gsap.fromTo(".about-hero-title .reveal-line > span",
    { yPercent: 105 },
    {
      yPercent: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.35
    }
  );

  // 8. Design Playground — mouse parallax reactive cards
  initDesignPlayground();
}

/**
 * Design Playground: interactive parallax floating cards.
 * Uses GPU-friendly `translate3d` transforms only.
 */
function initDesignPlayground() {
  const playground = document.getElementById("design-playground");
  if (!playground) return;

  // Get all parallax-participating elements
  const cards = playground.querySelectorAll(".dp-card[data-speed-x]");
  const cursor = playground.querySelector(".dp-figma-cursor");
  const tokenSwatch = playground.querySelector(".dp-token-swatch");
  const gridFrame  = playground.querySelector(".dp-grid-frame");

  // Store base positions for each card (no DOM read inside rAF)
  const cardData = Array.from(cards).map(card => ({
    el: card,
    sx: parseFloat(card.dataset.speedX || 0),
    sy: parseFloat(card.dataset.speedY || 0),
    cx: 0, cy: 0,
  }));

  // Smooth lag tracking
  let mx = 0, my = 0;            // raw normalized pointer position (-1..1)
  let smx = 0, smy = 0;         // smoothed values
  const LERP = 0.06;

  // Get playground center for relative calculations
  function getCenter() {
    const rect = playground.getBoundingClientRect();
    return { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2, w: rect.width, h: rect.height };
  }

  let center = getCenter();
  window.addEventListener("resize", () => { center = getCenter(); }, { passive: true });

  // Listen on the whole page, not just inside the playground (more natural)
  document.addEventListener("mousemove", e => {
    mx = (e.clientX - center.cx) / (center.w * 0.5);  // -1..+1
    my = (e.clientY - center.cy) / (center.h * 0.5);
    mx = Math.max(-1, Math.min(1, mx));
    my = Math.max(-1, Math.min(1, my));
  }, { passive: true });

  // Entry animation: cards fade in with stagger
  gsap.fromTo(cards,
    { opacity: 0, scale: 0.85, y: 30 },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.4
    }
  );

  // Hero left content entrance
  gsap.fromTo(".about-hero-left > *",
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.2
    }
  );

  // rAF loop for parallax
  let rafId;
  function tick() {
    // Smooth interpolation
    smx += (mx - smx) * LERP;
    smy += (my - smy) * LERP;

    const STRENGTH = 28; // max pixel offset for cards

    cardData.forEach(({ el, sx, sy }) => {
      const dx = smx * STRENGTH * sx * 80;
      const dy = smy * STRENGTH * sy * 80;
      // CSS float animation is via @keyframes; we layer parallax offset via inline transform
      // The float anim uses translate, so we add an additional layer with a wrapper trick.
      // For simplicity, we offset via margin-left/top to avoid conflicting transforms:
      el.style.marginLeft = `${dx}px`;
      el.style.marginTop  = `${dy}px`;
    });

    // Subtle cursor element motion
    if (cursor) {
      cursor.style.marginLeft = `${smx * 12}px`;
      cursor.style.marginTop  = `${smy * 8}px`;
    }
    if (tokenSwatch) {
      tokenSwatch.style.marginLeft = `${smx * -8}px`;
      tokenSwatch.style.marginTop  = `${smy * 6}px`;
    }
    if (gridFrame) {
      gridFrame.style.marginLeft = `${smx * 14}px`;
      gridFrame.style.marginTop  = `${smy * -10}px`;
    }

    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  // Cleanup on page navigation
  window.addEventListener("beforeunload", () => cancelAnimationFrame(rafId), { once: true });
}

/**
 * Services Page: redesigned interactive effects for the hero split layout.
 * Triggers loading visible class, mouse parallax on cards, and GSAP entrance animations.
 */
function initServicesEffects() {
  const wrapper = document.querySelector(".services-page-wrapper");
  const hero = document.querySelector(".services-hero-section");
  const playground = document.getElementById("services-playground");
  if (!hero || !playground) return;

  // Trigger visibility for drawing SVG lines and dots
  setTimeout(() => {
    hero.classList.add("is-visible");
  }, 100);

  // 1. Mouse move spotlight tracking (if wrapper exists)
  if (wrapper) {
    window.addEventListener("mousemove", e => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      wrapper.style.setProperty("--mouse-x", `${x}px`);
      wrapper.style.setProperty("--mouse-y", `${y}px`);
    });
  }

  // Get all parallax elements
  const cards = playground.querySelectorAll(".sp-card[data-speed-x]");

  // Store base positions for each card
  const cardData = Array.from(cards).map(card => ({
    el: card,
    sx: parseFloat(card.dataset.speedX || 0),
    sy: parseFloat(card.dataset.speedY || 0),
    cx: 0, cy: 0,
  }));

  // Smooth lag tracking
  let mx = 0, my = 0;            // raw normalized pointer position (-1..1)
  let smx = 0, smy = 0;         // smoothed values
  const LERP = 0.06;

  // Get playground center for relative calculations
  function getCenter() {
    const rect = playground.getBoundingClientRect();
    return { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2, w: rect.width, h: rect.height };
  }

  let center = getCenter();
  window.addEventListener("resize", () => { center = getCenter(); }, { passive: true });

  // Listen on the whole page for mouse movement
  document.addEventListener("mousemove", e => {
    mx = (e.clientX - center.cx) / (center.w * 0.5);  // -1..+1
    my = (e.clientY - center.cy) / (center.h * 0.5);
    mx = Math.max(-1, Math.min(1, mx));
    my = Math.max(-1, Math.min(1, my));
  }, { passive: true });

  // Entry animation: cards fade in with stagger
  gsap.fromTo(cards,
    { opacity: 0, scale: 0.85, y: 30 },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.4
    }
  );

  // Hero left content entrance
  gsap.fromTo(".services-hero-left > *",
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.2
    }
  );

  // Directly reveal services title text lines
  gsap.fromTo(".services-hero-title .reveal-line > span",
    { yPercent: 105 },
    {
      yPercent: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.35
    }
  );

  // rAF loop for parallax
  let rafId;
  function tick() {
    // Smooth interpolation
    smx += (mx - smx) * LERP;
    smy += (my - smy) * LERP;

    const STRENGTH = 24; // max pixel offset for cards

    cardData.forEach(({ el, sx, sy }) => {
      const dx = smx * STRENGTH * sx * 80;
      const dy = smy * STRENGTH * sy * 80;
      el.style.marginLeft = `${dx}px`;
      el.style.marginTop  = `${dy}px`;
    });

    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  // Cleanup on page navigation
  window.addEventListener("beforeunload", () => cancelAnimationFrame(rafId), { once: true });
}

/**
 * Blog Page: redesigned interactive effects for the hero split layout.
 * Triggers loading visible class, mouse parallax on cards, and GSAP entrance animations.
 */
function initBlogEffects() {
  const wrapper = document.querySelector(".blog-page-wrapper");
  const hero = document.querySelector(".blog-hero-section");
  const playground = document.getElementById("blog-playground");
  if (!hero || !playground) return;

  // Trigger visibility for drawing SVG lines and dots
  setTimeout(() => {
    hero.classList.add("is-visible");
  }, 100);

  // 1. Mouse move spotlight tracking
  if (wrapper) {
    window.addEventListener("mousemove", e => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      wrapper.style.setProperty("--mouse-x", `${x}px`);
      wrapper.style.setProperty("--mouse-y", `${y}px`);
    });
  }

  // Get all parallax elements
  const cards = playground.querySelectorAll(".bp-card[data-speed-x]");

  // Store base positions for each card
  const cardData = Array.from(cards).map(card => ({
    el: card,
    sx: parseFloat(card.dataset.speedX || 0),
    sy: parseFloat(card.dataset.speedY || 0),
    cx: 0, cy: 0,
  }));

  // Smooth lag tracking
  let mx = 0, my = 0;            // raw normalized pointer position (-1..1)
  let smx = 0, smy = 0;         // smoothed values
  const LERP = 0.06;

  // Get playground center for relative calculations
  function getCenter() {
    const rect = playground.getBoundingClientRect();
    return { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2, w: rect.width, h: rect.height };
  }

  let center = getCenter();
  window.addEventListener("resize", () => { center = getCenter(); }, { passive: true });

  // Listen on the whole page for mouse movement
  document.addEventListener("mousemove", e => {
    mx = (e.clientX - center.cx) / (center.w * 0.5);  // -1..+1
    my = (e.clientY - center.cy) / (center.h * 0.5);
    mx = Math.max(-1, Math.min(1, mx));
    my = Math.max(-1, Math.min(1, my));
  }, { passive: true });

  // Entry animation: cards fade in with stagger
  gsap.fromTo(cards,
    { opacity: 0, scale: 0.85, y: 30 },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.4
    }
  );

  // Hero left content entrance
  gsap.fromTo(".blog-hero-left > *",
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.2
    }
  );

  // Directly reveal blog title text lines
  gsap.fromTo(".blog-hero-title .reveal-line > span",
    { yPercent: 105 },
    {
      yPercent: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.35
    }
  );

  // rAF loop for parallax
  let rafId;
  function tick() {
    // Smooth interpolation
    smx += (mx - smx) * LERP;
    smy += (my - smy) * LERP;

    const STRENGTH = 24; // max pixel offset for cards

    cardData.forEach(({ el, sx, sy }) => {
      const dx = smx * STRENGTH * sx * 80;
      const dy = smy * STRENGTH * sy * 80;
      el.style.marginLeft = `${dx}px`;
      el.style.marginTop  = `${dy}px`;
    });

    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  // Cleanup on page navigation
  window.addEventListener("beforeunload", () => cancelAnimationFrame(rafId), { once: true });
}

// ── Global Cursor Glow System ──
function initGlobalCursorGlow() {
  const glow = document.querySelector(".global-cursor-glow");
  if (!glow) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    glow.style.display = "none";
    return;
  }

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let initialized = false;
  const LERP_SPEED = 0.085;

  // Track target mouse position
  window.addEventListener("mousemove", e => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!initialized) {
      currentX = targetX;
      currentY = targetY;
      initialized = true;
      glow.style.opacity = "1";
    }
  }, { passive: true });

  // Touch devices: prevent glow from sticking/glitching on touch start
  window.addEventListener("touchstart", () => {
    glow.style.opacity = "0";
  }, { passive: true });

  // Mouse leave window: fade out glow
  document.addEventListener("mouseleave", () => {
    glow.style.opacity = "0";
  });

  // Mouse re-enters window: fade in glow
  document.addEventListener("mouseenter", () => {
    if (initialized) glow.style.opacity = "1";
  });

  // RAF loop for smooth interpolated movement
  let glowRafId;
  function tickGlow() {
    if (initialized) {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      
      currentX += dx * LERP_SPEED;
      currentY += dy * LERP_SPEED;
      
      // Use hardware accelerated transform
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    }
    glowRafId = requestAnimationFrame(tickGlow);
  }
  glowRafId = requestAnimationFrame(tickGlow);

  // Hover states tracking for dynamic intensity/size scaling
  const hoverTargets = "a, button, input, textarea, select, [data-project], [data-blog-id], .project-card, .blog-card, .cta-btn, .nav-links a, .menu, .logo, .quick-trigger, .accent-switch";
  
  document.addEventListener("mouseover", e => {
    const el = e.target.closest(hoverTargets);
    if (el) {
      glow.classList.add("hovering");
    }
  }, { passive: true });

  document.addEventListener("mouseout", e => {
    const el = e.target.closest(hoverTargets);
    if (el) {
      glow.classList.remove("hovering");
    }
  }, { passive: true });

  // Clean up animation frame on unload
  window.addEventListener("beforeunload", () => cancelAnimationFrame(glowRafId), { once: true });
}

// ── Premium Theme Color Picker Dropdown controller ──
function initColorPicker() {
  const switchBtn = document.querySelector(".accent-switch");
  const panel = document.querySelector(".color-picker-panel");
  if (!switchBtn || !panel) return;

  const canvas = panel.querySelector(".cp-wheel-canvas");
  const marker = panel.querySelector(".cp-wheel-marker");
  const slider = panel.querySelector(".cp-lightness-slider");
  const lightnessVal = panel.querySelector(".cp-val-lightness");
  const closeBtn = panel.querySelector(".cp-close");
  const recentList = panel.querySelector(".cp-recent-list");

  if (!canvas || !marker || !slider || !lightnessVal || !recentList) return;

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = canvas.width / 2;

  // Recent colors state
  let recents = [];
  try {
    recents = JSON.parse(localStorage.getItem("recentAccents")) || ["#246BFD", "#B6FF00", "#FF5C00", "#9D4EDD", "#FF3347"];
  } catch {
    recents = ["#246BFD", "#B6FF00", "#FF5C00", "#9D4EDD", "#FF3347"];
  }

  // Draw HSL color wheel
  drawColorWheel(canvas);

  // Load current accent color
  let currentAccent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  if (!currentAccent.startsWith("#")) {
    currentAccent = "#246BFD"; // fallback
  }
  let hsl = hexToHsl(currentAccent);

  // Set initial slider and values
  slider.value = hsl.l;
  lightnessVal.textContent = `${hsl.l}%`;
  updateSliderBackground(slider, hsl.h, hsl.s);
  positionMarker(hsl.h, hsl.s);
  updateRecentListUI();

  // Helper: Convert HSL to HSL CSS string or Hex
  function getHexColor() {
    return hslToHex(hsl.h, hsl.s, hsl.l);
  }

  // Position color wheel handle
  function positionMarker(h, s) {
    const angle = (h / 360) * 2 * Math.PI;
    const distance = (s / 100) * radius;
    const x = cx + distance * Math.cos(angle);
    const y = cy + distance * Math.sin(angle);
    marker.style.left = `${x}px`;
    marker.style.top = `${y}px`;
  }

  // Slider background gradient (black to color to white)
  function updateSliderBackground(el, h, s) {
    const colorMid = hslToHex(h, s, 50);
    el.style.background = `linear-gradient(to right, #000, ${colorMid}, #fff)`;
  }

  // Apply accent color to document and save to localStorage
  function applyColor(hex, save = false) {
    document.documentElement.style.setProperty("--accent", hex);

    if (save) {
      localStorage.setItem("accent", hex);
      
      // Update DB cached settings
      try {
        const currentSettings = db.getSettings();
        if (currentSettings.theme) {
          currentSettings.theme.currentAccent = hex;
          db.saveSettings(currentSettings);
        }
      } catch (err) {
        console.warn("Failed to sync new accent with DB settings cache:", err);
      }
      
      // Save recent color
      addRecentColor(hex);
    }
  }

  // Add a color to the recent list
  function addRecentColor(hex) {
    hex = hex.toUpperCase();
    recents = recents.filter(c => c.toUpperCase() !== hex);
    recents.unshift(hex);
    if (recents.length > 5) recents.pop();
    localStorage.setItem("recentAccents", JSON.stringify(recents));
    updateRecentListUI();
  }

  // Populate recent list DOM
  function updateRecentListUI() {
    recentList.innerHTML = "";
    recents.forEach(color => {
      const item = document.createElement("button");
      item.className = "cp-recent-color";
      item.style.backgroundColor = color;
      item.title = color;
      item.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectColorFromHex(color);
      };
      recentList.appendChild(item);
    });
  }

  function selectColorFromHex(hex) {
    hsl = hexToHsl(hex);
    slider.value = hsl.l;
    lightnessVal.textContent = `${hsl.l}%`;
    updateSliderBackground(slider, hsl.h, hsl.s);
    positionMarker(hsl.h, hsl.s);
    applyColor(hex, true);
  }

  // Canvas interaction
  let isDragging = false;

  function handleCanvasPointer(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const { hue, saturation } = getHslFromCoords(x, y, cx, cy, radius);
    hsl.h = hue;
    hsl.s = saturation;
    positionMarker(hue, saturation);
    updateSliderBackground(slider, hue, saturation);
    
    const hex = getHexColor();
    applyColor(hex, false); // Real-time preview dragging
  }

  canvas.addEventListener("mousedown", (e) => {
    isDragging = true;
    handleCanvasPointer(e);
  });

  window.addEventListener("mousemove", (e) => {
    if (isDragging) handleCanvasPointer(e);
  });

  window.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      applyColor(getHexColor(), true); // Auto-save on release
    }
  });

  // Mobile Touch Support
  canvas.addEventListener("touchstart", (e) => {
    isDragging = true;
    handleCanvasPointer(e.touches[0]);
  }, { passive: true });

  canvas.addEventListener("touchmove", (e) => {
    if (isDragging) handleCanvasPointer(e.touches[0]);
  }, { passive: true });

  canvas.addEventListener("touchend", () => {
    if (isDragging) {
      isDragging = false;
      applyColor(getHexColor(), true);
    }
  });

  // Lightness Slider listener
  slider.addEventListener("input", () => {
    hsl.l = parseInt(slider.value);
    lightnessVal.textContent = `${hsl.l}%`;
    const hex = getHexColor();
    applyColor(hex, false); // Real-time update
  });

  slider.addEventListener("change", () => {
    applyColor(getHexColor(), true); // Save on release
  });

  // Toggle dropdown
  switchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isOpen = panel.classList.contains("active");
    if (isOpen) {
      closePicker();
    } else {
      openPicker();
    }
  });

  function openPicker() {
    panel.classList.add("active");
    panel.setAttribute("aria-hidden", "false");
  }

  function closePicker() {
    panel.classList.remove("active");
    panel.setAttribute("aria-hidden", "true");
  }

  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    closePicker();
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!panel.contains(e.target) && !switchBtn.contains(e.target)) {
      closePicker();
    }
  });
}

