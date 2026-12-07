// Starts the post-login home page and loads its shared styles and icons.

import "./style.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { createApp } from "vue";
import Home from "./Home.vue";
createApp(Home).mount("#app");
