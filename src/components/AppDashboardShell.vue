<script setup>
// Cadrul comun al panourilor post-autentificare potrivite machetelor:
// bara de sus (căutare, ajutor, notificări, selector de limbă), navigarea
// laterală pe rol, navigarea mobilă de jos și slotul paginii. Fiecare
// vizualizare de rol își înfășoară conținutul în acest înveliș; învelișul
// deține navigarea și evidențierea elementului activ, iar vizualizările
// afișează doar conținutul în slot.
import "../../css/mockup-dashboard.css";
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // Ce panou este afișat: "admin", "donator", "pacient" sau
  // "apartinator"; alege elementele de navigare și ruta principală a mărcii.
  role: { type: String, required: true },
});

const emit = defineEmits(["sign-out"]);
const route = useRoute();
const router = useRouter();
const { language, setLanguage, t } = useLanguage();
// Ancora din pagină pe care a dat click ultima dată utilizatorul (de ex.
// "#notifications"); o valoare non-null înseamnă că evidențierea urmează
// clickul, nu ruta. Adica dacă utilizatorul dă click pe o ancoră (buton evidentiat),
//  aceasta rămâne evidențiată până la următoarea navigare, chiar dacă ruta nu se schimbă.
const activeAnchor = ref(null);
// Ruta către care punctează marca și elementul "Acasă" pentru acest rol.
const baseRoute = computed(() => {
  if (props.role === "admin") return "/admin-home";
  if (props.role === "donator") return "/donor";
  if (props.role === "apartinator") return "/relative";
  return "/patient";
});
// Elementele barei laterale pe rol. Elementele cu href: null (Utilizatori,
// Grupe de sânge la admin) sunt doar pentru afișare: desenate gri și
// fără click.
const navItems = computed(() => {
  if (props.role === "admin") {
    return [
      {
        key: "home",
        label: t("dashboard.adminHome"),
        href: "/admin-home",
        icon: "bi-house",
      },
      {
        key: "requests",
        label: t("dashboard.requests"),
        href: "/admin-requests",
        icon: "bi-file-earmark-medical",
      },
      {
        key: "users",
        label: t("dashboard.users"),
        href: null,
        icon: "bi-people",
      },
      {
        key: "blood-groups",
        label: t("dashboard.bloodGroups"),
        href: null,
        icon: "bi-droplet",
      },
    ];
  }

  if (props.role === "donator") {
    return [
      {
        key: "home",
        label: t("dashboard.home"),
        href: "/donor",
        icon: "bi-house",
      },
      {
        key: "requests",
        label: t("dashboard.requests"),
        href: "/donor/requests",
        icon: "bi-droplet",
      },
      {
        key: "centers",
        label: t("dashboard.centers"),
        href: "#nearby-centers",
        icon: "bi-geo-alt",
      },
      {
        key: "notifications",
        label: t("dashboard.notifications"),
        href: "#notifications",
        icon: "bi-bell",
      },
    ];
  }

  return [
    {
      key: "home",
      label: t("dashboard.home"),
      href: baseRoute.value,
      icon: "bi-house",
    },
    {
      key: "requests",
      label: t("dashboard.requests"),
      href: `${baseRoute.value}/requests`,
      icon: "bi-file-earmark-medical",
    },
    {
      key: "notifications",
      label: t("dashboard.notifications"),
      href: "#activity",
      icon: "bi-bell",
    },
  ];
});
// Elementele barei de jos pentru telefoane: notificările nu au loc acolo,
// iar pacientul/aparținătorul primește în schimb ancora centrelor (pagina
// lor Acasă are secțiunea de centre; harta donatorului stă pe pagina de
// cereri).
const mobileNavItems = computed(() => {
  const items = navItems.value.filter(
    (item) => item.key !== "notifications" && item.href,
  );
  if (props.role !== "donator" && props.role !== "admin") {
    items.push({
      key: "centers",
      label: t("dashboard.centers"),
      href: "#center-info",
      icon: "bi-geo-alt",
    });
  }
  return items;
});

// Exact un element de navigare este evidențiat odată: pagina rutei
// curente sau ancora din pagină pe care s-a dat clic (ancora câștigă până
// la următoarea navigare). Legăturile fără href nu sunt niciodată active.
function isActive(item) {
  if (!item.href) return false;
  return item.href.startsWith("#")
    ? activeAnchor.value === item.href
    : route.path === item.href && activeAnchor.value === null;
}

// Interceptează clickurile din navigare: elementele-ancoră derulează lin
// și se aprind fără să schimbe ruta; elementele de pagină resetează
// evidențierea ancorei și navighează.
function handleNavigation(event, href) {
  if (!href) {
    event.preventDefault();
    return;
  }

  if (href.startsWith("#")) {
    event.preventDefault();
    activeAnchor.value = href;
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); // Derulează lin la ancora din pagină și evidențiază elementul.
    return;
  }

  event.preventDefault(); // Navigarea pe pagină resetează evidențierea ancorei.
  activeAnchor.value = null;
  router.push(href);
}

// Orice schimbare de rută șterge evidențierea unei ancore, ca o ancoră să
// nu rămână aprinsă după plecarea printr-o legătură care ocolește
// handlerul de click de mai sus (de ex. un RouterLink).
// Adică dacă utilizatorul navighează printr-un RouterLink, evidențierea ancorei se resetează.
watch(
  () => route.fullPath,
  () => {
    activeAnchor.value = null;
  },
);
</script>

<template>
  <div
    class="mockup-app-shell"
    :class="{ 'admin-app-shell': props.role === 'admin' }"
  >
    <header class="mockup-topbar">
      <RouterLink class="mockup-brand" :to="baseRoute">
        <span class="mockup-brand-mark" aria-hidden="true"></span>
        RedPulse
      </RouterLink>
      <label class="mockup-search">
        <span class="visually-hidden">{{ t("dashboard.search") }}</span> //
        Eticheta vizuală pentru câmpul de căutare, ascunsă vizual, dar
        disponibilă pentru cititoarele de ecran.
        <i class="bi bi-search" aria-hidden="true"></i>
        <input type="search" :placeholder="t('dashboard.search')" /> // Câmpul
        de căutare cu pictogramă și text de substituent tradus.
      </label>
      <div class="mockup-top-actions">
        <button class="mockup-help" type="button">
          {{ t("dashboard.help") }} // Butonul de ajutor cu text tradus.
        </button>
        <button
          class="mockup-notification"
          type="button"
          id="notifications"
          :aria-label="t('dashboard.notifications')"
        >
          <i class="bi bi-bell" aria-hidden="true"></i>
          <span class="notification-count">2</span>
        </button>
        <label class="mockup-language">
          <span class="visually-hidden">{{ t("language.label") }}</span> //
          Eticheta vizuală pentru selectorul de limbă, ascunsă vizual, dar
          disponibilă pentru cititoarele de ecran.
          <select :value="language" @change="setLanguage($event.target.value)">
            // Selectorul de limbă cu opțiuni traduse și apel la funcția de
            schimbare a limbii.
            <option value="ro">RO</option>
            <option value="en">EN</option>
          </select>
          <i class="bi bi-chevron-down" aria-hidden="true"></i>
        </label>
      </div>
    </header>

    <div class="mockup-dashboard-layout">
      <aside class="mockup-sidebar">
        <nav :aria-label="t('dashboard.navLabel')">
          // Eticheta vizuală pentru navigarea laterală, tradusă.
          <template v-for="item of navItems" :key="item.key">
            // Iterează prin elementele de navigare și le afișează ca legături
            sau elemente dezactivate.
            <a
              v-if="item.href"
              :href="item.href"
              :class="{ active: isActive(item) }"
              @click="handleNavigation($event, item.href)"
            >
              <i class="bi" :class="item.icon" aria-hidden="true"></i>
              {{ item.label }} // Afișează pictograma și eticheta elementului de
              navigare.
            </a>
            <span v-else class="mockup-nav-disabled" aria-disabled="true">
              <i class="bi" :class="item.icon" aria-hidden="true"></i>
              {{ item.label }} // Afișează pictograma și eticheta elementului de
              navigare dezactivat.
            </span>
          </template>
        </nav>
        <div class="mockup-profile">
          <span>
            {{
              t(
                props.role === "admin"
                  ? "dashboard.myAccount"
                  : "dashboard.profile",
              ).toUpperCase()
            }}
          </span>
          <div v-if="props.role === 'admin'" class="mockup-profile-links">
            <a :href="baseRoute" @click="handleNavigation($event, baseRoute)">
              {{ t("dashboard.profile") }} // Afișează legătura către profilul
              utilizatorului, cu text tradus.
            </a>
            <span aria-hidden="true">·</span>
            <RouterLink to="/login" @click="emit('sign-out')">
              {{ t("dashboard.logout") }} // Afișează legătura de deconectare,
              cu text tradus.
            </RouterLink>
          </div>
          <template v-else>
            <a :href="baseRoute" @click="handleNavigation($event, baseRoute)">
              {{ t(`role.${role}`) }} · {{ t("dashboard.profile") }} // Afișează
              rolul utilizatorului și legătura către profil, cu text tradus.
            </a>
            <RouterLink to="/login" @click="emit('sign-out')">
              {{ t("dashboard.logout") }} // Afișează legătura de deconectare,
              cu text tradus.
            </RouterLink>
          </template>
        </div>
      </aside>

      <main class="mockup-dashboard-main">
        <slot></slot>
      </main>
    </div>

    <nav class="mockup-bottom-nav" :aria-label="t('dashboard.mobileNav')">
      // Eticheta vizuală pentru navigarea mobilă, tradusă.
      <a
        v-for="item of mobileNavItems"
        :key="item.key"
        :href="item.href"
        :class="{ active: isActive(item) }"
        @click="handleNavigation($event, item.href)"
      >
        <i class="bi" :class="item.icon" aria-hidden="true"></i>
        <span>{{ item.label }}</span> // Afișează pictograma și eticheta
        elementului de navigare mobil.
      </a>
      <RouterLink to="/login" @click="emit('sign-out')">
        <i class="bi bi-person" aria-hidden="true"></i>
        <span>{{ t("dashboard.profile") }}</span> // Afișează pictograma și
        eticheta legăturii de profil în navigarea mobilă.
      </RouterLink>
    </nav>
  </div>
</template>
