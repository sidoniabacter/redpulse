<script setup>
import { computed, ref } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import RequestCard from "../components/RequestCard.vue";
import { requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const selectedGroup = ref("all");
const selectedDistance = ref("any");
const appliedGroup = ref("all");
const appliedDistance = ref("any");
const expandedRequest = ref(null);
const showAllCenters = ref(false);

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
const newRequestCount = computed(
  () => requests.value.filter((request) => request.status === "Open").length,
);

document.title = t("dashboard.donorTitle");

function applyFilters() {
  appliedGroup.value = selectedGroup.value;
  appliedDistance.value = selectedDistance.value;
  expandedRequest.value = null;
}

function toggleRequest(id) {
  expandedRequest.value = expandedRequest.value === id ? null : id;
}
</script>

<template>
  <AppDashboardShell role="donator">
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
