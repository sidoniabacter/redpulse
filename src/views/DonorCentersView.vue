<script setup>
// Pagina centrelor de donare (#/donor/centers): listează centrele cu adresă,
// telefon, tipuri de donare și link oficial INTS; folosește geolocația
// browserului doar la cerere și calculează distanța reală Haversine quando
// permisiunea este acordată.
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  DONATION_CENTERS,
  distanceKmBetween,
  getCentersForCity,
} from "../lib/centers-data.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

const search = ref("");
const expandedCenter = ref(null);
const locationNote = ref("");
const userLocation = ref(null); // { lat, lon }
const distances = ref({}); // centerId -> km

const centers = DONATION_CENTERS;
// Lista implicită rămâne doar Cluj (comportament fixat de teste); noile
// orașe ies la suprafață prin căutare sau prin locația acordată.
const demoCity = "Cluj-Napoca";

const visibleCenters = computed(() => {
  const query = search.value.trim().toLowerCase();
  if (!query) {
    if (userLocation.value) {
      // Cu locație acordată: toate centrele, cea mai aproapică primul.
      return centers
        .slice()
        .sort(
          (a, b) =>
            (distances.value[a.id] ?? Number.POSITIVE_INFINITY) -
            (distances.value[b.id] ?? Number.POSITIVE_INFINITY),
        );
    }
    return getCentersForCity(demoCity);
  }
  return centers.filter((center) =>
    `${t(center.nameKey)} ${center.city} ${center.postalCode} ${center.address}`
      .toLowerCase()
      .includes(query),
  );
});

function centerDistanceKm(center) {
  if (!userLocation.value || !center.lat || !center.lon) return null;
  return distanceKmBetween(
    userLocation.value.lat,
    userLocation.value.lon,
    center.lat,
    center.lon,
  );
}

function toggleCenter(id) {
  expandedCenter.value = expandedCenter.value === id ? null : id;
}

function computeDistances(lat, lon) {
  userLocation.value = { lat, lon };
  const next = {};
  for (const center of centers) {
    next[center.id] = distanceKmBetween(lat, lon, center.lat, center.lon);
  }
  distances.value = next;
}

async function useMyLocation() {
  if (!navigator.geolocation) {
    search.value = demoCity;
    locationNote.value = t("dashboard.geoFallbackNote");
    return;
  }

  try {
    if (navigator.permissions?.query) {
      const perm = await navigator.permissions.query({ name: "geolocation" });
      if (perm.state !== "granted") {
        search.value = demoCity;
        locationNote.value = t("dashboard.geoFallbackNote");
        return;
      }
    } else {
      search.value = demoCity;
      locationNote.value = t("dashboard.geoFallbackNote");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        computeDistances(lat, lon);
        locationNote.value = t("dashboard.geoSuccessNote", {
          lat: lat.toFixed(2),
          lon: lon.toFixed(2),
        });
      },
      () => {
        search.value = demoCity;
        locationNote.value = t("dashboard.geoFallbackNote");
      },
      { timeout: 3000 },
    );
  } catch {
    search.value = demoCity;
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
                    distance:
                      userLocation && center.lat && center.lon
                        ? centerDistanceKm(center).toFixed(1)
                        : center.distance,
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
              <p class="center-map-links">
                <a
                  :href="center.mapUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ t("dashboard.openInGoogleMaps") }}
                </a>
                <span class="map-link-separator">·</span>
                <a
                  :href="center.openStreetMapUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ t("dashboard.openInOpenStreetMap") }}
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
