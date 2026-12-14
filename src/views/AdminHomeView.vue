<script setup>
// Admin overview dashboard (#/admin-home): summary stat cards, the three
// newest requests, and live activity figures, all derived from the shared
// request store. Request moderation stays on #/admin-requests.
import "../../css/admin-home.css";
import { computed, watchEffect } from "vue";
import { RouterLink } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

// Per-status counts recomputed from the store on every change, so the
// cards and activity figures always reflect the current demo data.
const openCount = computed(
  () => requests.value.filter((request) => request.status === "Open").length,
);
const matchedCount = computed(
  () =>
    requests.value.filter((request) => request.status === "Matched").length,
);
const closedCount = computed(
  () => requests.value.filter((request) => request.status === "Closed").length,
);

// Builds the four overview cards from the current request counts.
const summaryStats = computed(() => [
  { value: openCount.value, label: "adminHome.activeRequests", tone: "active" },
  { value: matchedCount.value, label: "adminHome.matched", tone: "new" },
  { value: closedCount.value, label: "adminHome.closed", tone: "closed" },
  {
    value: requests.value.length,
    label: "adminHome.total",
    tone: "review",
  },
]);

// Color tone per status in the recent list, and the three newest store
// requests (the store keeps the newest first).
const statusTones = { Open: "new", Matched: "active", Closed: "closed" };
const recentRequests = computed(() => requests.value.slice(0, 3));

// Keeps the browser title aligned with the current language.
watchEffect(() => {
  document.title = t("title.adminHome");
});
</script>

<template>
  <AppDashboardShell role="admin" @sign-out="clearAuth">
    <div class="admin-home-page">
      <header class="mockup-page-heading admin-home-heading">
        <h1>{{ t("adminHome.title") }}</h1>
        <p>{{ t("adminHome.subtitle") }}</p>
      </header>

      <section
        class="admin-home-summary"
        :aria-label="t('adminHome.summaryLabel')"
      >
        <article
          v-for="stat of summaryStats"
          :key="stat.label"
          class="admin-home-stat"
        >
          <span class="admin-home-stat-label" :class="stat.tone">
            {{ t(stat.label) }}
          </span>
          <strong>{{ stat.value }}</strong>
        </article>
      </section>

      <div class="admin-home-panels">
        <section
          class="admin-home-panel admin-home-recent"
          aria-labelledby="admin-recent-title"
        >
          <header class="admin-home-panel-heading">
            <h2 id="admin-recent-title">{{ t("adminHome.recentTitle") }}</h2>
            <p>{{ t("adminHome.recentDescription") }}</p>
          </header>

          <ul v-if="recentRequests.length" class="admin-home-request-list">
            <li v-for="request of recentRequests" :key="request.id">
              <span>{{ request.patient }} · {{ request.bloodGroup }}</span>
              <span
                class="admin-home-status"
                :class="statusTones[request.status]"
              >
                {{ t(`status.${request.status}`) }}
              </span>
            </li>
          </ul>
          <p v-else>{{ t("adminHome.recentEmpty") }}</p>

          <RouterLink class="admin-home-open-requests" to="/admin-requests">
            {{ t("adminHome.openRequests") }}
          </RouterLink>
        </section>

        <section
          class="admin-home-panel admin-home-activity"
          aria-labelledby="admin-activity-title"
        >
          <header class="admin-home-panel-heading">
            <h2 id="admin-activity-title">
              {{ t("adminHome.activityTitle") }}
            </h2>
            <p>{{ t("adminHome.activityDescription") }}</p>
          </header>
          <p>{{ t("adminHome.activityOpen", { count: openCount }) }}</p>
          <p class="admin-home-review-note">
            {{ t("adminHome.activityMatched", { count: matchedCount }) }}
          </p>
          <p class="admin-home-privacy-note">
            {{ t("adminHome.privacyNote") }}
          </p>
        </section>
      </div>
    </div>
  </AppDashboardShell>
</template>
