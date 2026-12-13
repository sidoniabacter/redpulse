// Starts the single-page app: mounts the router shell with its shared
// styles and icons; each view imports its own page stylesheet.

import "./style.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router.js";

createApp(App).use(router).mount("#app");
