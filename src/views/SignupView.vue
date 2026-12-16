<!-- Pagina de creare cont: rol, nume, e-mail, parolă și bifa termenilor.
     Contul nu este salvat nicăieri; trimiterea duce e-mailul introdus la
     ruta signup-success (vezi src/lib/demo-flow.js). -->

<script setup>
import "../../css/signup-recovery.css";
import { ref } from "vue";
import PageLayout from "../components/PageLayout.vue";
import { SIGNUP_EMAIL_KEY, saveDemoEmail } from "../lib/demo-flow.js";
import { saveRole } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const role = ref("donator");
const fullName = ref("");
const email = ref("");
const password = ref("");
document.title = t("title.signup");

// Evenimentul de trimitere se declanșează doar după ce validarea nativă a
// browserului trece (toate câmpurile obligatorii, e-mail valid, termeni
// bifate).
function createAccount() {
  // Salvează rolul ales, ca autentificarea să îl preselecteze, duce
  // e-mailul paginii de succes și navighează — nu se creează un cont
  // nicăieri.
  saveRole(role.value);
  saveDemoEmail(SIGNUP_EMAIL_KEY, email.value);
  window.location.hash = "#/signup-success";
}
</script>

<template>
  // Afișează pagina de creare cont, cu câmpurile și butonul de trimitere,
  traduse.
  <PageLayout
    :welcome-eyebrow="t('signup.welcomeEyebrow')"
    :welcome-title="t('signup.welcomeTitle')"
    welcome-title-id="signup-welcome-title"
    :welcome-description="t('signup.welcomeDescription')"
    :card-eyebrow="t('signup.cardEyebrow')"
    :card-title="t('signup.cardTitle')"
    card-title-id="signup-title"
    :card-description="t('signup.cardDescription')"
    :card-notice="t('common.demoNotice')"
  >
    <form id="signup-form" @submit.prevent="createAccount">
      <div class="field">
        <label for="signup-role">{{ t("signup.roleLabel") }}</label>
        <select
          id="signup-role"
          name="role"
          :aria-label="t('signup.roleLabel')"
          v-model="role"
        >
          <option value="donator">{{ t("role.donator") }}</option>
          <option value="pacient">{{ t("role.pacient") }}</option>
          <option value="apartinator">{{ t("role.apartinator") }}</option>
        </select>
      </div>

      <div class="field">
        <label for="signup-name">{{ t("signup.fullName") }}</label>
        <input
          id="signup-name"
          name="name"
          type="text"
          autocomplete="name"
          :placeholder="t('signup.namePlaceholder')"
          required
          v-model.trim="fullName"
        />
      </div>

      <div class="field">
        <label for="signup-email">{{ t("signup.email") }}</label>
        <input
          id="signup-email"
          name="email"
          type="email"
          autocomplete="username"
          :placeholder="t('signup.emailPlaceholder')"
          required
          v-model.trim="email"
        />
      </div>

      <div class="field">
        <label for="signup-password">{{ t("signup.password") }}</label>
        <input
          id="signup-password"
          name="password"
          type="password"
          autocomplete="new-password"
          :placeholder="t('signup.passwordPlaceholder')"
          required
          v-model="password"
        />
      </div>

      <div class="field">
        <label class="terms" for="signup-terms">
          <input id="signup-terms" name="terms" type="checkbox" required />
          <span>{{ t("signup.terms") }}</span>
        </label>
      </div>

      <button class="login-button" type="submit">
        {{ t("signup.submit") }}
      </button>
    </form>

    <a class="secondary-link" href="#/login">
      {{ t("signup.loginLink") }}
    </a>
  </PageLayout>
</template>

<style scoped></style>
