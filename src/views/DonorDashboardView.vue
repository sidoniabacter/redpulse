<script setup>
// Donor requests page (#/donor/requests): the matched-request cards plus
// the approximate nearby-centers card. Reads the shared request store and
// never shows Closed requests — those are admin-only history.
import { computed, ref } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import RequestCard from "../components/RequestCard.vue";
import { clearAuth } from "../lib/app-config.js";
import { requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
// The form selects and the values actually applied to the list are kept
// apart so the list only re-filters when "Apply filters" runs.
const selectedGroup = ref("all");
const selectedDistance = ref("any");
const appliedGroup = ref("all");
const appliedDistance = ref("any");
// Id of the request card currently expanded ("See request"); one at a time.
const expandedRequest = ref(null);
const showAllCenters = ref(false);

// Live filter over the store: never Closed, and matching both applied
// filters (blood group and maximum distance).
const matchedRequests = computed(() =>
  requests.value.filter((request) => {
    const matchesGroup =
      appliedGroup.value === "all" ||
      request.bloodGroup === appliedGroup.value;
    const matchesDistance =
      appliedDistance.value === "any" ||
      request.distanceKm <= Number(appliedDistance.value);

    return request.status !== "Closed" && matchesGroup && matchesDistance;
  }),
);
// Counts open requests for the summary above the matched-request list.
const newRequestCount = computed(
  () => requests.value.filter((request) => request.status === "Open").length,
);

document.title = t("dashboard.donorTitle");

// Copies the selects into the applied values, re-filtering the card list;
// also collapses any expanded request so the list re-opens from the top.
function applyFilters() {
  appliedGroup.value = selectedGroup.value;
  appliedDistance.value = selectedDistance.value;
  expandedRequest.value = null;
}

// "See request" toggles the details block inside that card; clicking the
// same card again collapses it.
function toggleRequest(id) {
  expandedRequest.value = expandedRequest.value === id ? null : id;
}
</script>

<template>
  <AppDashboardShell role="donator" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.donorTitle") }}</h1>
      <p>{{ t("dashboard.donorSubtitle") }}</p>
    </header>

    <form class="donor-filter-row" @submit.prevent="applyFilters">
      <label class="mockup-field">
        {{ t("dashboard.group") }}
        <select v-model="selectedGroup" @change="applyFilters">
          <option value="all">{{ t("dashboard.allGroups") }}</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="0-">0-</option>
        </select>
      </label>
      <label class="mockup-field donor-filter-distance">
        {{ t("dashboard.distance") }}
        <select v-model="selectedDistance" @change="applyFilters">
          <option value="any">{{ t("dashboard.anyDistance") }}</option>
          <option value="5">5 km</option>
          <option value="10">10 km</option>
        </select>
      </label>
      <button class="mockup-button" type="submit">
        {{ t("dashboard.applyFilters") }}
      </button>
      <span class="new-request-count">
        {{ t("dashboard.newRequests", { count: newRequestCount }) }}
      </span>
    </form>

    <div class="donor-content-grid">
      <section
        id="matched-requests"
        class="matched-request-list"
        :aria-label="t('dashboard.requests')"
      >
        <template v-if="matchedRequests.length">
          <RequestCard
            v-for="request of matchedRequests"
            :key="request.id"
            :request="request"
            @view="toggleRequest"
          >
            <p
              v-if="expandedRequest === request.id"
              class="matched-request-details"
            >
              {{ request.hospital }} ·
              {{
                t("dashboard.distanceKm", {
                  distance: request.distanceKm,
                })
              }}
            </p>
          </RequestCard>
        </template>
        <p v-else class="mockup-empty-state">
          {{ t("dashboard.noMatches") }}
        </p>
      </section>

      <section
        id="nearby-centers"
        class="nearby-center-card"
        :aria-labelledby="'nearby-centers-title'"
      >
        <h2 id="nearby-centers-title">
          {{ t("dashboard.nearbyCenters") }}
        </h2>
        <p class="nearby-center-intro">
          {{ t("dashboard.chooseCenter") }}
        </p>
        <div
          class="approximate-map"
          role="img"
          :aria-label="t('dashboard.approxMap')"
        >
          <span>{{ t("dashboard.approxMap") }}</span>
          <i class="map-marker primary-marker" aria-hidden="true"></i>
          <i class="map-marker secondary-marker" aria-hidden="true"></i>
        </div>
        <p class="center-distance">{{ t("dashboard.centerDistance") }}</p>
        <p v-if="showAllCenters" class="center-distance">
          {{ t("dashboard.secondCenter") }}
        </p>
        <button
          class="mockup-button"
          type="button"
          @click="showAllCenters = !showAllCenters"
        >
          {{ t("dashboard.viewCenters") }}
        </button>
      </section>
    </div>
  </AppDashboardShell>
</template>
