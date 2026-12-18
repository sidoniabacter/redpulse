<script setup>
// Detaliile unei cereri potrivite pentru donator
// (#/donor/requests/:id), potrivite machetei „Detalii și vizualizare”.
// Informarea pacientului este limitată din principiu: doar inițialele.
// „Marchează ca văzută” și „Sunt interesat(ă)” sunt stări demonstrative
// ținute doar în pagină — nu se salvează și nu se trimite nimic.
import { computed, ref, watchEffect } from "vue";
import { useRoute } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const route = useRoute();

// Cererea din stoc, căutată după id-ul din rută; cererile Draft și Închise
// nu sunt accesibile donatorului.
const request = computed(() => {
  const found = requests.value.find(
    (item) => item.id === Number(route.params.id),
  );
  return found && found.status !== "Draft" && found.status !== "Closed"
    ? found
    : null;
});

// Stările demonstrative ale paginii; un singur panou de stare după acțiune.
const seen = ref(false);
const interested = ref(false);

// Rolul care a publicat cererea; cererile din setul demonstrativ fără
// creator cunoscut se afișează ca publicate de pacient.
const publisherRole = computed(() =>
  t(`role.${request.value?.createdBy ?? "pacient"}`),
);

// Data necesară afișată ca text simplu (demo).
const neededBy = computed(() => request.value?.neededBy ?? "");

watchEffect(() => {
  document.title = `${t("dashboard.requestDetails")} | RedPulse`;
});
</script>

<template>
  <AppDashboardShell role="donator" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.requestDetails") }}</h1>
      <p>{{ t("dashboard.requestDetailsSubtitle") }}</p>
    </header>

    <template v-if="request">
      <div class="request-details-grid">
        <section class="request-details-card">
          <header class="request-details-heading">
            <div>
              <h2>
                {{
                  t("dashboard.donationRequest", {
                    group: request.bloodGroup,
                  })
                }}
              </h2>
              <p>
                {{
                  t("dashboard.publishedBy", {
                    role: publisherRole,
                    updated: request.updated ?? "just now",
                  })
                }}
              </p>
            </div>
            <span v-if="request.urgent" class="urgency-badge">
              {{ t("dashboard.urgent") }}
            </span>
            <span v-else class="distance-badge">
              {{ t("dashboard.distanceKm", { distance: request.distanceKm }) }}
            </span>
          </header>

          <dl class="request-details-fields">
            <div class="request-details-field">
              <dt>{{ t("dashboard.patient") }}</dt>
              <dd class="request-details-strong">
                {{
                  t("dashboard.patientLimited", { patient: request.patient })
                }}
              </dd>
            </div>
            <div class="request-details-field">
              <dt>{{ t("dashboard.locationLabel") }}</dt>
              <dd class="request-details-strong">
                {{ request.hospital }} · {{ t("dashboard.city") }}
              </dd>
            </div>
            <div class="request-details-field">
              <dt>{{ t("dashboard.neededLabel") }}</dt>
              <dd class="request-details-strong">
                <template v-if="neededBy">
                  {{ t("dashboard.unitsUntil", { count: request.units, date: neededBy }) }}
                </template>
                <template v-else>
                  {{ t("dashboard.unitsNeeded", { count: request.units }) }}
                </template>
              </dd>
            </div>
          </dl>

          <p class="request-details-note">
            {{ t("dashboard.matchConfirmNote") }}
          </p>

          <div class="request-details-actions">
            <button
              type="button"
              class="mockup-button"
              @click="seen = true"
            >
              {{ t("dashboard.markSeen") }}
            </button>
            <button
              type="button"
              class="mockup-button primary"
              @click="interested = true"
            >
              {{ t("dashboard.imInterested") }}
            </button>
          </div>
        </section>

        <aside class="request-details-side">
          <section class="request-details-side-card">
            <h2>{{ t("dashboard.whatsNext") }}</h2>
            <p>{{ t("dashboard.nextStep1") }}</p>
            <p>{{ t("dashboard.nextStep2") }}</p>
            <p>{{ t("dashboard.nextStep3") }}</p>
            <div v-if="seen || interested" class="request-details-state">
              <p class="request-details-state-label">
                {{ t("dashboard.seenStateLabel") }}
              </p>
              <p>
                {{
                  interested
                    ? t("dashboard.interestedStateNote")
                    : t("dashboard.seenStateNote")
                }}
              </p>
            </div>
          </section>
        </aside>
      </div>
    </template>

    <div v-else class="mockup-empty-state">
      <p>{{ t("dashboard.requestNotFound") }}</p>
      <RouterLink class="mockup-button" to="/donor/requests">
        {{ t("dashboard.backToRequests") }}
      </RouterLink>
    </div>
  </AppDashboardShell>
</template>
