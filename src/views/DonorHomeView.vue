<script setup>
// Pagina de intrare a donatorului (#/donor): secțiunea principală, un
// contor live al cererilor Deschise din stoc și cardul centrelor din
// apropiere. Fluxul complet al cererilor potrivite stă la
// #/donor/requests.
import { computed } from "vue";
import { RouterLink } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
// Cifră live: se actualizează automat pe măsură ce cererile sunt create,
// potrivite sau închise în alte părți ale aplicației.
const openRequestCount = computed(
  () => requests.value.filter((request) => request.status === "Open").length,
);

document.title = t("dashboard.donorHomeTitle");
</script>

<template>
  <AppDashboardShell role="donator" @sign-out="clearAuth">
    <div class="dashboard-home-page">
      <header class="dashboard-home-hero">
        <div class="dashboard-home-copy">
          <p class="dashboard-home-eyebrow">
            {{ t("dashboard.donorHomeEyebrow") }}
          </p>
          <h1>{{ t("dashboard.donorHomeTitle") }}</h1>
          <p class="dashboard-home-intro">
            {{ t("dashboard.donorHomeIntro") }}
          </p>
          <RouterLink class="mockup-button primary" to="/donor/requests">
            <i class="bi bi-droplet" aria-hidden="true"></i>
            {{ t("dashboard.browseRequests") }}
          </RouterLink>
        </div>
        <div class="dashboard-home-art" aria-hidden="true">
          <span class="dashboard-home-art-ring">
            <i class="bi bi-heart-pulse"></i>
          </span>
        </div>
      </header>

      <div class="dashboard-home-grid">
        <section
          class="dashboard-home-card dashboard-home-count-card"
          aria-labelledby="donor-home-matches-title"
        >
          <span class="dashboard-home-card-icon" aria-hidden="true">
            <i class="bi bi-droplet-half"></i>
          </span>
          <p id="donor-home-matches-title" class="dashboard-home-card-label">
            {{ t("dashboard.openRequests") }}
          </p>
          <strong>{{ openRequestCount }}</strong>
          <p class="dashboard-home-card-copy">
            {{ t("dashboard.openRequestsHint") }}
          </p>
          <RouterLink class="mockup-button" to="/donor/requests">
            {{ t("dashboard.browseRequests") }}
          </RouterLink>
        </section>

        <section
          id="nearby-centers"
          class="dashboard-home-card dashboard-home-center"
          aria-labelledby="donor-home-center-title"
        >
          <span class="dashboard-home-card-icon" aria-hidden="true">
            <i class="bi bi-geo-alt"></i>
          </span>
          <p class="dashboard-home-card-label">
            {{ t("dashboard.nearestCenter") }}
          </p>
          <h2 id="donor-home-center-title">
            {{ t("dashboard.centerDistance") }}
          </h2>
          <p class="dashboard-home-card-copy">
            {{ t("dashboard.chooseCenter") }}
          </p>
          <RouterLink class="mockup-button" to="/donor/requests">
            {{ t("dashboard.viewCenters") }}
          </RouterLink>
        </section>
      </div>

      <aside class="dashboard-home-note">
        <i class="bi bi-heart-pulse" aria-hidden="true"></i>
        <div>
          <h2>{{ t("dashboard.donorHomeNextStep") }}</h2>
          // Afișează titlul notei de sub panou, tradus.
          <p>{{ t("dashboard.donorHomeSafety") }}</p>
          // Afișează textul notei de sub panou, tradus.
        </div>
      </aside>
    </div>
  </AppDashboardShell>
</template>
