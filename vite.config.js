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
