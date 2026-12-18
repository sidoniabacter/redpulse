<script setup>
// Pagina grupei de sânge (#/donor/blood-group, #/patient/blood-group,
// #/relative/blood-group), potrivită machetelor „Vizualizare/Schimbare
// grupa de sange”. Arată grupa salvată în contul demonstrativ și permite
// corectarea ei; formularul de schimbare arată e-mailul demonstrativ
// doar informativ — nimic nu este trimis sau verificat, grupa se salvează
// în localStorage-ul browserului.
import { reactive, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  demoEmailForRole,
  demoProfile,
  updateDemoProfile,
} from "../lib/demo-account.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // "donator", "pacient" sau "apartinator".
  role: { type: String, required: true },
});

const { t } = useLanguage();

// Modul paginii: „view” (implicit) sau „change” (formularul de corectare).
const mode = ref("view");
// Extensia „Vezi detalii” din modul de vizualizare.
const detailsExpanded = ref(false);

// Buferele formularului de schimbare; se aplică în stoc doar la salvare.
const changeForm = reactive({
  bloodGroup: demoProfile.value.bloodGroup,
});

// Grupele disponibile, în ordinea din machetă.
const bloodGroups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

// Adresa demonstrativă a rolului; doar afișată, niciodată trimisă.
const demoEmail = demoEmailForRole(props.role);

watchEffect(() => {
  document.title = t("title.bloodGroup");
});

// Deschide formularul de schimbare precompletat cu valoarea salvată.
function openChange() {
  changeForm.bloodGroup = demoProfile.value.bloodGroup;
  mode.value = "change";
}

// Salvează grupa aleasă în contul demonstrativ și revine la vizualizare.
function saveGroup() {
  updateDemoProfile({ bloodGroup: changeForm.bloodGroup });
  mode.value = "view";
}

// Renunță la modificări și revine la vizualizare, fără să salveze.
function resetChange() {
  changeForm.bloodGroup = demoProfile.value.bloodGroup;
  mode.value = "view";
}
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.bloodGroupTitle") }}</h1>
      <p>{{ t("dashboard.bloodGroupSubtitle") }}</p>
    </header>

    <section
      v-if="mode === 'view'"
      class="blood-group-card"
      aria-labelledby="blood-group-value"
    >
      <h2 id="blood-group-value" class="blood-group-value">
        {{ demoProfile.bloodGroup }}
      </h2>
      <div class="blood-group-actions">
        <button
          type="button"
          class="mockup-button"
          :aria-expanded="String(detailsExpanded)"
          @click="detailsExpanded = !detailsExpanded"
        >
          {{ t("dashboard.seeDetails") }}
        </button>
        <button type="button" class="mockup-button" @click="openChange">
          {{ t("dashboard.editBloodGroup") }}
        </button>
      </div>
      <p v-if="detailsExpanded" class="blood-group-details">
        {{ t("dashboard.groupDetailsNote") }}
      </p>
    </section>

    <form
      v-else
      class="blood-group-card blood-group-form"
      @submit.prevent="saveGroup"
    >
      <label class="mockup-field">
        {{ t("dashboard.bloodGroupTitle") }}
        <select v-model="changeForm.bloodGroup" required>
          <option v-for="group of bloodGroups" :key="group" :value="group">
            {{ group }}
          </option>
        </select>
      </label>
      <label class="mockup-field">
        {{ t("form.email") }}
        <input :value="demoEmail" readonly />
      </label>
      <p class="blood-group-details">{{ t("dashboard.demoOnlyNote") }}</p>
      <div class="blood-group-actions">
        <button type="submit" class="mockup-button primary">
          {{ t("dashboard.saveProfile") }}
        </button>
        <button type="button" class="mockup-button" @click="resetChange">
          {{ t("dashboard.reset") }}
        </button>
      </div>
    </form>
  </AppDashboardShell>
</template>
