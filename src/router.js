// Leagă rutele cu hash de componentele de pagină din src/views/.
// Istoria cu hash menține aplicația funcțională pe GitHub Pages, care nu
// poate reface căi arbitrare către index.html (aceeași alegere ca în
// task-list).
import { createRouter, createWebHashHistory } from "vue-router";
import IndexView from "./views/IndexView.vue";
import LoginView from "./views/LoginView.vue";
import HomeView from "./views/HomeView.vue";
import AdminView from "./views/AdminView.vue";
import AdminHomeView from "./views/AdminHomeView.vue";
import AdminRequestsView from "./views/AdminRequestsView.vue";
import AdminUsersView from "./views/AdminUsersView.vue";
import AdminCompatibilityView from "./views/AdminCompatibilityView.vue";
import SignupView from "./views/SignupView.vue";
import SignupSuccessView from "./views/SignupSuccessView.vue";
import RecoveryView from "./views/RecoveryView.vue";
import RecoverySentView from "./views/RecoverySentView.vue";
import DonorHomeView from "./views/DonorHomeView.vue";
import DonorDashboardView from "./views/DonorDashboardView.vue";
import PatientRelativeHomeView from "./views/PatientRelativeHomeView.vue";
import PatientDashboardView from "./views/PatientDashboardView.vue";
import RelativeDashboardView from "./views/RelativeDashboardView.vue";
import PatientRequestCreateView from "./views/PatientRequestCreateView.vue";
import DonorRequestDetailsView from "./views/DonorRequestDetailsView.vue";
import DonorCentersView from "./views/DonorCentersView.vue";
import NotificationsView from "./views/NotificationsView.vue";
import BloodGroupView from "./views/BloodGroupView.vue";
import ProfileView from "./views/ProfileView.vue";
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
    { path: "/donor/requests/:id", component: DonorRequestDetailsView },
    { path: "/donor/centers", component: DonorCentersView },
    {
      path: "/donor/notifications",
      component: NotificationsView,
      props: { role: "donator" },
    },
    {
      path: "/donor/blood-group",
      component: BloodGroupView,
      props: { role: "donator" },
    },
    {
      path: "/donor/profile",
      component: ProfileView,
      props: { role: "donator" },
    },
    {
      path: "/patient",
      component: PatientRelativeHomeView,
      props: { role: "pacient" },
    },
    { path: "/patient/requests", component: PatientDashboardView },
    {
      path: "/patient/requests/new",
      component: PatientRequestCreateView,
      props: { role: "pacient" },
    },
    {
      path: "/patient/notifications",
      component: NotificationsView,
      props: { role: "pacient" },
    },
    {
      path: "/patient/blood-group",
      component: BloodGroupView,
      props: { role: "pacient" },
    },
    {
      path: "/patient/profile",
      component: ProfileView,
      props: { role: "pacient" },
    },
    {
      path: "/relative",
      component: PatientRelativeHomeView,
      props: { role: "apartinator" },
    },
    { path: "/relative/requests", component: RelativeDashboardView },
    {
      path: "/relative/requests/new",
      component: PatientRequestCreateView,
      props: { role: "apartinator" },
    },
    {
      path: "/relative/notifications",
      component: NotificationsView,
      props: { role: "apartinator" },
    },
    {
      path: "/relative/blood-group",
      component: BloodGroupView,
      props: { role: "apartinator" },
    },
    {
      path: "/relative/profile",
      component: ProfileView,
      props: { role: "apartinator" },
    },
    { path: "/admin-requests", component: AdminRequestsView },
    { path: "/admin-users", component: AdminUsersView },
    { path: "/admin-compatibility", component: AdminCompatibilityView },
    {
      path: "/admin/notifications",
      component: NotificationsView,
      props: { role: "admin" },
    },
    {
      path: "/admin/profile",
      component: ProfileView,
      props: { role: "admin" },
    },
  ],
});

// Rutele de rol sunt folosite pentru a verifica dacă utilizatorul autentificat are
// permisiunea de a accesa pagina. Dacă nu, routerul redirecționează la
// pagina de autentificare.

const roleRoutes = {
  "/donor": "donator",
  "/donor/requests": "donator",
  "/donor/notifications": "donator",
  "/donor/blood-group": "donator",
  "/donor/profile": "donator",
  "/patient": "pacient",
  "/patient/requests": "pacient",
  "/patient/requests/new": "pacient",
  "/patient/notifications": "pacient",
  "/patient/blood-group": "pacient",
  "/patient/profile": "pacient",
  "/relative": "apartinator",
  "/relative/requests": "apartinator",
  "/relative/requests/new": "apartinator",
  "/relative/notifications": "apartinator",
  "/relative/blood-group": "apartinator",
  "/relative/profile": "apartinator",
};

// Gardă de navigare: ține panourile demonstrative în spatele
// autentificării demonstrative. Pagina de cereri a adminului cere sesiunea
// de administrator; fiecare rută de rol cere ca rolul autentificat să
// corespundă rolului paginii. Orice altceva este lăsat să treacă.
// Adica o pagină de rol poate fi accesată fără autentificare, dar nu poate fi accesată cu un rol greșit.
// Aceasta permite testarea vizuală a panourilor demonstrative fără autentificare, dar păstrează protecția pentru fluxurile reale de lucru.
router.beforeEach((to) => {
  if (
    [
      "/admin-requests",
      "/admin-users",
      "/admin-compatibility",
      "/admin/notifications",
      "/admin/profile",
    ].includes(to.path) &&
    getAuth() !== "admin"
  ) {
    return "/admin-login";
  }

  if (roleRoutes[to.path]) {
    const auth = getAuth();
    if (auth !== roleRoutes[to.path]) {
      return "/login";
    }
  }

  // Ruta cu parametru a detaliilor cererii donatorului (#/donor/requests/:id)
  // nu poate fi acoperită de tabelul exact de mai sus; prefixul decide rolul.
  if (to.path.startsWith("/donor/requests/") && getAuth() !== "donator") {
    return "/login";
  }

  return true;
});

export default router;
