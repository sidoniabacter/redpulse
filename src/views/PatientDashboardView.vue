<script setup>
// Pagina de cereri a pacientului/aparținătorului (#/patient/requests,
// #/relative/requests): o listă cu toate cererile active, sortate după
// ultima activitate, fiecare card cu propriile butoane Editează și
// Închide, plus "Creează cerere" în antetul paginii. Cele două dialoguri
// de mai jos (editare și creare) sunt formularele bilingve ale acestei
// vizualizări; ele scriu prin stocul partajat de cereri, care se salvează
// în localStorage și hrănește paginile donatorului și ale adminului.
import { computed, reactive, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import PatientRequestCard from "../components/PatientRequestCard.vue";
import StatusBadge from "../components/StatusBadge.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  addRequest,
  closeRequest,
  isUrgentUnits,
  requestRecency,
  requests,
  updateRequest,
} from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // "pacient" (implicit) sau "apartinator" — aparținătorii refolosesc
  // această vizualizare.
  role: { type: String, default: "pacient" },
});

const { t } = useLanguage();
// Id-ul cererii aflate în dialogul de editare, null când niciun dialog nu
// este deschis.
const editingId = ref(null);
const creating = ref(false);
const responseExpanded = ref(false);

// Toate cererile active, cele mai recent activitate primele. Cererile
// închise dispar din paginile pacientului și ale donatorului, dar rămân
// vizibile adminului.
const visibleRequests = computed(() =>
  requests.value
    .filter((request) => request.status !== "Closed")
    .slice()
    .sort((a, b) => {
      const diff = requestRecency(b) - requestRecency(a);
      return diff !== 0 ? diff : b.id - a.id;
    }),
);

// Cererea la care este legat dialogul de editare, căutată după id.
const editingRequest = computed(() =>
  requests.value.find((request) => request.id === editingId.value) ?? null,
);

// Buferele de câmpuri ale dialogului: copii editate ale unei cereri,
// transmise stocului doar la salvare.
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
// Rezumate aproximative de afișat: o unitate înseamnă circa 450 ml de
// sânge integral.
const volume = computed(() => Number(editForm.units || 0) * 450);
const createVolume = computed(() => Number(createForm.units || 0) * 450);

// Actualizează titlul browserului când se schimbă limba selectată.
watchEffect(() => {
  document.title = `${t("dashboard.patientTitle")} | RedPulse`;
});

// Deschide dialogul de editare precompletat cu valorile curente ale
// cardului.
function openEditor(request) {
  if (request.status === "Closed") return;
  editingId.value = request.id;
  Object.assign(editForm, {
    patient: request.patient,
    bloodGroup: request.bloodGroup,
    hospital: request.hospital,
    units: request.units,
  });
}

// Salvează dialogul în stoc. Urgența se derivează din numărul de unități
// (2 sau mai multe), nu este aleasă de utilizator.
function saveRequest() {
  if (!editingRequest.value) return;
  updateRequest(editingRequest.value.id, {
    patient: editForm.patient.trim(),
    bloodGroup: editForm.bloodGroup,
    hospital: editForm.hospital.trim(),
    units: Number(editForm.units),
    urgent: isUrgentUnits(editForm.units),
  });
  editingId.value = null;
}

// Închide cererea căreia îi aparține un card; cardul dispare din această
// listă, în timp ce adminul o păstrează ca istoric Închis.
function closeCurrentRequest(request) {
  closeRequest(request.id);
}

// Deschide dialogul gol "Creează cerere".
function openCreator() {
  creating.value = true;
}

// Creează cererea în stoc: Deschisă, marcată ca creată de acest rol
// (ceea ce alimentează eticheta de aparținător în alte părți) și cu
// marcajul "just now". Dialogul se resetează apoi pentru următoarea
// înregistrare.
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
        <PatientRequestCard
          v-for="request in visibleRequests"
          :key="request.id"
          :request="request"
          @edit="openEditor"
          @close="closeCurrentRequest"
        />
        <div v-if="visibleRequests.length === 0" class="mockup-empty-state">
          <p>{{ t("dashboard.noPatientRequest") }}</p>
        </div>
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
