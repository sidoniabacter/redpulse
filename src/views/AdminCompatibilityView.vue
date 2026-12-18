<script setup>
// Matricea de compatibilitate a grupelor de sânge (#/admin-compatibility).
// Reutilizează tabela și funcțiile partajate din src/lib/blood-compatibility.js.
import "../../css/dashboard.css";
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  BLOOD_GROUPS,
  canDonateTo,
  getCompatibleDonors,
  getCompatibleRecipients,
} from "../lib/blood-compatibility.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const groups = BLOOD_GROUPS;
const selected = ref(null);

const selectedCanDonateTo = computed(() =>
  selected.value ? getCompatibleRecipients(selected.value).join(", ") : "",
);

const selectedCanReceiveFrom = computed(() =>
  selected.value ? getCompatibleDonors(selected.value).join(", ") : "",
);

function isCompatible(donor, recipient) {
  return canDonateTo(donor, recipient);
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

    <div class="compat-layout">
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
          <span class="compat-chip">
            {{ t("adminCompat.canDonate") }}
          </span>
          <span class="compat-chip">
            {{ t("adminCompat.axesNote") }}
          </span>
        </p>

        <p v-if="selectedLabel" class="compat-selected" role="status">
          {{ selectedLabel }}
          <button type="button" class="table-action" @click="selected = null">
            {{ t("adminCompat.clearSelection") }}
          </button>
        </p>
      </section>

      <aside v-if="selected" class="compat-detail-card">
        <p class="compat-detail-label">
          {{ t("adminCompat.selectedLabel") }}
        </p>
        <p class="compat-detail-group">{{ selected }}</p>
        <dl class="compat-detail-facts">
          <div>
            <dt>{{ t("adminCompat.canDonateLabel") }}</dt>
            <dd>{{ selectedCanDonateTo }}</dd>
          </div>
          <div>
            <dt>{{ t("adminCompat.canReceiveLabel") }}</dt>
            <dd>{{ selectedCanReceiveFrom }}</dd>
          </div>
        </dl>
        <p class="compat-detail-note">
          {{ t("adminCompat.eligibilityNote") }}
        </p>
      </aside>
    </div>
  </AppDashboardShell>
</template>
