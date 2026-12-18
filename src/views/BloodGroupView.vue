<script setup>
// Pagina grupei de sânge pentru toate rolurile (#/donor/blood-group,
// #/patient/blood-group, #/relative/blood-group). Grupa este salvată pe
// profilul rolului curent, cu căutare, resetare și informații orientative
// de compatibilitate din tabelul comun.
import { computed, reactive, ref, watch, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  BLOOD_GROUPS,
  getCompatibleDonors,
  getCompatibleRecipients,
} from "../lib/blood-compatibility.js";
import {
  demoEmailForRole,
  getProfileForRole,
  updateDemoProfile,
} from "../lib/demo-account.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // „donator”, „pacient” sau „apartinator”.
  role: { type: String, required: true },
});

const { t } = useLanguage();
const roleProfile = getProfileForRole(() => props.role);

const mode = ref("view");
const detailsExpanded = ref(false);
const search = ref("");
const originalGroup = ref(roleProfile.value.bloodGroup);

watch(
  () => props.role,
  () => {
    mode.value = "view";
    detailsExpanded.value = false;
    originalGroup.value = roleProfile.value.bloodGroup;
  },
);

const changeForm = reactive({
  bloodGroup: roleProfile.value.bloodGroup,
});

const bloodGroups = BLOOD_GROUPS;
const demoEmail = computed(() => demoEmailForRole(props.role));

const visibleGroups = computed(() => {
  const query = search.value.trim().toLowerCase();
  if (!query) return bloodGroups;
  return bloodGroups.filter((group) =>
    group.toLowerCase().includes(query),
  );
});

const displayedGroup = computed(() => roleProfile.value.bloodGroup);
const compatibleRecipients = computed(() =>
  getCompatibleRecipients(displayedGroup.value).join(", "),
);
const compatibleDonors = computed(() =>
  getCompatibleDonors(displayedGroup.value).join(", "),
);

const showReset = computed(
  () =>
    mode.value !== "change" &&
    displayedGroup.value !== originalGroup.value,
);

watchEffect(() => {
  document.title = t("title.bloodGroup");
});

function openChange() {
  changeForm.bloodGroup = roleProfile.value.bloodGroup;
  mode.value = "change";
}

function saveGroup() {
  updateDemoProfile({ bloodGroup: changeForm.bloodGroup }, props.role);
  mode.value = "view";
  detailsExpanded.value = false;
}

function resetGroup() {
  updateDemoProfile({ bloodGroup: originalGroup.value }, props.role);
  changeForm.bloodGroup = originalGroup.value;
  mode.value = "view";
}
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.bloodGroupTitle") }}</h1>
      <p>{{ t(`role.${props.role}`) }} · {{ t("dashboard.bloodGroupSubtitle") }}</p>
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
          <div v-if="detailsExpanded" class="pr-bg-note">
            <p>
              <strong>{{ t("adminCompat.canDonateLabel") }}:</strong>
              {{ compatibleRecipients }}
            </p>
            <p>
              <strong>{{ t("adminCompat.canReceiveLabel") }}:</strong>
              {{ compatibleDonors }}
            </p>
            <p>{{ t("dashboard.groupDetailsNote") }}</p>
          </div>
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
