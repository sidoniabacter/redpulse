<script setup>
import "../../css/mockup-dashboard.css";
import { computed, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { clearAuth } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  role: { type: String, required: true },
});

const route = useRoute();
const router = useRouter();
const { language, setLanguage, t } = useLanguage();
const activeAnchor = ref(null);
const baseRoute = computed(() => {
  if (props.role === "admin") return "/admin-home";
  if (props.role === "donator") return "/donor";
  if (props.role === "apartinator") return "/relative";
  return "/patient";
});
const activeKey = "home";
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

function isActive(item) {
  if (!item.href) return false;
  if (item.href === baseRoute.value) {
    return item.key === activeKey && activeAnchor.value === null;
  }
  return item.href.startsWith("#")
    ? activeAnchor.value === item.href
    : route.path === item.href;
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
            <RouterLink to="/login" @click="clearAuth">
              {{ t("dashboard.logout") }}
            </RouterLink>
          </div>
          <template v-else>
            <a :href="baseRoute" @click="handleNavigation($event, baseRoute)">
              {{ t(`role.${role}`) }} · {{ t("dashboard.profile") }}
            </a>
            <RouterLink to="/login" @click="clearAuth">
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
      <RouterLink to="/login" @click="clearAuth">
        <i class="bi bi-person" aria-hidden="true"></i>
        <span>{{ t("dashboard.profile") }}</span>
      </RouterLink>
    </nav>
  </div>
</template>
