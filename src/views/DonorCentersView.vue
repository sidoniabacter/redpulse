<script setup>
// Pagina centrelor de donare (#/donor/centers), potrivită machetei
// „Centre și hartă”: un substitut de hartă cu puncte pe stânga și
// cardurile centrelor cu nota galbenă pe dreapta. Centrele sunt date
// demonstrative fixe; căutarea filtrează lista în browser, iar
// „Folosește locația mea” completează orașul demonstrativ fără să
// solicite geolocația reală.
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

// Textul căutării; filtrează lista după nume sau oraș, fără reîncărcare.
const search = ref("");
// Ce card de centru are detaliile extinse; unul singur odată.
const expandedCenter = ref(null);

// Centrele demonstrative din machetă.
const centers = [
  {
    id: "regional",
    nameKey: "dashboard.centerRegional",
    distance: "3,2",
    hours: "08:00–14:00",
    detailsKey: "dashboard.centerRegionalDetails",
  },
  {
    id: "municipal",
    nameKey: "dashboard.centerMunicipal",
    distance: "6,8",
    hours: "07:30–13:00",
    detailsKey: "dashboard.centerMunicipalDetails",
  },
];

// Lista filtrată live după textul căutat (nume sau oraș demonstrativ).
const visibleCenters = computed(() => {
  const query = search.value.trim().toLowerCase();
  if (!query) return centers;
  return centers.filter((center) =>
    `${t(center.nameKey)} cluj-napoca`.toLowerCase().includes(query),
  );
});

// Extinde sau restrânge detaliile unui centru.
function toggleCenter(id) {
  expandedCenter.value = expandedCenter.value === id ? null : id;
}

// Stub demonstrativ: completează orașul din machetă, fără geolocație.
function useMyLocation() {
  search.value = "Cluj-Napoca";
}

watchEffect(() => {
  document.title = `${t("dashboard.donorCentersTitle")} | RedPulse`;
});
</script>

<template>
  <AppDashboardShell role="donator" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.donorCentersTitle") }}</h1>
      <p>{{ t("dashboard.donorCentersSubtitle") }}</p>
    </header>

    <form class="donor-filter-row" @submit.prevent>
      <label class="mockup-field">
        {{ t("dashboard.cityPostal") }}
        <input v-model="search" type="search" />
      </label>
      <button type="button" class="mockup-button" @click="useMyLocation">
        {{ t("dashboard.useMyLocation") }}
      </button>
      <span class="new-request-count">
        {{ t("dashboard.locationNote") }}
      </span>
    </form>

    <div class="centers-layout">
      <div
        class="centers-map"
        role="img"
        :aria-label="t('dashboard.centersMapLabel')"
      >
        <span class="centers-map-label">
          {{ t("dashboard.centersMapLabel") }}
        </span>
        <span class="centers-map-pin pin-1"></span>
        <span class="centers-map-pin pin-2"></span>
        <span class="centers-map-pin pin-3"></span>
        <span class="centers-map-pin pin-4"></span>
      </div>

      <div class="centers-side">
        <div class="centers-list">
          <article
            v-for="center of visibleCenters"
            :key="center.id"
            class="center-card"
          >
            <header class="center-card-heading">
              <h2>{{ t(center.nameKey) }}</h2>
              <p>
                {{
                  t("dashboard.centerDistanceSchedule", {
                    distance: center.distance,
                    hours: center.hours,
                  })
                }}
              </p>
            </header>
            <button
              type="button"
              class="mockup-button"
              :aria-expanded="String(expandedCenter === center.id)"
              @click="toggleCenter(center.id)"
            >
              {{ t("dashboard.seeDetails") }}
            </button>
            <p
              v-if="expandedCenter === center.id"
              class="center-card-details"
            >
              {{ t(center.detailsKey) }}
            </p>
          </article>

          <p v-if="visibleCenters.length === 0" class="mockup-empty-state">
            {{ t("dashboard.noCenters") }}
          </p>
        </div>

        <p class="centers-staff-note">
          {{ t("dashboard.centersStaffNote") }}
        </p>
      </div>
    </div>
  </AppDashboardShell>
</template>
