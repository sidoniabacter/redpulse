<script setup>
// Pagina de cereri a donatorului (#/donor/requests): toate cele 8 grupe de
// sânge, normalizare 0/O, filtrare opțională după compatibilitate ABO/Rh cu
// grupa donatorului și cardul centrelor apropiate cu link real la director.
import { computed, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import RequestCard from "../components/RequestCard.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  BLOOD_GROUPS,
  canDonateTo,
  isSameBloodGroup,
} from "../lib/blood-compatibility.js";
import { getProfileForRole } from "../lib/demo-account.js";
import { getCentersForCity } from "../lib/centers-data.js";
import { requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const router = useRouter();
const donorProfile = getProfileForRole("donator");

const selectedGroup = ref("all");
const selectedDistance = ref("any");
const compatibleOnly = ref(false);
const selectedComponent = ref("all");
const appliedGroup = ref("all");
const appliedDistance = ref("any");
const appliedCompatibleOnly = ref(false);
const appliedComponent = ref("all");
const showAllCenters = ref(false);

const donorGroup = computed(() => donorProfile.value.bloodGroup);
const donorCity = computed(() => donorProfile.value.city || "Cluj-Napoca");
const nearestCenters = computed(() => getCentersForCity(donorCity.value));
const nearestCenter = computed(() => nearestCenters.value[0] ?? null);

const matchedRequests = computed(() => {
  let list = requests.value.filter((request) => {
    const matchesGroup =
      appliedGroup.value === "all" ||
      isSameBloodGroup(request.bloodGroup, appliedGroup.value);
    const matchesComponent =
      appliedComponent.value === "all" ||
      (request.component || "wholeBlood") === appliedComponent.value;
    const matchesCompatible =
      !appliedCompatibleOnly.value ||
      canDonateTo(
        donorGroup.value,
        request.bloodGroup,
        request.component || "wholeBlood",
      );
    const matchesDistance =
      appliedDistance.value === "any" ||
      request.distanceKm <= Number(appliedDistance.value);

    return (
      request.status !== "Closed" &&
      request.status !== "Draft" &&
      request.status !== "Fulfilled" &&
      matchesGroup &&
      matchesComponent &&
      matchesCompatible &&
      matchesDistance
    );
  });

  return list.sort((a, b) => {
    const aUrgent = a.urgent ? 0 : 1;
    const bUrgent = b.urgent ? 0 : 1;
    if (aUrgent !== bUrgent) return aUrgent - bUrgent;

    const aDate = a.neededBy ? new Date(`${a.neededBy}T23:59:59`) : null;
    const bDate = b.neededBy ? new Date(`${b.neededBy}T23:59:59`) : null;
    if (aDate && bDate) return aDate.getTime() - bDate.getTime();
    if (aDate) return -1;
    if (bDate) return 1;
    return 0;
  });
});

const newRequestCount = computed(
  () => requests.value.filter((request) => request.status === "Open").length,
);

const today = new Date();
today.setHours(0, 0, 0, 0);
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

function isExpiringSoon(request) {
  if (!request.neededBy) return false;
  const d = new Date(`${request.neededBy}T23:59:59`);
  if (Number.isNaN(d.getTime())) return false;
  d.setHours(0, 0, 0, 0);
  return d.getTime() === today.getTime() || d.getTime() === tomorrow.getTime();
}

document.title = t("dashboard.donorTitle");

function applyFilters() {
  appliedGroup.value = selectedGroup.value;
  appliedDistance.value = selectedDistance.value;
  appliedCompatibleOnly.value = compatibleOnly.value;
  appliedComponent.value = selectedComponent.value;
}

function openRequest(id) {
  router.push(`/donor/requests/${id}`);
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
          <option v-for="group of BLOOD_GROUPS" :key="group" :value="group">
            {{ group }}
          </option>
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
      <label class="mockup-field">
        {{ t("dashboard.bloodComponent") }}
        <select v-model="selectedComponent" @change="applyFilters">
          <option value="all">{{ t("dashboard.allComponents") }}</option>
          <option value="wholeBlood">{{ t("dashboard.componentWholeBlood") }}</option>
          <option value="platelets">{{ t("dashboard.componentPlatelets") }}</option>
          <option value="plasma">{{ t("dashboard.componentPlasma") }}</option>
        </select>
      </label>
      <label class="donor-compat-toggle">
        <input
          v-model="compatibleOnly"
          type="checkbox"
          @change="applyFilters"
        />
        <span>{{ t("dashboard.compatibleOnly", { group: donorGroup }) }}</span>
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
            :donor-group="donorGroup"
            :is-compatible-match="canDonateTo(donorGroup, request.bloodGroup)"
            :is-expiring-soon="isExpiringSoon(request)"
            @view="openRequest"
          >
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
        <p class="center-distance">
          {{
            nearestCenter
              ? `${t(nearestCenter.nameKey)} · ${nearestCenter.city}`
              : t("dashboard.centerDistance")
          }}
        </p>
        <p v-if="showAllCenters" class="center-distance">
          {{ t("dashboard.secondCenter") }}
        </p>
        <div class="nearby-center-actions">
          <button
            class="mockup-button"
            type="button"
            @click="showAllCenters = !showAllCenters"
          >
            {{ t("dashboard.viewCenters") }}
          </button>
          <RouterLink class="mockup-button" to="/donor/centers">
            {{ t("dashboard.openCentersDirectory") }}
          </RouterLink>
        </div>
      </section>
    </div>
  </AppDashboardShell>
</template>
