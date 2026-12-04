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
});
