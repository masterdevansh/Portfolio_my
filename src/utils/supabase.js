import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://fsirnoekgnsskwrqximg.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZzaXJub2VrZ25zc2t3cnF4aW1nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExNjk2NjQsImV4cCI6MjA5Njc0NTY2NH0.ZDYXPInusKloSwiMU61hqB2WfM4-b0mIZLSvdSAKfY8";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ─── Storage Helpers ─────────────────────────────────────────
const STORAGE_BUCKET = "project-images";

/**
 * Upload a base64 or File object to Supabase Storage.
 * Returns the public URL of the uploaded file.
 */
export async function uploadImage(file, path) {
  let uploadFile = file;
  let contentType = "image/jpeg";

  // Convert base64 data URL to Blob
  if (typeof file === "string" && file.startsWith("data:")) {
    const [meta, data] = file.split(",");
    contentType = meta.match(/:(.*?);/)[1];
    const binary = atob(data);
    const arr = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
    uploadFile = new Blob([arr], { type: contentType });
  }

  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, uploadFile, {
      contentType,
      upsert: true
    });

  if (error) throw error;

  const { data: urlData } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(data.path);

  return { url: urlData.publicUrl, path: data.path };
}

/**
 * Delete a file from Supabase Storage.
 */
export async function deleteStorageFile(path) {
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove([path]);
  if (error) console.error("Storage delete error:", error);
}

// ─── Projects ────────────────────────────────────────────────

export const projectsApi = {
  /** Fetch all published projects ordered by sort_order */
  async getAll() {
    const { data, error } = await supabase
      .from("projects")
      .select(`
        *,
        project_sections (
          *,
          project_section_images ( * )
        )
      `)
      .eq("status", "published")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return data;
  },

  /** Fetch ALL projects for admin (including drafts) */
  async getAllAdmin() {
    const { data, error } = await supabase
      .from("projects")
      .select(`
        *,
        project_sections (
          *,
          project_section_images ( * )
        )
      `)
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return data;
  },

  /** Fetch single project by slug */
  async getBySlug(slug) {
    const { data, error } = await supabase
      .from("projects")
      .select(`
        *,
        project_sections (
          *,
          project_section_images ( * )
        )
      `)
      .eq("slug", slug)
      .single();
    if (error) throw error;
    return data;
  },

  /** Create a new project (returns inserted row) */
  async create(project) {
    const { data, error } = await supabase
      .from("projects")
      .insert([project])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  /** Update project by id */
  async update(id, updates) {
    const { data, error } = await supabase
      .from("projects")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  /** Delete project by id (cascades to sections and images) */
  async delete(id) {
    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", id);
    if (error) throw error;
  },

  /** Reorder: update sort_order for multiple projects */
  async reorder(orderedIds) {
    const updates = orderedIds.map((id, idx) =>
      supabase.from("projects").update({ sort_order: idx }).eq("id", id)
    );
    await Promise.all(updates);
  }
};

// ─── Project Sections ─────────────────────────────────────────

export const sectionsApi = {
  /** Replace all sections for a project */
  async syncSections(projectId, sections) {
    // Delete existing
    await supabase.from("project_sections").delete().eq("project_id", projectId);
    // Insert new
    if (!sections || sections.length === 0) return [];
    const rows = sections.map((sec, idx) => ({
      id: sec.id && sec.id.startsWith("sec-") ? undefined : sec.id,
      project_id: projectId,
      title: sec.title || "",
      description: sec.description || "",
      sort_order: idx
    }));
    const { data, error } = await supabase
      .from("project_sections")
      .insert(rows)
      .select();
    if (error) throw error;
    return data;
  }
};

// ─── Section Images ────────────────────────────────────────────

export const sectionImagesApi = {
  /** Replace all images for a section (handles upload) */
  async syncImages(sectionId, projectId, images) {
    // Delete existing
    await supabase.from("project_section_images").delete().eq("section_id", sectionId);
    if (!images || images.length === 0) return [];

    const rows = [];
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      let imageUrl = img.src || img.image_url || "";
      let storagePath = img.storage_path || null;

      // Upload base64 images to storage
      if (imageUrl.startsWith("data:")) {
        try {
          const ext = imageUrl.includes("image/png") ? "png" : "jpg";
          const path = `sections/${sectionId}/${Date.now()}_${i}.${ext}`;
          const result = await uploadImage(imageUrl, path);
          imageUrl = result.url;
          storagePath = result.path;
        } catch (err) {
          console.error("Image upload failed:", err);
        }
      }

      rows.push({
        section_id: sectionId,
        project_id: projectId,
        image_url: imageUrl,
        src: imageUrl, // backwards compat
        storage_path: storagePath,
        caption: img.caption || "",
        sort_order: i
      });
    }

    const { data, error } = await supabase
      .from("project_section_images")
      .insert(rows)
      .select();
    if (error) throw error;
    return data;
  }
};

// ─── Services ─────────────────────────────────────────────────

export const servicesApi = {
  async getAll() {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(service) {
    const { data, error } = await supabase
      .from("services")
      .insert([service])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from("services")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) throw error;
  }
};

// ─── Testimonials ──────────────────────────────────────────────

export const testimonialsApi = {
  async getAll() {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(testimonial) {
    const { data, error } = await supabase
      .from("testimonials")
      .insert([testimonial])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from("testimonials")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) throw error;
  }
};

// ─── Blog Posts ────────────────────────────────────────────────

export const blogApi = {
  async getAll() {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  async create(post) {
    const { data, error } = await supabase
      .from("blog_posts")
      .insert([post])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from("blog_posts")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) throw error;
  }
};

// ─── Contact Messages ──────────────────────────────────────────

export const contactApi = {
  async submit(message) {
    const { data, error } = await supabase
      .from("contact_messages")
      .insert([message])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  async markRead(id) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: true })
      .eq("id", id);
    if (error) throw error;
  }
};

// ─── Site Settings ─────────────────────────────────────────────

export const settingsApi = {
  async get(key) {
    const { data, error } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", key)
      .maybeSingle();
    if (error) throw error;
    return data?.value ?? null;
  },

  async getAll() {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*");
    if (error) throw error;
    // Convert array to keyed object
    return data.reduce((acc, row) => {
      acc[row.key] = row.value;
      return acc;
    }, {});
  },

  async set(key, value) {
    const { data, error } = await supabase
      .from("site_settings")
      .upsert({ key, value }, { onConflict: "key" })
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

// ─── Resources ─────────────────────────────────────────────────

export const resourcesApi = {
  async getAll() {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(resource) {
    const { data, error } = await supabase
      .from("resources")
      .insert([resource])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from("resources")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase.from("resources").delete().eq("id", id);
    if (error) throw error;
  }
};
