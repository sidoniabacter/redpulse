<script setup>
// Pagina centrelor de donare (#/donor/centers): listează centrele cu adresă,
// telefon, tipuri de donare și link oficial INTS; folosește geolocația
// browserului doar la cerere și revine la orașul demonstrativ dacă nu este permisă.
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { DONATION_CENTERS } from "../lib/centers-data.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

const search = ref("");
const expandedCenter = ref(null);
const locationNote = ref("");

const centers = DONATION_CENTERS;

const visibleCenters = computed(() => {
  const query = search.value.trim().toLowerCase();
  if (!query) return centers;
  return centers.filter((center) =>
    `${t(center.nameKey)} ${center.city} ${center.postalCode} ${center.address}`
      .toLowerCase()
      .includes(query),
  );
});

function toggleCenter(id) {
  expandedCenter.value = expandedCenter.value === id ? null : id;
}

async function useMyLocation() {
  search.value = "Cluj-Napoca";

  if (!navigator.geolocation) {
    locationNote.value = t("dashboard.geoFallbackNote");
    return;
  }

  try {
    if (navigator.permissions?.query) {
      const perm = await navigator.permissions.query({ name: "geolocation" });
      if (perm.state !== "granted") {
        locationNote.value = t("dashboard.geoFallbackNote");
        return;
      }
    } else {
      locationNote.value = t("dashboard.geoFallbackNote");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        locationNote.value = t("dashboard.geoSuccessNote", {
          lat: position.coords.latitude.toFixed(2),
          lon: position.coords.longitude.toFixed(2),
        });
      },
      () => {
        locationNote.value = t("dashboard.geoFallbackNote");
      },
      { timeout: 3000 },
    );
  } catch {
    locationNote.value = t("dashboard.geoFallbackNote");
  }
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
        {{ locationNote || t("dashboard.locationNote") }}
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
            <div
              v-if="expandedCenter === center.id"
              class="center-card-details"
            >
              <p>{{ t(center.detailsKey) }}</p>
              <p>
                <strong>{{ t("dashboard.centerAddressLabel") }}:</strong>
                {{ center.address }}, {{ center.city }}
              </p>
              <p>
                <strong>{{ t("dashboard.centerPhoneLabel") }}:</strong>
                {{ center.phone }}
              </p>
              <p>
                <strong>{{ t("dashboard.centerTypesLabel") }}:</strong>
                {{ t(center.acceptedTypesKey) }}
              </p>
              <p>
                <strong>{{ t("dashboard.centerBookingLabel") }}:</strong>
                {{ t(center.bookingKey) }}
              </p>
              <p>
                <a
                  :href="center.officialUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ t("dashboard.centerOfficialLink") }}
                </a>
              </p>
            </div>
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
