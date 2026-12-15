// Configurarea build-ului Vite: pluginul Vue compilează aplicația cu o
// singură pagină (src/main.js este singurul punct de intrare), iar Tailwind
// procesează stilurile.
// - base: "./" — URL-uri relative pentru resurse, ca implementarea pe
//   GitHub Pages să funcționeze dintr-un subtraseu de proiect.
// - optionsAPI: false — componentele folosesc doar <script setup>; API-ul
//   Options este lăsat în afara bundle-ului.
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
