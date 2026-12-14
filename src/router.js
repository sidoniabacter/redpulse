// Maps the hash-based routes to the page components in src/views/.
// Hash history keeps the app working on GitHub Pages, which cannot
// rewrite arbitrary paths to index.html (same choice as task-list).
import { createRouter, createWebHashHistory } from "vue-router";
import IndexView from "./views/IndexView.vue";
import LoginView from "./views/LoginView.vue";
import HomeView from "./views/HomeView.vue";
import AdminView from "./views/AdminView.vue";
import AdminHomeView from "./views/AdminHomeView.vue";
import AdminRequestsView from "./views/AdminRequestsView.vue";
import SignupView from "./views/SignupView.vue";
import SignupSuccessView from "./views/SignupSuccessView.vue";
import RecoveryView from "./views/RecoveryView.vue";
import RecoverySentView from "./views/RecoverySentView.vue";
import DonorHomeView from "./views/DonorHomeView.vue";
import DonorDashboardView from "./views/DonorDashboardView.vue";
import PatientRelativeHomeView from "./views/PatientRelativeHomeView.vue";
import PatientDashboardView from "./views/PatientDashboardView.vue";
import RelativeDashboardView from "./views/RelativeDashboardView.vue";
import { getAuth } from "./lib/app-config.js";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", component: IndexView },
    { path: "/login", component: LoginView },
    { path: "/home", component: HomeView },
    { path: "/admin-login", component: AdminView },
    { path: "/admin-home", component: AdminHomeView },
    { path: "/signup", component: SignupView },
    { path: "/signup-success", component: SignupSuccessView },
    { path: "/recovery", component: RecoveryView },
    { path: "/recovery-sent", component: RecoverySentView },
    { path: "/donor", component: DonorHomeView },
    { path: "/donor/requests", component: DonorDashboardView },
    {
      path: "/patient",
      component: PatientRelativeHomeView,
      props: { role: "pacient" },
    },
    { path: "/patient/requests", component: PatientDashboardView },
    {
      path: "/relative",
      component: PatientRelativeHomeView,
      props: { role: "apartinator" },
    },
    { path: "/relative/requests", component: RelativeDashboardView },
    { path: "/admin-requests", component: AdminRequestsView },
  ],
});

const roleRoutes = {
  "/donor": "donator",
  "/donor/requests": "donator",
  "/patient": "pacient",
  "/patient/requests": "pacient",
  "/relative": "apartinator",
  "/relative/requests": "apartinator",
};

// Navigation guard: keeps the demo dashboards behind their demo sign-in.
// The admin requests page requires the admin session; every role route
// requires that the signed-in role matches the page's role. Anything else
// is allowed through.
router.beforeEach((to) => {
  if (to.path === "/admin-requests" && getAuth() !== "admin") {
    return "/admin-login";
  }

  if (roleRoutes[to.path]) {
    const auth = getAuth();
    if (auth !== roleRoutes[to.path]) {
      return "/login";
    }
  }

  return true;
});

export default router;
