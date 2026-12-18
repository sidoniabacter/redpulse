<script setup>
// Matricea de compatibilitate a grupelor de sânge (#/admin-compatibility),
// potrivită machetei „Compatibilitate grupe de sange (matrice)”. Tabelul
// 8x8 este tabela standard de compatibilitate la donare, hard-codată;
// selectarea unei grupe evidențiază rândul și coloana ei.
import "../../css/dashboard.css";
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

// Axele matricei, în ordinea din machetă.
const groups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

// Tabela standard de compatibilitate: o grupă poate dona către mai mulți
// primitori. AB+ poate dona doar către AB+; O- către toată lumea.
const canDonateTo = {
  "O-": groups,
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};

// Grupa selectată pentru evidențierea rândului și coloanei; null = fără.
const selected = ref(null);

function isCompatible(donor, recipient) {
  return canDonateTo[donor].includes(recipient);
}

function toggleSelection(group) {
  selected.value = selected.value === group ? null : group;
}

const selectedLabel = computed(() =>
  selected.value ? t("adminCompat.selected", { group: selected.value }) : "",
);

watchEffect(() => {
  document.title = t("adminCompat.pageTitle");
});
</script>

<template>
  <AppDashboardShell role="admin" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("adminCompat.title") }}</h1>
      <p>{{ t("adminCompat.subtitle") }}</p>
    </header>

    <section class="admin-panel">
      <div class="compat-matrix-wrap">
        <p class="compat-matrix-caption">
          {{ t("adminCompat.matrixCaption") }}
        </p>
        <table class="compat-matrix">
          <thead>
            <tr>
              <th scope="col">{{ t("adminCompat.donorHeader") }}</th>
              <th
                v-for="group of groups"
                :key="group"
                scope="col"
                :class="{ selected: selected === group }"
              >
                {{ group }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="donor of groups" :key="donor">
              <th
                scope="row"
                :class="{ selected: selected === donor }"
                @click="toggleSelection(donor)"
              >
                {{ donor }}
              </th>
              <td
                v-for="recipient of groups"
                :key="recipient"
                :class="{
                  selected: selected === donor || selected === recipient,
                }"
                :aria-label="
                  isCompatible(donor, recipient)
                    ? `${donor} -> ${recipient}: ok`
                    : `${donor} -> ${recipient}: no`
                "
              >
                {{ isCompatible(donor, recipient) ? "✓" : "·" }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="compat-legend">
        <span>{{ t("adminCompat.canDonate") }}</span>
        <span>{{ t("adminCompat.axesNote") }}</span>
      </p>

      <p v-if="selectedLabel" class="compat-selected" role="status">
        {{ selectedLabel }}
        <button type="button" class="table-action" @click="selected = null">
          {{ t("adminCompat.clearSelection") }}
        </button>
      </p>
    </section>
  </AppDashboardShell>
</template>
