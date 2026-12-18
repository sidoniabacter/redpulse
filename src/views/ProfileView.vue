<script setup>
// Pagina de profil (#/donor/profile, #/patient/profile,
// #/relative/profile), potrivită machetei „Profil”. Datele vin din contul
// demonstrativ partajat; „Editează profilul” schimbă numele și localitatea
// în browser, „Schimbă parola” este doar o notă demonstrativă — nimic nu
// este trimis către un server.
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
  // "donator", "pacient" sau "apartinator".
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

    <section class="profile-card">
      <div class="profile-header">
        <span class="profile-avatar" aria-hidden="true">{{ initials }}</span>
        <div>
          <h2>{{ demoProfile.name }}</h2>
          <p>
            {{ t(`role.${role}`) }} · {{ t("dashboard.memberSince") }}
          </p>
        </div>
      </div>

      <dl class="profile-fields">
        <div class="profile-field">
          <dt>{{ t("dashboard.fullName") }}</dt>
          <dd>
            <template v-if="mode === 'edit'">
              <input v-model.trim="editForm.name" required />
            </template>
            <template v-else>{{ demoProfile.name }}</template>
          </dd>
        </div>
        <div class="profile-field">
          <dt>{{ t("form.email") }}</dt>
          <dd>{{ demoEmail }}</dd>
        </div>
        <div class="profile-field">
          <dt>{{ t("dashboard.bloodGroupNeeded") }}</dt>
          <dd>{{ demoProfile.bloodGroup }}</dd>
        </div>
        <div class="profile-field">
          <dt>{{ t("dashboard.roleField") }}</dt>
          <dd>{{ t(`role.${role}`) }}</dd>
        </div>
        <div class="profile-field">
          <dt>{{ t("dashboard.locality") }}</dt>
          <dd>
            <template v-if="mode === 'edit'">
              <input v-model.trim="editForm.city" required />
            </template>
            <template v-else>{{ demoProfile.city }}</template>
          </dd>
        </div>
      </dl>

      <div class="profile-actions">
        <template v-if="mode === 'edit'">
          <button
            type="button"
            class="mockup-button primary"
            @click="saveProfile"
          >
            {{ t("dashboard.saveProfile") }}
          </button>
          <button type="button" class="mockup-button" @click="cancelEdit">
            {{ t("dashboard.cancel") }}
          </button>
        </template>
        <button
          v-else
          type="button"
          class="mockup-button"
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
      </div>
      <p v-if="passwordNoteVisible" class="profile-note">
        {{ t("dashboard.changePasswordNote") }}
      </p>
    </section>
  </AppDashboardShell>
</template>
