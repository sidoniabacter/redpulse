<script setup>
import "../../css/admin-home.css";
import { watchEffect } from "vue";
import { RouterLink } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

const summaryStats = [
  { value: 24, label: "adminHome.activeRequests", tone: "active" },
  { value: 6, label: "adminHome.newToday", tone: "new" },
  { value: 18, label: "adminHome.closed", tone: "closed" },
  { value: 3, label: "adminHome.needsReview", tone: "review" },
];

const recentRequests = [
  {
    id: "a-positive",
    request: "adminHome.requestA",
    status: "adminHome.statusNew",
    tone: "new",
  },
  {
    id: "o-negative",
    request: "adminHome.requestO",
    status: "adminHome.statusActive",
    tone: "active",
  },
  {
    id: "b-positive",
    request: "adminHome.requestB",
    status: "adminHome.statusReview",
    tone: "review",
  },
];

watchEffect(() => {
  document.title = t("title.adminHome");
});
</script>

<template>
  <AppDashboardShell role="admin">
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

          <ul class="admin-home-request-list">
            <li v-for="request of recentRequests" :key="request.id">
              <span>{{ t(request.request) }}</span>
              <span class="admin-home-status" :class="request.tone">
                {{ t(request.status) }}
              </span>
            </li>
          </ul>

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
          <p>{{ t("adminHome.activityNew") }}</p>
          <p class="admin-home-review-note">
            {{ t("adminHome.activityReview") }}
          </p>
          <p class="admin-home-privacy-note">
            {{ t("adminHome.privacyNote") }}
          </p>
        </section>
      </div>
    </div>
  </AppDashboardShell>
</template>
