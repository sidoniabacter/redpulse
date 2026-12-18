<script setup>
// Pagina de profil pentru toate rolurile (#/donor/profile,
// #/patient/profile, #/relative/profile, #/admin/profile). Fiecare rol are
// propriul profil separat în stocarea locală, categoria afișată corespunde
// ecranului curent, iar butonul „Resetează parola” deschide ruta #/recovery.
import { computed, reactive, ref, watch, watchEffect } from "vue";
import { useRouter } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  demoEmailForRole,
  getProfileForRole,
  updateDemoProfile,
} from "../lib/demo-account.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // „donator”, „pacient”, „apartinator” sau „admin”.
  role: { type: String, required: true },
});

const { t } = useLanguage();
const router = useRouter();
const roleProfile = getProfileForRole(() => props.role);
const mode = ref("view");

watch(
  () => props.role,
  () => {
    mode.value = "view";
  },
);

const editForm = reactive({
  name: roleProfile.value.name,
  city: roleProfile.value.city,
  phone: roleProfile.value.phone || "",
});

const initials = computed(() =>
  roleProfile.value.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "RP",
);
const demoEmail = computed(() => demoEmailForRole(props.role));

// Câmpurile afișate pe rol: donatorul și adminul au rândul „Rol” fără
// telefon; pacientul și aparținătorul au telefonul plus categoria contului.
const profileFields = computed(() => {
  if (props.role === "donator") {
    return ["name", "email", "bloodGroup", "role", "locality"];
  }
  if (props.role === "admin") {
    return ["name", "email", "locality", "role"];
  }
  return ["name", "email", "phone", "locality", "bloodGroup", "category"];
});

function profileFieldLabel(field) {
  const labels = {
    name: "dashboard.fullName",
    email: "form.email",
    phone: "dashboard.phoneLabel",
    bloodGroup: "dashboard.bloodGroupTitle",
    role: "dashboard.roleField",
    category: "dashboard.categoryLabel",
    locality: "dashboard.locality",
  };
  return labels[field];
}

function profileFieldValue(field) {
  if (field === "name") return roleProfile.value.name;
  if (field === "email") return demoEmail.value;
  if (field === "phone") {
    return roleProfile.value.phone || t("dashboard.phoneUnavailable");
  }
  if (field === "bloodGroup") return roleProfile.value.bloodGroup;
  if (field === "role" || field === "category") return t(`role.${props.role}`);
  return roleProfile.value.city;
}

watchEffect(() => {
  document.title = `${t("dashboard.profileTitle")} · ${t(`role.${props.role}`)} | RedPulse`;
});

function openEditor() {
  editForm.name = roleProfile.value.name;
  editForm.city = roleProfile.value.city;
  editForm.phone = roleProfile.value.phone || "";
  mode.value = "edit";
}

function saveProfile() {
  const updates = {
    name: editForm.name.trim() || roleProfile.value.name,
    city: editForm.city.trim() || roleProfile.value.city,
  };
  if (props.role === "pacient" || props.role === "apartinator") {
    updates.phone = editForm.phone.trim();
  }
  updateDemoProfile(updates, props.role);
  mode.value = "view";
}

function cancelEdit() {
  mode.value = "view";
}

function goToResetPassword() {
  router.push({ path: "/recovery", query: { email: demoEmail.value } });
}

function signOut() {
  clearAuth();
  router.push("/login");
}
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.profileTitle") }}</h1>
      <p>{{ t(`role.${props.role}`) }} · {{ t("dashboard.profileSubtitle") }}</p>
    </header>

    <section class="pr-profile-card">
      <div class="profile-header">
        <span class="profile-avatar" aria-hidden="true">{{ initials }}</span>
        <div>
          <h2>{{ roleProfile.name }}</h2>
          <p>
            {{ t(`role.${role}`) }} · {{ t("dashboard.memberSince") }}
          </p>
        </div>
      </div>

      <dl class="pr-profile-fields">
        <div
          v-for="field of profileFields"
          :key="field"
          class="pr-profile-field"
        >
          <dt>{{ t(profileFieldLabel(field)) }}</dt>
          <dd>
            <template v-if="field === 'name' && mode === 'edit'">
              <input
                v-model.trim="editForm.name"
                required
                :aria-label="t('dashboard.fullName')"
              />
            </template>
            <template v-else-if="field === 'locality' && mode === 'edit'">
              <input
                v-model.trim="editForm.city"
                required
                :aria-label="t('dashboard.locality')"
              />
            </template>
            <template v-else-if="field === 'phone' && mode === 'edit'">
              <input
                v-model.trim="editForm.phone"
                type="tel"
                :placeholder="t('dashboard.phoneUnavailable')"
                :aria-label="t('dashboard.phoneLabel')"
              />
            </template>
            <template v-else>{{ profileFieldValue(field) }}</template>
          </dd>
        </div>
      </dl>

      <p class="pr-profile-note">
        {{ t("dashboard.profileDemoNote") }}
      </p>

      <div class="pr-profile-actions">
        <template v-if="mode === 'edit'">
          <button
            type="button"
            class="mockup-button primary"
            @click="saveProfile"
          >
            {{ t("dashboard.saveChanges") }}
          </button>
          <button
            type="button"
            class="mockup-button"
            @click="cancelEdit"
          >
            {{ t("dashboard.cancelChanges") }}
          </button>
        </template>
        <template v-else>
          <button
            type="button"
            class="mockup-button primary"
            @click="openEditor"
          >
            {{ t("dashboard.editProfile") }}
          </button>
          <button
            type="button"
            class="mockup-button"
            @click="goToResetPassword"
          >
            {{ t("dashboard.changePassword") }}
          </button>
          <button
            type="button"
            class="mockup-button"
            @click="signOut"
          >
            {{ t("dashboard.logout") }}
          </button>
        </template>
      </div>
    </section>
  </AppDashboardShell>
</template>
