import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        about: resolve(import.meta.dirname, "about.html"),
        services: resolve(import.meta.dirname, "services.html"),
        work: resolve(import.meta.dirname, "work.html"),
        caseStudies: resolve(import.meta.dirname, "case-studies.html"),
        blog: resolve(import.meta.dirname, "blog.html"),
        resources: resolve(import.meta.dirname, "resources.html"),
        contact: resolve(import.meta.dirname, "contact.html"),
        admin: resolve(import.meta.dirname, "admin.html")
      }
    }
  }
});

