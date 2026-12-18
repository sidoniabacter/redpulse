<script setup>
// Pagina dedicată de creare a cererii (#/patient/requests/new,
// #/relative/requests/new). Folosește profilul rolului curent și respectă
// atât pragul de unități (>= 2), cât și nivelul de urgență selectat.
import { computed, reactive, watchEffect } from "vue";
import { useRouter } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { getProfileForRole } from "../lib/demo-account.js";
import { addRequest, isUrgentUnits } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  role: { type: String, default: "pacient" },
});

const { t } = useLanguage();
const router = useRouter();
const roleProfile = getProfileForRole(() => props.role);

const baseRoute = computed(() =>
  props.role === "apartinator" ? "/relative" : "/patient",
);
const listRoute = computed(() => `${baseRoute.value}/requests`);

const patientInitials = computed(() =>
  roleProfile.value.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase())
    .join(""),
);

const form = reactive({
  bloodGroup: "A+",
  units: 2,
  hospital: "",
  ward: "",
  city: roleProfile.value.city || "Cluj-Napoca",
  neededBy: "",
  urgency: "normal",
  component: "wholeBlood",
  ctsNote: "",
  consent: false,
});

const volume = computed(() => Number(form.units || 0) * 450);

watchEffect(() => {
  document.title = t("title.createRequest");
});

function requestFields() {
  return {
    patient: patientInitials.value || "Pacient",
    bloodGroup: form.bloodGroup,
    hospital: form.hospital.trim() || "-",
    ward: form.ward.trim() || "",
    units: Number(form.units),
    distanceKm: 5,
    city: form.city.trim() || "Cluj-Napoca",
    neededBy: form.neededBy,
    urgencyLevel: form.urgency,
    component: form.component,
    ctsNote: form.ctsNote.trim() || "",
    urgent: isUrgentUnits(form.units) || form.urgency === "high",
    updated: "just now",
    createdBy: props.role,
  };
}

function publishRequest() {
  addRequest({ ...requestFields(), status: "Open" });
  router.push(listRoute.value);
}

function saveDraft() {
  addRequest({ ...requestFields(), status: "Draft" });
  router.push(listRoute.value);
}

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
            {{ t("dashboard.wardDepartment") }}
            <input
              v-model.trim="form.ward"
              :placeholder="t('dashboard.wardPlaceholder')"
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
            {{ t("dashboard.bloodComponent") }}
            <select v-model="form.component">
              <option value="wholeBlood">{{ t("dashboard.componentWholeBlood") }}</option>
              <option value="platelets">{{ t("dashboard.componentPlatelets") }}</option>
              <option value="plasma">{{ t("dashboard.componentPlasma") }}</option>
            </select>
          </label>
          <label class="mockup-field">
            {{ t("dashboard.patientReference") }}
            <input
              v-model.trim="form.ctsNote"
              :placeholder="t('dashboard.ctsNotePlaceholder')"
            />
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
