import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { getExperienceLabel } from "./src/utils/career.js";

function portfolioBuildPlugin() {
  let outDir = "dist";

  return {
    name: "portfolio-build-plugin",
    configResolved(config) {
      outDir = config.build.outDir || "dist";
    },
    transformIndexHtml(html) {
      return html.replaceAll("__EXPERIENCE_YEARS__", getExperienceLabel());
    },
    closeBundle() {
      const indexHtml = path.resolve(outDir, "index.html");
      const fallbackHtml = path.resolve(outDir, "404.html");
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, fallbackHtml);
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioBuildPlugin()],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react-pdf") || id.includes("pdfjs-dist")) {
              return "pdf-vendor";
            }
            if (id.includes("framer-motion")) {
              return "motion-vendor";
            }
            if (id.includes("react-router")) {
              return "router-vendor";
            }
            if (
              id.includes("react-dom") ||
              id.includes(`${path.sep}react${path.sep}`) ||
              id.includes("/react/")
            ) {
              return "react-vendor";
            }
            if (id.includes("react-icons")) {
              return "icons-vendor";
            }
          }
          if (
            id.includes("src/constant/projectsData") ||
            id.includes("src\\constant\\projectsData")
          ) {
            return "projects-data";
          }
          if (id.includes("src/constant/blogs") || id.includes("src\\constant\\blogs")) {
            return "blogs-data";
          }
        },
      },
    },
  },
});
