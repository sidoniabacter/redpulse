<script setup>
// Pagina dedicată de creare a cererii (#/patient/requests/new,
// #/relative/requests/new), potrivită machetei „Creează o cerere”.
// Formularul bilingv scrie prin stocul partajat de cereri: „Publică
// cererea” creează o cerere Deschisă, „Salvează ca ciornă” salvează o
// ciornă (status Draft, ascunsă donatorilor). ambele readuc utilizatorul
// la lista de cereri a rolului.
import { computed, reactive, watchEffect } from "vue";
import { useRouter } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { demoProfile } from "../lib/demo-account.js";
import { addRequest, isUrgentUnits } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // "pacient" (implicit) sau "apartinator" — aparținătorii refolosesc
  // această vizualizare.
  role: { type: String, default: "pacient" },
});

const { t } = useLanguage();
const router = useRouter();

const baseRoute = computed(() =>
  props.role === "apartinator" ? "/relative" : "/patient",
);
const listRoute = computed(() => `${baseRoute.value}/requests`);

// Inițialele pacientului derivă din contul demonstrativ; macheta nu are
// un câmp separat pentru numele pacientului.
const patientInitials = computed(() =>
  demoProfile.value.name
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase())
    .join(""),
);

// Buferele formularului; valorile implicite urmează machetei.
const form = reactive({
  bloodGroup: "A+",
  units: 2,
  hospital: "",
  city: "Cluj-Napoca",
  neededBy: "",
  urgency: "normal",
  consent: false,
});

// Rezumatul aproximativ de afișat: o unitate înseamnă circa 450 ml de
// sânge integral.
const volume = computed(() => Number(form.units || 0) * 450);

watchEffect(() => {
  document.title = t("title.createRequest");
});

// Câmpurile cererii pentru stoc, comune ambelor acțiuni.
function requestFields() {
  return {
    patient: patientInitials.value || "Pacient",
    bloodGroup: form.bloodGroup,
    hospital: form.hospital.trim() || "-",
    units: Number(form.units),
    distanceKm: 5,
    city: form.city.trim(),
    neededBy: form.neededBy,
    urgencyLevel: form.urgency,
    urgent: isUrgentUnits(form.units),
    updated: "just now",
    createdBy: props.role,
  };
}

// Publică cererea: Deschisă, cu consimțământ bifat, apoi înapoi la listă.
function publishRequest() {
  addRequest({ ...requestFields(), status: "Open" });
  router.push(listRoute.value);
}

// Salvează ciorna: nu cere consimțământ; cererile Draft rămân în listele
// rolului și la admin, dar sunt ascunse donatorilor.
function saveDraft() {
  addRequest({ ...requestFields(), status: "Draft" });
  router.push(listRoute.value);
}

// Renunță fără să salveze nimic.
function cancel() {
  router.push(listRoute.value);
}
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.createTitle") }}</h1>
      <p>{{ t("dashboard.createPageSubtitle") }}</p>
    </header>

    <div class="create-request-grid">
      <form class="create-request-form" @submit.prevent="publishRequest">
        <h2>{{ t("dashboard.requestDetails") }}</h2>
        <p class="create-request-privacy">
          {{ t("dashboard.privacyPublic") }}
        </p>

        <div class="create-request-fields">
          <label class="mockup-field">
            {{ t("dashboard.bloodGroupNeeded") }}
            <select v-model="form.bloodGroup" required>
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
            {{ t("dashboard.unitsCount") }}
            <input
              v-model.number="form.units"
              type="number"
              min="1"
              max="10"
              required
            />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.hospitalCenter") }}
            <input
              v-model.trim="form.hospital"
              :placeholder="t('dashboard.hospitalPlaceholder')"
              required
            />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.cityLabel") }}
            <input v-model.trim="form.city" required />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.neededBy") }}
            <input v-model="form.neededBy" type="date" required />
          </label>
          <label class="mockup-field">
            {{ t("dashboard.urgencyLevel") }}
            <select v-model="form.urgency">
              <option value="normal">{{ t("dashboard.urgencyNormal") }}</option>
              <option value="high">{{ t("dashboard.urgencyHigh") }}</option>
            </select>
          </label>
          <label class="mockup-field">
            {{ t("dashboard.publisher") }}
            <input :value="t(`role.${role}`)" readonly />
          </label>
        </div>

        <p class="request-summary">
          {{ form.units }} × 450 ml = {{ volume }} ml
        </p>
        <p class="create-request-note">
          {{ t("dashboard.privateDetailsNote") }}
        </p>

        <label class="create-request-consent">
          <input v-model="form.consent" type="checkbox" required />
          <span>{{ t("dashboard.consentPublish") }}</span>
        </label>

        <div class="create-request-actions">
          <button type="submit" class="mockup-button primary">
            {{ t("dashboard.publishRequest") }}
          </button>
          <button type="button" class="mockup-button" @click="saveDraft">
            {{ t("dashboard.saveDraft") }}
          </button>
          <button type="button" class="mockup-button" @click="cancel">
            {{ t("dashboard.cancel") }}
          </button>
        </div>
      </form>

      <aside class="create-request-side">
        <section class="create-request-side-card">
          <h2>{{ t("dashboard.afterPublishing") }}</h2>
          <p>{{ t("dashboard.donorsLimited") }}</p>
          <p>{{ t("dashboard.notifyAfterPublish") }}</p>
          <p class="create-request-side-note">
            {{ t("dashboard.matchIndicative") }}
          </p>
        </section>
      </aside>
    </div>
  </AppDashboardShell>
</template>
