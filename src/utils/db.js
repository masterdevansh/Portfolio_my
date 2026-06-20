/**
 * db.js — Unified data layer
 * Primary source: Supabase (async APIs in supabase.js)
 * Fallback/cache: localStorage (for synchronous rendering)
 *
 * Pattern:
 *  - getX()      → reads from localStorage cache (fast, sync, for initial render)
 *  - fetchX()    → reads from Supabase (async, authoritative)
 *  - saveX(data) → writes to both Supabase and localStorage cache
 */

import defaultProjects from "../data/projects.json";
import defaultServices from "../data/services.json";
import defaultTestimonials from "../data/testimonials.json";
import defaultSettings from "../data/settings.json";
import defaultNavigation from "../data/navigation.json";
import defaultSocials from "../data/socials.json";
import defaultSeo from "../data/seo.json";
import defaultBlog from "../data/blog.json";

import {
  projectsApi,
  sectionsApi,
  sectionImagesApi,
  servicesApi,
  testimonialsApi,
  blogApi,
  settingsApi,
  uploadImage
} from "./supabase.js";

// ─── localStorage cache helpers ───────────────────────────────
const LS_KEYS = {
  projects: "devansh_projects",
  services: "devansh_services",
  testimonials: "devansh_testimonials",
  settings: "devansh_settings",
  navigation: "devansh_navigation",
  socials: "devansh_socials",
  seo: "devansh_seo",
  blog: "devansh_blog"
};

function readCache(key, defaults) {
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(defaults));
    return defaults;
  }
  try { return JSON.parse(stored); } catch { return defaults; }
}

function writeCache(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ─── Normalize Supabase project → local shape ─────────────────
function normalizeProject(p) {
  if (!p) return null;
  return {
    id: p.slug || p.id,
    title: p.title || "",
    type: p.type || "Web Design",
    tag: p.tag || "",
    desc: p.description || p["desc"] || "",
    accent: p.accent_color || p.accent || "#246BFD",
    metric: p.metric || "",
    year: p.year || "",
    client: p.client || "",
    duration: p.duration || "",
    tools: p.tools || "",
    thumbnail: p.thumbnail_url || p.thumbnail || "",
    image: p.thumbnail_url || p.thumbnail || "",
    featured: p.featured ?? false,
    status: p.status || "published",
    sort_order: p.sort_order || 0,
    _supabaseId: p.id, // keep raw UUID for updates
    sections: (p.project_sections || [])
      .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
      .map(sec => ({
        id: sec.id,
        title: sec.title || "",
        description: sec.description || "",
        images: (sec.project_section_images || [])
          .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
          .map(img => ({
            src: img.image_url || img.src || "",
            caption: img.caption || "",
            storage_path: img.storage_path || null
          }))
      }))
  };
}

// ─── Normalize Supabase service → local shape ─────────────────
function normalizeService(s) {
  return {
    id: s.slug || s.id,
    _supabaseId: s.id,
    index: s.sort_order ?? s["index"] ?? 0,
    title: s.title || "",
    desc: s.description || s["desc"] || "",
    deliverables: s.deliverables || "",
    price: s.price || ""
  };
}

// ─── Normalize Supabase blog → local shape ────────────────────
function normalizeBlog(b) {
  return {
    id: b.slug || b.id,
    _supabaseId: b.id,
    title: b.title || "",
    category: b.category || "",
    readTime: b.read_time || b.readTime || "",
    date: b.date || (b.created_at ? new Date(b.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : ""),
    desc: b.description || b["desc"] || "",
    content: b.content || "",
    coverImageUrl: b.cover_image_url || b.coverImageUrl || ""
  };
}

// ─── Normalize Supabase testimonial → local shape ─────────────
function normalizeTestimonial(t) {
  return {
    id: t.id,
    quote: t.quote || "",
    author: t.author || "",
    role: t.role || ""
  };
}

// ─── PUBLIC db API ─────────────────────────────────────────────
export const db = {
  // ── Sync reads from cache ──────────────────────────────────
  getProjects: () => readCache(LS_KEYS.projects, defaultProjects),
  getServices: () => readCache(LS_KEYS.services, defaultServices),
  getTestimonials: () => readCache(LS_KEYS.testimonials, defaultTestimonials),
  getSettings: () => readCache(LS_KEYS.settings, defaultSettings),
  getNavigation: () => readCache(LS_KEYS.navigation, defaultNavigation),
  getSocials: () => readCache(LS_KEYS.socials, defaultSocials),
  getSeo: () => readCache(LS_KEYS.seo, defaultSeo),
  getBlogPosts: () => readCache(LS_KEYS.blog, defaultBlog),

  // ── Sync writes to cache ───────────────────────────────────
  saveProjects: (data) => writeCache(LS_KEYS.projects, data),
  saveServices: (data) => writeCache(LS_KEYS.services, data),
  saveTestimonials: (data) => writeCache(LS_KEYS.testimonials, data),
  saveSettings: (data) => writeCache(LS_KEYS.settings, data),
  saveNavigation: (data) => writeCache(LS_KEYS.navigation, data),
  saveSocials: (data) => writeCache(LS_KEYS.socials, data),
  saveSeo: (data) => writeCache(LS_KEYS.seo, data),
  saveBlogPosts: (data) => writeCache(LS_KEYS.blog, data),

  // ── Async Supabase fetch → cache sync ─────────────────────
  async fetchAndSyncAll() {
    try {
      const [projects, services, testimonials, blog, settingsData] = await Promise.all([
        projectsApi.getAllAdmin(),
        servicesApi.getAll(),
        testimonialsApi.getAll(),
        blogApi.getAll(),
        settingsApi.getAll()
      ]);

      if (projects) {
        writeCache(LS_KEYS.projects, projects.map(normalizeProject));
      }
      if (services) {
        writeCache(LS_KEYS.services, services.map(normalizeService));
      }
      if (testimonials) {
        writeCache(LS_KEYS.testimonials, testimonials.map(normalizeTestimonial));
      }
      if (blog) {
        writeCache(LS_KEYS.blog, blog.map(normalizeBlog));
      }

      if (settingsData) {
        if (settingsData.settings) {
          writeCache(LS_KEYS.settings, settingsData.settings);
        } else {
          const combinedSettings = {};
          if (settingsData.home) combinedSettings.home = settingsData.home;
          if (settingsData.site) combinedSettings.site = settingsData.site;
          if (settingsData.theme) combinedSettings.theme = settingsData.theme;
          if (Object.keys(combinedSettings).length > 0) {
            writeCache(LS_KEYS.settings, combinedSettings);
          }
        }
        if (settingsData.seo) {
          writeCache(LS_KEYS.seo, settingsData.seo);
        }
        if (settingsData.navigation) {
          writeCache(LS_KEYS.navigation, settingsData.navigation);
        }
        if (settingsData.socials) {
          writeCache(LS_KEYS.socials, settingsData.socials);
        }
      }

      return true;
    } catch (err) {
      console.warn("Supabase sync failed, using local cache:", err.message);
      return false;
    }
  },

  // ── Supabase Project Save (Create / Update) ────────────────
  async saveProjectToSupabase(localProject) {
    const isNew = localProject.isNew || false;

    // 1. Handle slug and ID generation for new project
    let projectId = localProject.id;
    if (isNew) {
      const titleSlug = localProject.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      if (titleSlug) {
        projectId = titleSlug;
      }
    }

    // 2. Handle thumbnail upload
    let thumbnailUrl = localProject.thumbnail || "";
    if (thumbnailUrl.startsWith("data:")) {
      try {
        const ext = thumbnailUrl.includes("image/png") ? "png" : "jpg";
        const path = `thumbnails/${projectId || Date.now()}.${ext}`;
        const result = await uploadImage(thumbnailUrl, path);
        thumbnailUrl = result.url;
      } catch (err) {
        console.error("Thumbnail upload failed:", err);
      }
    }

    // 3. Build project row
    const projectRow = {
      id: projectId,
      slug: projectId,
      title: localProject.title,
      type: localProject.type,
      tag: localProject.type + " / Case Study",
      description: localProject.desc,
      "desc": localProject.desc,
      accent: localProject.accent,
      accent_color: localProject.accent,
      metric: localProject.metric || "",
      client: localProject.client || "",
      year: localProject.year || "",
      duration: localProject.duration || "",
      tools: localProject.tools || "",
      thumbnail: thumbnailUrl,
      thumbnail_url: thumbnailUrl,
      featured: localProject.featured ?? false,
      status: localProject.status || "published",
      sort_order: localProject.sort_order || 0
    };

    let savedProject;
    if (isNew) {
      savedProject = await projectsApi.create(projectRow);
    } else {
      // Find by slug
      const existing = db.getProjects().find(p => p.id === localProject.id);
      const supabaseId = existing?._supabaseId || localProject._supabaseId;
      if (supabaseId) {
        savedProject = await projectsApi.update(supabaseId, projectRow);
      } else {
        savedProject = await projectsApi.create(projectRow);
      }
    }

    // 4. Sync sections
    if (localProject.sections?.length > 0) {
      const insertedSections = await sectionsApi.syncSections(
        savedProject.id,
        localProject.sections
      );
      // 5. Sync images per section
      for (let i = 0; i < insertedSections.length; i++) {
        const sec = insertedSections[i];
        const localSec = localProject.sections[i];
        if (localSec?.images?.length > 0) {
          await sectionImagesApi.syncImages(sec.id, savedProject.id, localSec.images);
        }
      }
    } else {
      await sectionsApi.syncSections(savedProject.id, []);
    }

    // 6. Re-fetch and sync cache
    await db.fetchAndSyncAll();
    return savedProject;
  },

  // ── Supabase Project Delete ────────────────────────────────
  async deleteProjectFromSupabase(localId) {
    const projects = db.getProjects();
    const p = projects.find(x => x.id === localId);
    const supabaseId = p?._supabaseId || localId;
    await projectsApi.delete(supabaseId);
    await db.fetchAndSyncAll();
  },

  // ── Supabase Project Reorder ───────────────────────────────
  async saveProjectOrderToSupabase(orderedIds) {
    await projectsApi.reorder(orderedIds);
    await db.fetchAndSyncAll();
  },

  // ── Supabase Service Save ──────────────────────────────────
  async saveServiceToSupabase(localService, isNew = false) {
    const slug = localService.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const row = {
      slug,
      title: localService.title,
      description: localService.desc,
      "desc": localService.desc,
      deliverables: localService.deliverables,
      price: localService.price,
      sort_order: localService.index || 0
    };

    let saved;
    if (isNew) {
      saved = await servicesApi.create(row);
    } else {
      const existing = db.getServices().find(s => s.title === localService.title || s.id === localService.id);
      const supabaseId = existing?._supabaseId;
      if (supabaseId) {
        saved = await servicesApi.update(supabaseId, row);
      } else {
        saved = await servicesApi.create(row);
      }
    }
    await db.fetchAndSyncAll();
    return saved;
  },

  async deleteServiceFromSupabase(localId) {
    const services = db.getServices();
    const s = services.find(x => x.id === localId);
    const supabaseId = s?._supabaseId || localId;
    await servicesApi.delete(supabaseId);
    await db.fetchAndSyncAll();
  },

  // ── Supabase Testimonial Save ──────────────────────────────
  async saveTestimonialToSupabase(localTestimonial, isNew = false) {
    const row = {
      quote: localTestimonial.quote,
      author: localTestimonial.author,
      role: localTestimonial.role
    };
    let saved;
    if (isNew || !localTestimonial.id) {
      saved = await testimonialsApi.create(row);
    } else {
      saved = await testimonialsApi.update(localTestimonial.id, row);
    }
    await db.fetchAndSyncAll();
    return saved;
  },

  async deleteTestimonialFromSupabase(id) {
    await testimonialsApi.delete(id);
    await db.fetchAndSyncAll();
  },

  // ── Supabase Blog Post Save ────────────────────────────────
  async saveBlogToSupabase(localBlog, isNew = false) {
    const slug = (localBlog.id || localBlog.title).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    
    // Handle cover image upload if base64 data url
    let coverUrl = localBlog.coverImageUrl || "";
    if (coverUrl.startsWith("data:")) {
      try {
        const ext = coverUrl.includes("image/png") ? "png" : "jpg";
        const path = `blogs/${slug || Date.now()}.${ext}`;
        const result = await uploadImage(coverUrl, path);
        coverUrl = result.url;
      } catch (err) {
        console.error("Cover image upload failed:", err);
      }
    }

    const row = {
      id: localBlog.id || slug,
      slug,
      title: localBlog.title,
      category: localBlog.category,
      read_time: localBlog.readTime,
      date: localBlog.date,
      description: localBlog.desc,
      "desc": localBlog.desc,
      content: localBlog.content || "",
      cover_image_url: coverUrl,
      status: "published"
    };

    let saved;
    if (isNew) {
      saved = await blogApi.create(row);
    } else {
      const existing = db.getBlogPosts().find(b => b.id === localBlog.id);
      const supabaseId = existing?._supabaseId || localBlog.id;
      saved = await blogApi.update(supabaseId, row);
    }
    await db.fetchAndSyncAll();
    return saved;
  },

  async deleteBlogFromSupabase(localId) {
    const blog = db.getBlogPosts();
    const b = blog.find(x => x.id === localId);
    const supabaseId = b?._supabaseId || localId;
    await blogApi.delete(supabaseId);
    await db.fetchAndSyncAll();
  },

  // ── Supabase Settings Save ─────────────────────────────────
  async saveSettingsToSupabase(settings) {
    await Promise.all([
      settingsApi.set("settings", settings),
      settingsApi.set("theme", settings.theme),
      settingsApi.set("site", settings.site),
      settingsApi.set("home", settings.home)
    ]);
    writeCache(LS_KEYS.settings, settings);
  },

  // ── Supabase SEO Save ──────────────────────────────────────
  async saveSeoToSupabase(seo) {
    await settingsApi.set("seo", seo);
    writeCache(LS_KEYS.seo, seo);
  },

  // ── Supabase Contact Message Submit ────────────────────────
  async submitContactMessage(message) {
    return await contactApi.submit(message);
  },

  // ── Reset ─────────────────────────────────────────────────
  reset: () => {
    Object.values(LS_KEYS).forEach(key => localStorage.removeItem(key));
    location.reload();
  }
};
