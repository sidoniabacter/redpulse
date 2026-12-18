<script setup>
// Rezumatul Acasă partajat pentru rolurile pacient (#/patient) și
// aparținător (#/relative): afișează starea live, numărul real de
// vizualizări și legături directe către cereri și notificări.
import { computed, watchEffect } from "vue";
import { RouterLink } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { requests, reopenRequest } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  role: { type: String, required: true },
});

const { t } = useLanguage();

const requestRoute = computed(() =>
  props.role === "apartinator" ? "/relative/requests" : "/patient/requests",
);
const notificationsRoute = computed(() =>
  props.role === "apartinator"
    ? "/relative/notifications"
    : "/patient/notifications",
);
const homeTitle = computed(() =>
  t(
    props.role === "apartinator"
      ? "dashboard.relativeHomeTitle"
      : "dashboard.patientHomeTitle",
  ),
);
const homeIntro = computed(() =>
  t(
    props.role === "apartinator"
      ? "dashboard.relativeHomeIntro"
      : "dashboard.patientHomeIntro",
  ),
);

const activeRequest = computed(() => {
  const own = requests.value.filter(
    (request) => request.createdBy === props.role,
  );
  return own[0] ?? requests.value.find((request) => request.id === 1) ?? null;
});

const activeSeenCount = computed(() => activeRequest.value?.seenCount ?? 2);

function publishAgain() {
  if (activeRequest.value) {
    reopenRequest(activeRequest.value.id);
  }
}

watchEffect(() => {
  document.title = `${homeTitle.value} | RedPulse`;
});
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <div class="dashboard-home-page">
      <header class="dashboard-home-hero">
        <div class="dashboard-home-copy">
          <p class="dashboard-home-eyebrow">
            {{ t("dashboard.homeRequestLabel") }}
          </p>
          <h1>{{ homeTitle }}</h1>
          <p class="dashboard-home-intro">{{ homeIntro }}</p>
          <RouterLink class="mockup-button primary" :to="requestRoute">
            <i class="bi bi-file-earmark-medical" aria-hidden="true"></i>
            {{ t("dashboard.viewMyRequest") }}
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
          class="dashboard-home-card patient-home-request"
          aria-labelledby="patient-home-request-title"
        >
          <span class="dashboard-home-card-icon" aria-hidden="true">
            <i class="bi bi-file-earmark-medical"></i>
          </span>
          <p id="patient-home-request-title" class="dashboard-home-card-label">
            {{ t("dashboard.homeRequestLabel") }}
          </p>
          <template v-if="activeRequest">
            <h2>
              {{
                t("dashboard.requestActive", {
                  group: activeRequest.bloodGroup,
                })
              }}
            </h2>
            <p class="patient-home-request-location">
              {{ activeRequest.hospital }} ·
              {{ activeRequest.city || t("dashboard.createdToday") }}
            </p>
            <p class="patient-home-request-summary">
              {{ t("dashboard.unitsNeeded", { count: activeRequest.units }) }}
              <template v-if="activeRequest.urgent">
                · {{ t("dashboard.urgent") }}
              </template>
            </p>
            <span class="request-status-badge">
              {{
                activeRequest.status === "Open"
                  ? t("dashboard.waiting")
                  : t(`status.${activeRequest.status}`)
              }}
            </span>
            <template v-if="activeRequest.status === 'Closed'">
              <p class="request-progress-label">
                {{ t("dashboard.progress") }}
              </p>
              <div class="request-progress">
                <span>{{ t("dashboard.published") }}</span>
                <span>{{ t("dashboard.seenBy", { count: activeSeenCount }) }}</span>
                <span>{{ t("status.Closed") }}</span>
              </div>
              <p class="request-closed-note">
                {{ t("dashboard.requestClosedByMe") }}
              </p>
              <button
                type="button"
                class="mockup-button"
                @click="publishAgain"
              >
                {{ t("dashboard.publishAgain") }}
              </button>
            </template>
          </template>
          <p v-else class="dashboard-home-card-copy">
            {{ t("dashboard.noPatientRequest") }}
          </p>
          <RouterLink class="mockup-button" :to="requestRoute">
            {{ t("dashboard.viewMyRequest") }}
          </RouterLink>
        </section>

        <section
          id="activity"
          class="dashboard-home-card patient-home-activity"
          aria-labelledby="patient-home-activity-title"
        >
          <span class="dashboard-home-card-icon" aria-hidden="true">
            <i class="bi bi-bell"></i>
          </span>
          <p class="dashboard-home-card-label">
            {{ t("dashboard.recentActivity") }}
          </p>
          <h2 id="patient-home-activity-title">
            {{ t("dashboard.activityStatus") }}
          </h2>
          <span
            v-if="activeRequest"
            class="request-status-badge patient-home-activity-status"
          >
            {{
              activeRequest.status === "Open"
                ? t("dashboard.waiting")
                : t(`status.${activeRequest.status}`)
            }}
          </span>
          <p class="patient-home-activity-time">
            {{ t("dashboard.activityAbout") }}
          </p>
          <RouterLink class="mockup-button" :to="notificationsRoute">
            {{ t("dashboard.notifications") }}
          </RouterLink>
        </section>
      </div>

      <aside id="center-info" class="dashboard-home-note">
        <i class="bi bi-hospital" aria-hidden="true"></i>
        <div>
          <h2>{{ t("dashboard.donorHomeNextStep") }}</h2>
          <p>{{ t("dashboard.medicalNote") }}</p>
        </div>
      </aside>
    </div>
  </AppDashboardShell>
</template>
