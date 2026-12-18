<script setup>
// Cadrul comun al panourilor post-autentificare: bara de sus (căutare live,
// modal ajutor, clopoțel notificări cu contor real, selector de limbă),
// navigarea laterală pe rol, navigarea mobilă de jos și slotul paginii.
import "../../css/mockup-dashboard.css";
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { useLanguage } from "../lib/language.js";
import { unreadCountForRole } from "../lib/notification-store.js";
import { requests } from "../lib/request-store.js";
import { DONATION_CENTERS } from "../lib/centers-data.js";

const props = defineProps({
  role: { type: String, required: true },
});

const emit = defineEmits(["sign-out"]);
const route = useRoute();
const router = useRouter();
const { language, setLanguage, t } = useLanguage();
const activeAnchor = ref(null);
const helpOpen = ref(false);
const searchText = ref("");
const searchFocused = ref(false);

const unreadCount = unreadCountForRole(() => props.role);

const baseRoute = computed(() => {
  if (props.role === "admin") return "/admin-home";
  if (props.role === "donator") return "/donor";
  if (props.role === "apartinator") return "/relative";
  return "/patient";
});

const profileRoute = computed(() =>
  props.role === "admin" ? "/admin/profile" : `${baseRoute.value}/profile`,
);

const notificationsRoute = computed(() =>
  props.role === "admin"
    ? "/admin/notifications"
    : `${baseRoute.value}/notifications`,
);

const requestsRoute = computed(() => {
  if (props.role === "admin") return "/admin-requests";
  return `${baseRoute.value}/requests`;
});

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
        href: "/admin-users",
        icon: "bi-people",
      },
      {
        key: "blood-groups",
        label: t("dashboard.bloodGroups"),
        href: "/admin-compatibility",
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
        href: "/donor/centers",
        icon: "bi-geo-alt",
      },
      {
        key: "notifications",
        label: t("dashboard.notifications"),
        href: "/donor/notifications",
        icon: "bi-bell",
      },
      {
        key: "blood-groups",
        label: t("dashboard.bloodGroups"),
        href: "/donor/blood-group",
        icon: "bi-droplet-half",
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
      href: `${baseRoute.value}/notifications`,
      icon: "bi-bell",
    },
    {
      key: "blood-groups",
      label: t("dashboard.bloodGroups"),
      href: `${baseRoute.value}/blood-group`,
      icon: "bi-droplet-half",
    },
  ];
});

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

// Rezultate rapide pentru bara de căutare din antet: cereri și centre.
const searchResults = computed(() => {
  const query = searchText.value.trim().toLowerCase();
  if (!query) return [];

  const matches = [];
  for (const req of requests.value) {
    if (
      props.role === "donator" &&
      (req.status === "Closed" ||
        req.status === "Draft" ||
        req.status === "Fulfilled")
    ) {
      continue;
    }
    const text = `${req.bloodGroup} ${req.hospital} ${req.city || ""} ${req.patient}`.toLowerCase();
    if (text.includes(query)) {
      const target =
        props.role === "donator"
          ? `/donor/requests/${req.id}`
          : requestsRoute.value;
      matches.push({
        id: `req-${req.id}`,
        label: `${req.bloodGroup} · ${req.hospital}`,
        sub: `${req.patient} · ${t(`status.${req.status}`)}`,
        route: target,
      });
    }
  }

  if (props.role === "donator") {
    for (const center of DONATION_CENTERS) {
      const name = t(center.nameKey);
      if (`${name} ${center.city} ${center.address}`.toLowerCase().includes(query)) {
        matches.push({
          id: `center-${center.id}`,
          label: name,
          sub: `${center.city} · ${center.hours}`,
          route: "/donor/centers",
        });
      }
    }
  }

  return matches.slice(0, 5);
});

function isActive(item) {
  if (!item.href) return false;
  return item.href.startsWith("#")
    ? activeAnchor.value === item.href
    : route.path === item.href && activeAnchor.value === null;
}

function handleNavigation(event, href) {
  if (!href) {
    event.preventDefault();
    return;
  }

  if (href.startsWith("#")) {
    event.preventDefault();
    activeAnchor.value = href;
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    return;
  }

  event.preventDefault();
  activeAnchor.value = null;
  router.push(href);
}

function openNotifications() {
  activeAnchor.value = null;
  router.push(notificationsRoute.value);
}

function selectSearchResult(targetRoute) {
  searchText.value = "";
  searchFocused.value = false;
  router.push(targetRoute);
}

function submitSearch() {
  if (searchResults.value.length > 0) {
    selectSearchResult(searchResults.value[0].route);
  } else {
    searchFocused.value = false;
    router.push(requestsRoute.value);
  }
}

function closeSearchSoon() {
  setTimeout(() => {
    searchFocused.value = false;
  }, 160);
}

watch(
  () => route.fullPath,
  () => {
    activeAnchor.value = null;
    helpOpen.value = false;
    searchFocused.value = false;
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
      <div class="mockup-search-wrap">
        <form class="mockup-search" @submit.prevent="submitSearch">
          <span class="visually-hidden">{{ t("dashboard.search") }}</span>
          <i class="bi bi-search" aria-hidden="true"></i>
          <input
            v-model="searchText"
            type="search"
            :placeholder="t('dashboard.search')"
            :aria-label="t('dashboard.search')"
            @focus="searchFocused = true"
            @blur="closeSearchSoon"
          />
        </form>
        <div
          v-if="searchFocused && searchText.trim()"
          class="mockup-search-dropdown"
          role="listbox"
        >
          <button
            v-for="item of searchResults"
            :key="item.id"
            type="button"
            class="mockup-search-result"
            @mousedown.prevent="selectSearchResult(item.route)"
          >
            <strong>{{ item.label }}</strong>
            <span>{{ item.sub }}</span>
          </button>
          <p v-if="searchResults.length === 0" class="mockup-search-empty">
            {{ t("dashboard.searchResultsEmpty") }}
          </p>
        </div>
      </div>
      <div class="mockup-top-actions">
        <button
          class="mockup-help"
          type="button"
          :aria-expanded="String(helpOpen)"
          @click="helpOpen = true"
        >
          {{ t("dashboard.help") }}
        </button>
        <button
          class="mockup-notification"
          type="button"
          id="notifications"
          :aria-label="t('dashboard.notifications')"
          @click="openNotifications"
        >
          <i class="bi bi-bell" aria-hidden="true"></i>
          <span v-if="unreadCount > 0" class="notification-count">
            {{ unreadCount }}
          </span>
        </button>
        <label class="mockup-language">
          <span class="visually-hidden">{{ t("language.label") }}</span>
          <select :value="language" @change="setLanguage($event.target.value)">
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
          <template v-for="item of navItems" :key="item.key">
            <a
              v-if="item.href"
              :href="item.href"
              :class="{ active: isActive(item) }"
              @click="handleNavigation($event, item.href)"
            >
              <i class="bi" :class="item.icon" aria-hidden="true"></i>
              {{ item.label }}
            </a>
            <span v-else class="mockup-nav-disabled" aria-disabled="true">
              <i class="bi" :class="item.icon" aria-hidden="true"></i>
              {{ item.label }}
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
            <a
              :href="profileRoute"
              @click="handleNavigation($event, profileRoute)"
            >
              {{ t("dashboard.profile") }}
            </a>
            <span aria-hidden="true">·</span>
            <RouterLink to="/login" @click="emit('sign-out')">
              {{ t("dashboard.logout") }}
            </RouterLink>
          </div>
          <template v-else>
            <a
              :href="profileRoute"
              @click="handleNavigation($event, profileRoute)"
            >
              {{ t(`role.${role}`) }} · {{ t("dashboard.profile") }}
            </a>
            <RouterLink to="/login" @click="emit('sign-out')">
              {{ t("dashboard.logout") }}
            </RouterLink>
          </template>
        </div>
      </aside>

      <main class="mockup-dashboard-main">
        <slot></slot>
      </main>
    </div>

    <nav class="mockup-bottom-nav" :aria-label="t('dashboard.mobileNav')">
      <a
        v-for="item of mobileNavItems"
        :key="item.key"
        :href="item.href"
        :class="{ active: isActive(item) }"
        @click="handleNavigation($event, item.href)"
      >
        <i class="bi" :class="item.icon" aria-hidden="true"></i>
        <span>{{ item.label }}</span>
      </a>
      <a
        :href="profileRoute"
        :class="{ active: route.path === profileRoute }"
        @click="handleNavigation($event, profileRoute)"
      >
        <i class="bi bi-person" aria-hidden="true"></i>
        <span>{{ t("dashboard.profile") }}</span>
      </a>
    </nav>

    <div
      v-if="helpOpen"
      class="request-edit-overlay"
      @click.self="helpOpen = false"
    >
      <section
        class="request-edit-dialog help-dialog"
        role="dialog"
        aria-modal="true"
        :aria-label="t('dashboard.helpTitle')"
      >
        <h2>{{ t("dashboard.helpTitle") }}</h2>
        <ol class="help-steps">
          <li>{{ t("dashboard.helpStep1") }}</li>
          <li>{{ t("dashboard.helpStep2") }}</li>
          <li>{{ t("dashboard.helpStep3") }}</li>
        </ol>
        <p class="help-demo-note">{{ t("dashboard.helpDemoNote") }}</p>
        <div class="request-edit-actions">
          <button
            type="button"
            class="mockup-button primary"
            @click="helpOpen = false"
          >
            {{ t("dashboard.closeHelp") }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
