<script setup>
// Pagina de intrare a donatorului (#/donor): contor live al cererilor Deschise,
// link real către centrele de donare și autoevaluarea orientativă de
// eligibilitate și interval între donări (INTS România / OMS).
import { computed } from "vue";
import { RouterLink } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  donorEligibility,
  resetDonorEligibility,
  updateDonorEligibility,
  useEligibilitySummary,
} from "../lib/donor-eligibility.js";
import { requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const eligibilitySummary = useEligibilitySummary();

const openRequestCount = computed(
  () => requests.value.filter((request) => request.status === "Open").length,
);

const statusBanner = computed(() => {
  const s = eligibilitySummary.value;
  if (s.status === "deferred") {
    return t("dashboard.eligibilityStatusDeferred");
  }
  if (s.status === "cooldown") {
    return t("dashboard.eligibilityStatusCooldown", {
      days: s.daysRemaining,
      date: s.nextEligibleDate,
    });
  }
  return t("dashboard.eligibilityStatusEligible");
});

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
          <RouterLink class="mockup-button" to="/donor/centers">
            {{ t("dashboard.viewCenters") }}
          </RouterLink>
        </section>
      </div>

      <section
        class="dashboard-home-card eligibility-card"
        aria-labelledby="eligibility-check-title"
      >
        <div class="eligibility-header">
          <div>
            <h2 id="eligibility-check-title">
              {{ t("dashboard.eligibilityTitle") }}
            </h2>
            <p class="dashboard-home-card-copy">
              {{ t("dashboard.eligibilitySubtitle") }}
            </p>
          </div>
          <button
            type="button"
            class="mockup-button"
            @click="resetDonorEligibility"
          >
            {{ t("dashboard.resetEligibility") }}
          </button>
        </div>

        <div class="eligibility-checklist">
          <label class="eligibility-item">
            <input
              type="checkbox"
              :checked="donorEligibility.ageOk"
              @change="updateDonorEligibility({ ageOk: $event.target.checked })"
            />
            <span>{{ t("dashboard.eligibilityAge") }}</span>
          </label>
          <label class="eligibility-item">
            <input
              type="checkbox"
              :checked="donorEligibility.weightOk"
              @change="
                updateDonorEligibility({ weightOk: $event.target.checked })
              "
            />
            <span>{{ t("dashboard.eligibilityWeight") }}</span>
          </label>
          <label class="eligibility-item">
            <input
              type="checkbox"
              :checked="donorEligibility.healthyToday"
              @change="
                updateDonorEligibility({ healthyToday: $event.target.checked })
              "
            />
            <span>{{ t("dashboard.eligibilityHealthy") }}</span>
          </label>
          <label class="eligibility-item">
            <input
              type="checkbox"
              :checked="donorEligibility.noRecentProcedure"
              @change="
                updateDonorEligibility({
                  noRecentProcedure: $event.target.checked,
                })
              "
            />
            <span>{{ t("dashboard.eligibilityProcedure") }}</span>
          </label>
        </div>

        <div class="eligibility-cooldown-row">
          <label class="mockup-field">
            {{ t("dashboard.donationTypeLabel") }}
            <select
              :value="donorEligibility.donationType"
              @change="
                updateDonorEligibility({ donationType: $event.target.value })
              "
            >
              <option value="wholeBlood">
                {{ t("dashboard.donationWholeBlood") }}
              </option>
              <option value="platelets">
                {{ t("dashboard.donationPlatelets") }}
              </option>
              <option value="plasma">
                {{ t("dashboard.donationPlasma") }}
              </option>
            </select>
          </label>
          <label class="mockup-field">
            {{ t("dashboard.lastDonationLabel") }}
            <input
              type="date"
              :value="donorEligibility.lastDonationDate"
              @input="
                updateDonorEligibility({
                  lastDonationDate: $event.target.value,
                })
              "
            />
          </label>
        </div>

        <p
          class="eligibility-result"
          :class="`eligibility-${eligibilitySummary.status}`"
          role="status"
        >
          {{ statusBanner }}
        </p>
      </section>

      <aside class="dashboard-home-note">
        <i class="bi bi-heart-pulse" aria-hidden="true"></i>
        <div>
          <h2>{{ t("dashboard.donorHomeNextStep") }}</h2>
          <p>{{ t("dashboard.donorHomeSafety") }}</p>
        </div>
      </aside>
    </div>
  </AppDashboardShell>
</template>
