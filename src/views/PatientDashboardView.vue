<script setup>
import { computed, reactive, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import StatusBadge from "../components/StatusBadge.vue";
import {
  addRequest,
  closeRequest,
  isUrgentUnits,
  requests,
  updateRequest,
} from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  role: { type: String, default: "pacient" },
});

const { t } = useLanguage();
const editing = ref(false);
const creating = ref(false);
const responseExpanded = ref(false);
const activeRequest = computed(() => {
  const own = requests.value.filter(
    (request) => request.createdBy === props.role,
  );
  return (
    own[0] ?? requests.value.find((request) => request.id === 1) ?? null
  );
});
const editForm = reactive({
  patient: "",
  bloodGroup: "",
  hospital: "",
  units: 1,
});
const createForm = reactive({
  patient: "",
  bloodGroup: "A+",
  hospital: "",
  units: 1,
});
const volume = computed(() => Number(editForm.units || 0) * 450);
const createVolume = computed(() => Number(createForm.units || 0) * 450);

watchEffect(() => {
  document.title = `${t("dashboard.patientTitle")} | RedPulse`;
});

function openEditor() {
  if (!activeRequest.value || activeRequest.value.status === "Closed") return;
  Object.assign(editForm, {
    patient: activeRequest.value.patient,
    bloodGroup: activeRequest.value.bloodGroup,
    hospital: activeRequest.value.hospital,
    units: activeRequest.value.units,
  });
  editing.value = true;
}

function saveRequest() {
  if (!activeRequest.value) return;
  updateRequest(activeRequest.value.id, {
    patient: editForm.patient.trim(),
    bloodGroup: editForm.bloodGroup,
    hospital: editForm.hospital.trim(),
    units: Number(editForm.units),
    urgent: isUrgentUnits(editForm.units),
  });
  editing.value = false;
}

function closeCurrentRequest() {
  if (activeRequest.value) {
    closeRequest(activeRequest.value.id);
  }
}

function openCreator() {
  creating.value = true;
}

function sendNewRequest() {
  addRequest({
    patient: createForm.patient.trim(),
    bloodGroup: createForm.bloodGroup,
    hospital: createForm.hospital.trim(),
    units: Number(createForm.units),
    status: "Open",
    distanceKm: 5,
    urgent: isUrgentUnits(createForm.units),
    updated: "just now",
    createdBy: props.role,
  });
  creating.value = false;
  Object.assign(createForm, {
    patient: "",
    bloodGroup: "A+",
    hospital: "",
    units: 1,
  });
}
</script>

<template>
  <AppDashboardShell :role="props.role">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.patientTitle") }}</h1>
      <p>{{ t("dashboard.patientSubtitle") }}</p>
    </header>

    <div class="patient-dashboard-grid">
      <section
        v-if="activeRequest"
        id="my-request"
        class="patient-request-card"
      >
        <div class="patient-request-heading">
          <div>
            <h2>
              {{
                t("dashboard.requestActive", {
                  group: activeRequest.bloodGroup,
                })
              }}
            </h2>
            <p>{{ activeRequest.hospital }} · {{ t("dashboard.createdToday") }}</p>
          </div>
          <span class="request-status-badge">
            {{
              activeRequest.status === "Open"
                ? t("dashboard.waiting")
                : t(`status.${activeRequest.status}`)
            }}
          </span>
        </div>

        <p class="request-units">
          {{ t("dashboard.unitsNeeded", { count: activeRequest.units }) }}
          <template v-if="activeRequest.urgent">
            · {{ t("dashboard.urgent") }}
          </template>
        </p>

        <p class="request-progress-label">
          {{ t("dashboard.progress") }}
        </p>
        <div class="request-progress">
          <span>{{ t("dashboard.published") }}</span>
          <span>{{ t("dashboard.seenBy", { count: 2 }) }}</span>
          <span>{{ t("dashboard.responses") }}</span>
        </div>

        <div class="patient-actions">
          <button
            type="button"
            class="mockup-button"
            :disabled="activeRequest.status === 'Closed'"
            @click="openEditor"
          >
            {{ t("dashboard.editRequest") }}
          </button>
          <button
            type="button"
            class="mockup-button"
            :disabled="activeRequest.status === 'Closed'"
            @click="closeCurrentRequest"
          >
            {{ t("dashboard.closeRequest") }}
          </button>
          <button
            type="button"
            class="mockup-button primary"
            @click="openCreator"
          >
            {{ t("dashboard.createRequest") }}
          </button>
        </div>
        <p v-if="activeRequest.status === 'Closed'" class="request-closed-note">
          {{ t("dashboard.requestClosed") }}
        </p>
      </section>
      <div v-else id="my-request" class="mockup-empty-state">
        <p>{{ t("dashboard.noPatientRequest") }}</p>
        <button
          type="button"
          class="mockup-button primary"
          @click="openCreator"
        >
          {{ t("dashboard.createRequest") }}
        </button>
      </div>

      <aside id="activity" class="recent-activity-card">
        <h2>{{ t("dashboard.recentActivity") }}</h2>
        <p>{{ t("dashboard.activityAbout") }}</p>
        <div class="activity-highlight">
          <span>{{ t("dashboard.donorSawRequest") }}</span>
          <small>{{ t("dashboard.todayTime") }}</small>
        </div>
      </aside>

      <section class="donor-response-card">
        <h2>{{ t("dashboard.responsesDonors") }}</h2>
        <p>{{ t("dashboard.privacyNote") }}</p>
        <div class="donor-response-content">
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
      v-if="editing"
      class="request-edit-overlay"
      @click.self="editing = false"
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
            @click="editing = false"
          >
            {{ t("dashboard.cancel") }}
          </button>
          <button type="submit" class="mockup-button primary">
            {{ t("dashboard.saveChanges") }}
          </button>
        </div>
      </form>
    </div>

    <div
      v-if="creating"
      class="request-edit-overlay"
      @click.self="creating = false"
    >
      <form
        class="request-edit-dialog"
        role="dialog"
        aria-modal="true"
        :aria-label="t('dashboard.createTitle')"
        @submit.prevent="sendNewRequest"
      >
        <h2>{{ t("dashboard.createTitle") }}</h2>
        <div class="request-edit-fields">
          <label class="mockup-field">
            {{ t("dashboard.patientName") }}
            <input v-model.trim="createForm.patient" required />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.group") }}
            <select v-model="createForm.bloodGroup">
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
            <input v-model.trim="createForm.hospital" required />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.units") }}
            <input
              v-model.number="createForm.units"
              type="number"
              min="1"
              max="10"
              required
            />
          </label>
          <p class="request-summary">
            {{ createForm.units }} × 450 ml = {{ createVolume }} ml
          </p>
        </div>
        <div class="request-edit-actions">
          <button
            type="button"
            class="mockup-button"
            @click="creating = false"
          >
            {{ t("dashboard.cancel") }}
          </button>
          <button type="submit" class="mockup-button primary">
            {{ t("dashboard.sendRequest") }}
          </button>
        </div>
      </form>
    </div>
  </AppDashboardShell>
</template>
