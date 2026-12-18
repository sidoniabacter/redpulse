<script setup>
// Detaliile unei cereri potrivite pentru donator (#/donor/requests/:id).
// „Marchează ca văzută” și „Sunt interesat(ă)” persistă în stocul partajat,
// actualizează statusul cererii și trimit notificări pacientului/adminului.
// Urmărește unitățele pledate vs. necesare, permite retragerea pledării și
// arată avertismentul de eligibilitate plus lista INTS pre-donație.
import { computed, ref, watchEffect } from "vue";
import { RouterLink, useRoute } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  canDonateTo,
  getCompatibleDonors,
} from "../lib/blood-compatibility.js";
import { getProfileForRole } from "../lib/demo-account.js";
import {
  acceptRequest,
  completePledge,
  getPledges,
  markRequestSeen,
  pledgedUnits,
  remainingUnits,
  requests,
  updatePledge,
  withdrawPledge,
} from "../lib/request-store.js";
import {
  donorEligibility,
  useEligibilitySummary,
} from "../lib/donor-eligibility.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const route = useRoute();
const donorProfile = getProfileForRole("donator");
const eligibilitySummary = useEligibilitySummary();

const request = computed(() => {
  const found = requests.value.find(
    (item) => item.id === Number(route.params.id),
  );
  return found &&
    found.status !== "Draft" &&
    found.status !== "Closed" &&
    found.status !== "Fulfilled"
    ? found
    : null;
});

const seen = computed(() => Boolean(request.value?.donorSeen));
const interested = computed(() => Boolean(request.value?.donorInterested));
const isCompatible = computed(() =>
  request.value
    ? canDonateTo(donorProfile.value.bloodGroup, request.value.bloodGroup)
    : false,
);
const displayCity = computed(
  () => request.value?.city || t("dashboard.city"),
);

const publisherRole = computed(() =>
  t(`role.${request.value?.createdBy ?? "pacient"}`),
);

const neededBy = computed(() => request.value?.neededBy ?? "");

const pledgeProgress = computed(() =>
  request.value
    ? `${pledgedUnits(request.value)} / ${request.value.units} units pledged`
    : "",
);

const myPledge = computed(() => {
  if (!request.value) return null;
  const pledges = getPledges(request.value);
  return pledges.find((p) => p.donorName === donorProfile.value.name) ?? null;
});

const componentHint = computed(() => {
  if (!request.value) return "";
  const group = request.value.bloodGroup;
  const component = request.value.component || "wholeBlood";
  const donors = getCompatibleDonors(group, component);
  return donors.join(", ");
});

const showChecklist = ref(false);

function handleMarkSeen() {
  if (request.value) {
    markRequestSeen(request.value.id);
  }
}

function handleInterested() {
  if (request.value) {
    acceptRequest(request.value.id, donorProfile.value);
  }
}

function handleWithdrawPledge() {
  if (request.value && myPledge.value) {
    withdrawPledge(request.value.id, myPledge.value.id);
  }
}

function handleCompletePledge() {
  if (request.value && myPledge.value) {
    completePledge(request.value.id, myPledge.value.id);
  }
}

function handleUpdatePledge(changes) {
  if (request.value && myPledge.value) {
    updatePledge(request.value.id, myPledge.value.id, changes);
  }
}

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

          <p v-if="isCompatible" class="compat-tag">
            {{
              t("dashboard.compatibleBadge", {
                group: donorProfile.bloodGroup,
              })
            }}
          </p>

          <p v-if="componentHint" class="compat-tag" style="margin-top:8px">
            {{ t("dashboard.componentDonors", { donors: componentHint }) }}
          </p>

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
                {{ request.hospital }} · {{ displayCity }}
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

          <p class="pledge-progress" v-if="pledgeProgress">
            <strong>{{ pledgeProgress }}</strong>
          </p>

          <p class="request-details-note">
            {{ t("dashboard.matchConfirmNote") }}
          </p>

          <div class="request-details-actions">
            <button
              type="button"
              class="mockup-button"
              :disabled="seen"
              @click="handleMarkSeen"
            >
              {{ seen ? t("dashboard.seenStatusDone") : t("dashboard.markSeen") }}
            </button>
            <button
              type="button"
              class="mockup-button primary"
              :disabled="interested"
              @click="handleInterested"
            >
              {{
                interested
                  ? t("dashboard.interestedStatusDone")
                  : t("dashboard.imInterested")
              }}
            </button>
          </div>

          <div v-if="myPledge" class="pledge-management">
            <h4>{{ t("dashboard.myPledge") }}</h4>
            <div class="pledge-field">
              <label>{{ t("dashboard.donationCenter") }}</label>
              <input
                v-model="myPledge.center"
                @input="handleUpdatePledge({ center: $event.target.value })"
                :placeholder="t('dashboard.centerPlaceholder')"
              />
            </div>
            <div class="pledge-field">
              <label>{{ t("dashboard.plannedDate") }}</label>
              <input
                type="date"
                v-model="myPledge.plannedDate"
                @input="handleUpdatePledge({ plannedDate: $event.target.value })"
              />
            </div>
            <div class="pledge-actions">
              <button
                type="button"
                class="mockup-button"
                @click="handleWithdrawPledge"
              >
                {{ t("dashboard.withdrawPledge") }}
              </button>
              <button
                type="button"
                class="mockup-button primary"
                @click="handleCompletePledge"
                :disabled="myPledge.status === 'completed'"
              >
                {{ t("dashboard.markCompleted") }}
              </button>
            </div>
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

            <div v-if="eligibilitySummary.status !== 'eligible'" class="eligibility-warning">
              <strong>{{ t("dashboard.eligibilityWarning") }}</strong>
              <p>{{ t("dashboard.eligibilityWarningDetail") }}</p>
            </div>

            <section class="ints-checklist">
              <h2>
                <button
                  type="button"
                  class="checklist-toggle"
                  @click="showChecklist = !showChecklist"
                >
                  {{ showChecklist ? t("dashboard.hideChecklist") : t("dashboard.showChecklist") }}
                </button>
              </h2>
              <div v-if="showChecklist" class="checklist-items">
                <p class="checklist-note">{{ t("dashboard.intsPreDonationNote") }}</p>
                <ul>
                  <li>{{ t("dashboard.intsIdCard") }}</li>
                  <li>{{ t("dashboard.intsHydrate") }}</li>
                  <li>{{ t("dashboard.intsBreakfast") }}</li>
                  <li>{{ t("dashboard.intsNoAlcohol") }}</li>
                  <li>{{ t("dashboard.intsBenefits") }}</li>
                </ul>
              </div>
            </section>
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
