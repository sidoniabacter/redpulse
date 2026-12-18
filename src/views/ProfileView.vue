<script setup>
// Pagina de profil pentru toate rolurile (#/donor/profile,
// #/patient/profile, #/relative/profile, #/admin/profile), potrivită
// machetelor „Profil”: card cu avatar, câmpurile din machetă și
// butoanele roșii „Salvează modificările” / „Anulează modificările”
// în modul de editare. Machetele donatorului și administratorului arată
// rândul „Rol” în locul telefonului. Datele vin din contul demonstrativ;
// nimic nu e trimis.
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
  // „donator”, „pacient”, „apartinator” sau „admin”.
  role: { type: String, required: true },
});

const { t } = useLanguage();

// Modul paginii: „view” (implicit) sau „edit” (câmpuri editabile).
const mode = ref("view");
// Nota demonstrativă de sub „Schimbă parola”.
const passwordNoteVisible = ref(false);

// Buferele formularului de editare; se aplică în stoc doar la salvare.
const editForm = reactive({
  name: demoProfile.value.name,
  city: demoProfile.value.city,
});

// Datele afișate, derivate din contul demonstrativ și din rol.
const initials = computed(() =>
  demoProfile.value.name
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase())
    .join(""),
);
const demoEmail = demoEmailForRole(props.role);

// Machetele arată rândul „Rol” pentru donator și administrator, fără
// telefon; pacientul și aparținătorul văd telefonul demonstrativ și
// fără rândul de rol. Ordinea câmpurilor urmează macheta fiecărui rol.
const profileFields = computed(() => {
  if (props.role === "donator") {
    return ["name", "email", "bloodGroup", "role", "locality"];
  }
  if (props.role === "admin") {
    return ["name", "email", "bloodGroup", "locality", "role"];
  }
  return ["name", "email", "phone", "locality", "bloodGroup"];
});

// Eticheta localizată a unui câmp din profil.
function profileFieldLabel(field) {
  const labels = {
    name: "dashboard.fullName",
    email: "form.email",
    phone: "dashboard.phoneLabel",
    bloodGroup: "dashboard.bloodGroupTitle",
    role: "dashboard.roleField",
    locality: "dashboard.locality",
  };
  return labels[field];
}

// Valoarea afișată a unui câmp neteditabil din profil.
function profileFieldValue(field) {
  if (field === "name") return demoProfile.value.name;
  if (field === "email") return demoEmail;
  if (field === "phone") return t("dashboard.phoneUnavailable");
  if (field === "bloodGroup") return demoProfile.value.bloodGroup;
  if (field === "role") return t(`role.${props.role}`);
  return demoProfile.value.city;
}

watchEffect(() => {
  document.title = t("title.profile");
});

// Deschide formularul de editare precompletat cu valorile salvate.
function openEditor() {
  editForm.name = demoProfile.value.name;
  editForm.city = demoProfile.value.city;
  mode.value = "edit";
}

// Salvează numele și localitatea în contul demonstrativ.
function saveProfile() {
  updateDemoProfile({
    name: editForm.name.trim() || demoProfile.value.name,
    city: editForm.city.trim() || demoProfile.value.city,
  });
  mode.value = "view";
}

// Renunță la modificări fără să salveze.
function cancelEdit() {
  mode.value = "view";
}
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.profileTitle") }}</h1>
      <p>{{ t("dashboard.profileSubtitle") }}</p>
    </header>

    <section class="pr-profile-card">
      <div class="profile-header">
        <span class="profile-avatar" aria-hidden="true">{{ initials }}</span>
        <div>
          <h2>{{ demoProfile.name }}</h2>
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
            @click="passwordNoteVisible = !passwordNoteVisible"
          >
            {{ t("dashboard.changePassword") }}
          </button>
        </template>
      </div>
      <p v-if="passwordNoteVisible" class="pr-profile-note">
        {{ t("dashboard.changePasswordNote") }}
      </p>
    </section>
  </AppDashboardShell>
</template>
