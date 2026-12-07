import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [
    tailwindcss(),
    vue({ features: { optionsAPI: false } }),
  ],
  build: {
    rollupOptions: {
      input: {
        root: resolve(root, "index.html"),
        home: resolve(root, "home.html"),
        login: resolve(root, "login.html"),
        adminLogin: resolve(root, "admin-login.html"),
        adminHome: resolve(root, "admin-home.html"),
        signup: resolve(root, "signup.html"),
        signupSuccess: resolve(root, "signup-success.html"),
        recovery: resolve(root, "recovery.html"),
        recoverySent: resolve(root, "recovery-sent.html"),
      },
    },
  },
});
