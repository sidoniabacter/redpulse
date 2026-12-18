<script setup>
// Pagina de cereri a pacientului/aparținătorului (#/patient/requests,
// #/relative/requests): listează cererile active/ciornă, permite publicarea
// ciornelor, editarea (inclusiv oraș și dată), marcarea ca îndeplinită sau
// închiderea și afișează răspunsurile reale ale donatorilor din stoc.
import { computed, reactive, ref, watchEffect } from "vue";
import { useRouter } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import PatientRequestCard from "../components/PatientRequestCard.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  closeRequest,
  completePledge,
  fulfillRequest,
  isUrgentUnits,
  publishDraft,
  reopenRequest,
  requestRecency,
  requests,
  updateRequest,
} from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  role: { type: String, default: "pacient" },
});

const { t } = useLanguage();
const router = useRouter();
const editingId = ref(null);
const responseExpanded = ref(false);
const activeTab = ref("active");

// Cererile demo (seed) nu au `createdBy` și rămân vizibile tuturor rolurilor;
// cererile create în aplicație sunt vizibile doar rolului creator.
function matchesRole(request) {
  return !request.createdBy || request.createdBy === props.role;
}

function sortByRecency(list) {
  return list
    .slice()
    .sort((a, b) => {
      const diff = requestRecency(b) - requestRecency(a);
      return diff !== 0 ? diff : b.id - a.id;
    });
}

const visibleRequests = computed(() =>
  sortByRecency(
    requests.value.filter(
      (request) =>
        matchesRole(request) &&
        request.status !== "Closed" &&
        request.status !== "Fulfilled",
    ),
  ),
);

const historyRequests = computed(() =>
  sortByRecency(
    requests.value.filter(
      (request) =>
        matchesRole(request) &&
        (request.status === "Closed" || request.status === "Fulfilled"),
    ),
  ),
);

const displayedRequests = computed(() =>
  activeTab.value === "history" ? historyRequests.value : visibleRequests.value,
);

// Răspunsurile reale înregistrate de donatori în acest browser.
const liveResponses = computed(() =>
  requests.value.flatMap((request) =>
    (request.responses || []).map((resp) => ({
      ...resp,
      requestId: request.id,
      requestGroup: request.bloodGroup,
      hospital: request.hospital,
    })),
  ),
);

const newestSeenRequest = computed(() =>
  visibleRequests.value.find((request) => (request.seenCount ?? 0) > 0) ?? null,
);

const editingRequest = computed(() =>
  requests.value.find((request) => request.id === editingId.value) ?? null,
);

const editForm = reactive({
  patient: "",
  bloodGroup: "",
  hospital: "",
  city: "",
  neededBy: "",
  units: 1,
});

const volume = computed(() => Number(editForm.units || 0) * 450);

watchEffect(() => {
  document.title = `${t("dashboard.patientTitle")} | RedPulse`;
});

function openEditor(request) {
  if (request.status === "Closed" || request.status === "Fulfilled") return;
  editingId.value = request.id;
  Object.assign(editForm, {
    patient: request.patient,
    bloodGroup: request.bloodGroup,
    hospital: request.hospital,
    city: request.city || "Cluj-Napoca",
    neededBy: request.neededBy || "",
    units: request.units,
  });
}

function saveRequest() {
  if (!editingRequest.value) return;
  updateRequest(editingRequest.value.id, {
    patient: editForm.patient.trim(),
    bloodGroup: editForm.bloodGroup,
    hospital: editForm.hospital.trim(),
    city: editForm.city.trim() || "Cluj-Napoca",
    neededBy: editForm.neededBy,
    units: Number(editForm.units),
    urgent:
      isUrgentUnits(editForm.units) ||
      editingRequest.value.urgencyLevel === "high",
  });
  editingId.value = null;
}

function publishCurrentDraft(request) {
  publishDraft(request.id);
}

function fulfillCurrentRequest(request, pledge) {
  if (pledge) {
    completePledge(request.id, pledge.id);
    return;
  }
  fulfillRequest(request.id);
}

function closeCurrentRequest(request) {
  closeRequest(request.id);
}

function reopenCurrentRequest(request) {
  reopenRequest(request.id);
}

function openCreator() {
  router.push(
    props.role === "apartinator"
      ? "/relative/requests/new"
      : "/patient/requests/new",
  );
}
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.patientTitle") }}</h1>
      <p>{{ t("dashboard.patientSubtitle") }}</p>
      <button
        type="button"
        class="mockup-button primary"
        @click="openCreator"
      >
        {{ t("dashboard.createRequest") }}
      </button>
    </header>

    <div class="patient-dashboard-grid">
      <div id="my-request" class="patient-request-list">
        <div class="request-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            class="request-tab"
            :class="{ active: activeTab === 'active' }"
            :aria-selected="String(activeTab === 'active')"
            @click="activeTab = 'active'"
          >
            {{ t("dashboard.activeTab") }} ({{ visibleRequests.length }})
          </button>
          <button
            type="button"
            role="tab"
            class="request-tab"
            :class="{ active: activeTab === 'history' }"
            :aria-selected="String(activeTab === 'history')"
            @click="activeTab = 'history'"
          >
            {{ t("dashboard.historyTab") }} ({{ historyRequests.length }})
          </button>
        </div>
        <PatientRequestCard
          v-for="request in displayedRequests"
          :key="request.id"
          :request="request"
          @edit="openEditor"
          @publish="publishCurrentDraft"
          @fulfill="fulfillCurrentRequest"
          @close="closeCurrentRequest"
          @reopen="reopenCurrentRequest"
        />
        <div v-if="displayedRequests.length === 0" class="mockup-empty-state">
          <p>
            {{
              activeTab === "history"
                ? t("dashboard.noHistoryRequest")
                : t("dashboard.noPatientRequest")
            }}
          </p>
        </div>
      </div>

      <aside id="activity" class="recent-activity-card">
        <h2>{{ t("dashboard.recentActivity") }}</h2>
        <p>{{ t("dashboard.activityAbout") }}</p>
        <div class="activity-highlight">
          <span v-if="newestSeenRequest">
            {{ t("dashboard.donorSawRequest") }} ({{
              newestSeenRequest.bloodGroup
            }})
          </span>
          <span v-else>{{ t("dashboard.donorSawRequest") }}</span>
          <small>{{ t("dashboard.todayTime") }}</small>
        </div>
      </aside>

      <section class="donor-response-card">
        <h2>{{ t("dashboard.responsesDonors") }}</h2>
        <p>{{ t("dashboard.privacyNote") }}</p>

        <div v-if="liveResponses.length" class="live-responses-list">
          <div
            v-for="resp of liveResponses"
            :key="resp.id"
            class="donor-response-content"
          >
            <div>
              <strong>{{ t("dashboard.interestedDonor") }}</strong>
              <span>
                {{
                  t("dashboard.liveResponseSummary", {
                    group: resp.bloodGroup,
                    city: resp.city,
                  })
                }}
              </span>
            </div>
            <p class="response-details">
              {{ t("dashboard.responseDetails") }}
            </p>
          </div>
        </div>

        <div v-else class="donor-response-content">
          <div>
            <strong>{{ t("dashboard.interestedDonor") }}</strong>
            <span>
              {{ t("dashboard.donorGroup") }} ·
              {{ t("dashboard.confirmAtCenter") }}
            </span>
          </div>
          <button
            type="button"
            class="mockup-button"
            :aria-expanded="String(responseExpanded)"
            @click="responseExpanded = !responseExpanded"
          >
            {{ t("dashboard.viewResponse") }}
          </button>
          <p v-if="responseExpanded" class="response-details">
            {{ t("dashboard.responseDetails") }}
          </p>
        </div>

        <p id="center-info" class="medical-note">
          {{ t("dashboard.medicalNote") }}
        </p>
      </section>
    </div>

    <div
      v-if="editingRequest"
      class="request-edit-overlay"
      @click.self="editingId = null"
    >
      <form
        class="request-edit-dialog"
        role="dialog"
        aria-modal="true"
        :aria-label="t('dashboard.editTitle')"
        @submit.prevent="saveRequest"
      >
        <h2>{{ t("dashboard.editTitle") }}</h2>
        <div class="request-edit-fields">
          <label class="mockup-field">
            {{ t("dashboard.patientName") }}
            <input v-model.trim="editForm.patient" required />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.group") }}
            <select v-model="editForm.bloodGroup">
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>0+</option>
              <option>0-</option>
            </select>
          </label>
          <label class="mockup-field">
            {{ t("dashboard.hospital") }}
            <input v-model.trim="editForm.hospital" required />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.cityLabel") }}
            <input v-model.trim="editForm.city" required />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.neededBy") }}
            <input v-model="editForm.neededBy" type="date" />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.units") }}
            <input
              v-model.number="editForm.units"
              type="number"
              min="1"
              max="10"
              required
            />
          </label>
          <p class="request-summary">
            {{ editForm.units }} × 450 ml = {{ volume }} ml
          </p>
        </div>
        <div class="request-edit-actions">
          <button
            type="button"
            class="mockup-button"
            @click="editingId = null"
          >
            {{ t("dashboard.cancel") }}
          </button>
          <button type="submit" class="mockup-button primary">
            {{ t("dashboard.saveChanges") }}
          </button>
        </div>
      </form>
    </div>
  </AppDashboardShell>
</template>
