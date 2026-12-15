// Pornește aplicația cu o singură pagină: montează învelișul cu router,
// stilurile și pictogramele partajate; fiecare vizualizare își importă
// propriul fișier de stil.

import "./style.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router.js";

createApp(App).use(router).mount("#app");
