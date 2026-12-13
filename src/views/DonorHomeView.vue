<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const openRequestCount = computed(
  () => requests.value.filter((request) => request.status === "Open").length,
);

document.title = t("dashboard.donorHomeTitle");
</script>

<template>
  <AppDashboardShell role="donator">
    <div class="donor-home-page">
      <header class="donor-home-hero">
        <div class="donor-home-copy">
          <p class="donor-home-eyebrow">
            {{ t("dashboard.donorHomeEyebrow") }}
          </p>
          <h1>{{ t("dashboard.donorHomeTitle") }}</h1>
          <p class="donor-home-intro">
            {{ t("dashboard.donorHomeIntro") }}
          </p>
          <RouterLink class="mockup-button primary" to="/donor/requests">
            <i class="bi bi-droplet" aria-hidden="true"></i>
            {{ t("dashboard.browseRequests") }}
          </RouterLink>
        </div>
        <div class="donor-home-art" aria-hidden="true">
          <span class="donor-home-art-ring">
            <i class="bi bi-heart-pulse"></i>
          </span>
        </div>
      </header>

      <div class="donor-home-grid">
        <section
          class="donor-home-card donor-home-matches"
          aria-labelledby="donor-home-matches-title"
        >
          <span class="donor-home-card-icon" aria-hidden="true">
            <i class="bi bi-droplet-half"></i>
          </span>
          <p id="donor-home-matches-title" class="donor-home-card-label">
            {{ t("dashboard.openRequests") }}
          </p>
          <strong>{{ openRequestCount }}</strong>
          <p class="donor-home-card-copy">
            {{ t("dashboard.openRequestsHint") }}
          </p>
          <RouterLink class="mockup-button" to="/donor/requests">
            {{ t("dashboard.browseRequests") }}
          </RouterLink>
        </section>

        <section
          id="nearby-centers"
          class="donor-home-card donor-home-center"
          aria-labelledby="donor-home-center-title"
        >
          <span class="donor-home-card-icon" aria-hidden="true">
            <i class="bi bi-geo-alt"></i>
          </span>
          <p class="donor-home-card-label">
            {{ t("dashboard.nearestCenter") }}
          </p>
          <h2 id="donor-home-center-title">
            {{ t("dashboard.centerDistance") }}
          </h2>
          <p class="donor-home-card-copy">
            {{ t("dashboard.chooseCenter") }}
          </p>
          <RouterLink class="mockup-button" to="/donor/requests">
            {{ t("dashboard.viewCenters") }}
          </RouterLink>
        </section>
      </div>

      <aside class="donor-home-note">
        <i class="bi bi-heart-pulse" aria-hidden="true"></i>
        <div>
          <h2>{{ t("dashboard.donorHomeNextStep") }}</h2>
          <p>{{ t("dashboard.donorHomeSafety") }}</p>
        </div>
      </aside>
    </div>
  </AppDashboardShell>
</template>
