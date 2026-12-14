<script setup>
// Shared chrome for the mockup-matched post-login dashboards: top bar
// (search, help, notifications, language selector), role-specific sidebar
// nav, mobile bottom nav, and the page slot. Every role view wraps its
// content in this shell; the shell owns navigation and the active-item
// highlight, views only render their content into the slot.
import "../../css/mockup-dashboard.css";
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // Which dashboard is shown: "admin", "donator", "pacient" or
  // "apartinator"; picks the nav items and the brand's home route.
  role: { type: String, required: true },
});

const emit = defineEmits(["sign-out"]);
const route = useRoute();
const router = useRouter();
const { language, setLanguage, t } = useLanguage();
// In-page anchor the user clicked last (e.g. "#notifications"); a non-null
// value means the highlight follows the click, not the route.
const activeAnchor = ref(null);
// The route the brand and "Home" item point at for this role.
const baseRoute = computed(() => {
  if (props.role === "admin") return "/admin-home";
  if (props.role === "donator") return "/donor";
  if (props.role === "apartinator") return "/relative";
  return "/patient";
});
// Sidebar items per role. Items with href: null (admin Users, Blood
// Groups) are display-only: rendered greyed out and not clickable.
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
// Bottom-bar items for phones: notifications has no room there, and
// patient/relative get the centers anchor instead (their Home page has
// the centers section; the donor map lives on the requests page).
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

// Exactly one nav item is highlighted at a time: the current route page,
// or the clicked in-page anchor (anchor wins until navigation happens).
// Links without a href are never active.
function isActive(item) {
  if (!item.href) return false;
  return item.href.startsWith("#")
    ? activeAnchor.value === item.href
    : route.path === item.href && activeAnchor.value === null;
}

// Intercepts nav clicks: anchor items smooth-scroll and light up without
// changing the route; page items reset the anchor highlight and navigate.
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

// Any route change clears an anchor highlight, so an anchor never stays
// lit after navigating away through a link that bypasses the click
// handler above (e.g. a RouterLink).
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
        <span class="visually-hidden">{{ t("dashboard.search") }}</span>
        <i class="bi bi-search" aria-hidden="true"></i>
        <input type="search" :placeholder="t('dashboard.search')" />
      </label>
      <div class="mockup-top-actions">
        <button class="mockup-help" type="button">
          {{ t("dashboard.help") }}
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
          <span class="visually-hidden">{{ t("language.label") }}</span>
          <select
            :value="language"
            @change="setLanguage($event.target.value)"
          >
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
            <a :href="baseRoute" @click="handleNavigation($event, baseRoute)">
              {{ t("dashboard.profile") }}
            </a>
            <span aria-hidden="true">·</span>
            <RouterLink to="/login" @click="emit('sign-out')">
              {{ t("dashboard.logout") }}
            </RouterLink>
          </div>
          <template v-else>
            <a :href="baseRoute" @click="handleNavigation($event, baseRoute)">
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
      <RouterLink to="/login" @click="emit('sign-out')">
        <i class="bi bi-person" aria-hidden="true"></i>
        <span>{{ t("dashboard.profile") }}</span>
      </RouterLink>
    </nav>
  </div>
</template>
