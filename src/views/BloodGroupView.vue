<script setup>
// Pagina grupei de sânge pentru toate rolurile (#/donor/blood-group,
// #/patient/blood-group, #/relative/blood-group), potrivită machetelor
// „Vizualizare/Schimbare grupa de sange”: un card mare roz cu grupa,
// un card de editare pe dreapta și căutarea „Grupe de sânge – Căutare”.
// Grupa se salvează în contul demonstrativ din localStorage; nimic nu e
// trimis. Macheta donatorului este identică cu cea a pacientului.
import { computed, reactive, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  demoEmailForRole,
  demoProfile,
  updateDemoProfile,
} from "../lib/demo-account.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // „donator”, „pacient” sau „apartinator”.
  role: { type: String, required: true },
});

const { t } = useLanguage();

// Modul cardului de editare: „view”, „change” sau „reset” (după o
// salvare care a schimbat grupa, cu oferta de revenire la cea veche).
const mode = ref("view");
// Nota „Vezi detalii” din cardul de editare.
const detailsExpanded = ref(false);
// Textul căutării; filtrează opțiunile selectului în modul de schimbare.
const search = ref("");
// Grupa de la intrarea în pagină; „Resetează” revine la ea.
const originalGroup = demoProfile.value.bloodGroup;

// Bufferul selectului; se aplică în stoc doar la salvare.
const changeForm = reactive({
  bloodGroup: demoProfile.value.bloodGroup,
});

// Grupele disponibile, în ordinea din machetă.
const bloodGroups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

// Adresa demonstrativă a rolului; doar afișată, niciodată trimisă.
const demoEmail = demoEmailForRole(props.role);

// Opțiunile selectului, filtrate live de câmpul de căutare.
const visibleGroups = computed(() => {
  const query = search.value.trim().toLowerCase();
  if (!query) return bloodGroups;
  return bloodGroups.filter((group) =>
    group.toLowerCase().includes(query),
  );
});

// Grupa afișată în cardul mare: cea salvată în contul demonstrativ.
const displayedGroup = computed(() => demoProfile.value.bloodGroup);

// Macheta arată „Resetează” doar dacă grupa curentă diferă de cea
// de la intrarea în pagină.
const showReset = computed(
  () =>
    mode.value !== "change" &&
    displayedGroup.value !== originalGroup,
);

watchEffect(() => {
  document.title = t("title.bloodGroup");
});

// Deschide formularul de schimbare precompletat cu valoarea salvată.
function openChange() {
  changeForm.bloodGroup = demoProfile.value.bloodGroup;
  mode.value = "change";
}

// Salvează grupa aleasă în contul demonstrativ; dacă grupa s-a schimbat
// față de cea originală, cardul oferă „Resetează”.
function saveGroup() {
  updateDemoProfile({ bloodGroup: changeForm.bloodGroup });
  mode.value = "view";
  detailsExpanded.value = false;
}

// Revine la grupa de la intrarea în pagină, fără să mai întrebe.
function resetGroup() {
  updateDemoProfile({ bloodGroup: originalGroup });
  changeForm.bloodGroup = originalGroup;
  mode.value = "view";
}
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.bloodGroupTitle") }}</h1>
      <p>{{ t("dashboard.bloodGroupSubtitle") }}</p>
    </header>

    <form class="pr-bg-search" @submit.prevent>
      <label class="mockup-field">
        {{ t("dashboard.groupSearch") }}
        <input
          v-model="search"
          type="search"
          :placeholder="t('dashboard.groupSearch')"
        />
      </label>
    </form>

    <div class="pr-bg-layout">
      <section
        class="pr-bg-display"
        aria-labelledby="pr-bg-value"
      >
        <p class="pr-bg-display-label">
          {{ t("dashboard.yourGroup") }}
        </p>
        <p id="pr-bg-value" class="pr-bg-value">
          {{ displayedGroup }}
        </p>
      </section>

      <aside class="pr-bg-edit-card">
        <template v-if="mode === 'change'">
          <form class="pr-bg-form" @submit.prevent="saveGroup">
            <label class="mockup-field">
              {{ t("dashboard.bloodGroupTitle") }}
              <select v-model="changeForm.bloodGroup" required>
                <option
                  v-for="group of visibleGroups"
                  :key="group"
                  :value="group"
                >
                  {{ group }}
                </option>
              </select>
            </label>
            <p
              v-if="visibleGroups.length === 0"
              class="pr-bg-no-match"
            >
              {{ t("dashboard.groupSearchNoMatch") }}
            </p>
            <label class="mockup-field">
              {{ t("form.email") }}
              <input :value="demoEmail" readonly />
            </label>
            <p class="pr-bg-note">{{ t("dashboard.demoOnlyNote") }}</p>
            <button type="submit" class="mockup-button primary">
              {{ t("dashboard.saveGroup") }}
            </button>
          </form>
        </template>

        <template v-else>
          <h2>{{ t("dashboard.editBloodGroup") }}</h2>
          <button
            type="button"
            class="mockup-button"
            :aria-expanded="String(detailsExpanded)"
            @click="detailsExpanded = !detailsExpanded"
          >
            {{ t("dashboard.seeDetails") }}
          </button>
          <p v-if="detailsExpanded" class="pr-bg-note">
            {{ t("dashboard.groupDetailsNote") }}
          </p>
          <button
            type="button"
            class="mockup-button danger"
            @click="openChange"
          >
            {{ t("dashboard.editBloodGroup") }}
          </button>

          <template v-if="showReset">
            <h2 class="pr-bg-reset-title">
              {{ t("dashboard.resetGroupTitle") }}
            </h2>
            <button
              type="button"
              class="mockup-button danger"
              @click="resetGroup"
            >
              {{ t("dashboard.reset") }}
            </button>
          </template>
        </template>
      </aside>
    </div>
  </AppDashboardShell>
</template>
