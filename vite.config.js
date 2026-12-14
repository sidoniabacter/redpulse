// Vite build configuration: the Vue plugin compiles the single-page app
// (src/main.js is the one entry), and Tailwind processes the styles.
// - base: "./" — relative asset URLs so the GitHub Pages deployment works
//   from a project subpath.
// - optionsAPI: false — components use only <script setup>; the Options
//   API is left out of the bundle.
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  base: "./",
  plugins: [
    tailwindcss(),
    vue({ features: { optionsAPI: false } }),
  ],
});
