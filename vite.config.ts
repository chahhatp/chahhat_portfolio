import { copyFile, writeFile } from "node:fs/promises";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

/**
 * GitHub Pages serves 404.html for unknown paths, so copying index.html there
 * lets the client router handle deep links like /projects/plant-app on refresh.
 * .nojekyll stops Pages from ignoring files that start with an underscore.
 */
function githubPagesFallback(): Plugin {
  let outDir = "dist";
  return {
    name: "github-pages-fallback",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await copyFile(path.join(outDir, "index.html"), path.join(outDir, "404.html"));
      await writeFile(path.join(outDir, ".nojekyll"), "");
    },
  };
}

/** The hero heading's font file (Pixelify Sans Bold, latin), as fontsource names it. */
const HERO_FONT = /^assets\/pixelify-sans-latin-700-normal-[\w-]+\.woff2$/;

/**
 * Preloads the hero font so the name in the hero doesn't wait for the CSS to
 * be parsed before its font starts downloading. The file name is hashed, so
 * the link is added after bundling.
 */
function preloadHeroFont(): Plugin {
  let base = "/";
  return {
    name: "preload-hero-font",
    apply: "build",
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: "post",
      handler(_html, { bundle }) {
        const font = Object.keys(bundle ?? {}).find((file) => HERO_FONT.test(file));
        if (!font)
          throw new Error("preload-hero-font: Pixelify Sans 700 woff2 not found in bundle");
        return [
          {
            tag: "link",
            attrs: {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: `${base}${font}`,
              crossorigin: "",
            },
            injectTo: "head",
          },
        ];
      },
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react(), tailwindcss(), preloadHeroFont(), githubPagesFallback()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
});
