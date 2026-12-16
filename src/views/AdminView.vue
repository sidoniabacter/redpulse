<!-- Pagina de autentificare admin, construită din aranjamentul, formularul și contul demonstrativ partajate. -->

<script setup>
import "../../css/admin-login.css";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import PageLayout from "../components/PageLayout.vue";
import AuthForm from "../components/AuthForm.vue";
import DemoAccount from "../components/DemoAccount.vue";
import { setAdminAuth } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const emailError = ref("");
const passwordError = ref("");
const credentialError = ref("");
const router = useRouter();
document.title = t("title.adminLogin");

onMounted(() => {
  // Șterge mesajul de eroare relevant imediat ce utilizatorul tastează
  // din nou, același model delegat pe input folosit și de pagina publică
  // de autentificare.
  const loginForm = document.querySelector("#admin-login-form");
  loginForm?.addEventListener("input", (event) => {
    if (event.target?.id === "email") {
      emailError.value = "";
      credentialError.value = "";
      document.querySelector("#email")?.removeAttribute("aria-invalid");
    }
    if (event.target?.id === "password") {
      passwordError.value = "";
      credentialError.value = "";
      document.querySelector("#password")?.removeAttribute("aria-invalid");
    }
  });
});

// Autentificare demo admin: aceeași ordine de validare ca la
// autentificarea publică, apoi un singur cont fix de administrator;
// succesul marchează sesiunea ca admin și deschide panoul adminului.
function submitAdminLogin({ email, password }) {
  emailError.value = "";
  passwordError.value = "";
  credentialError.value = "";
  const emailInput = document.querySelector("#email");
  const passwordInput = document.querySelector("#password");
  // Validarea câmpurilor și a credențialelor, cu mesaje de eroare traduse.
  if (!email) {
    emailError.value = t("form.emailMissing");
    emailInput?.setAttribute("aria-invalid", "true");
    emailInput?.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailError.value = t("form.emailInvalid");
    emailInput?.setAttribute("aria-invalid", "true");
    emailInput?.focus();
    return;
  }
  if (!password) {
    passwordError.value = t("form.passwordMissing");
    passwordInput?.setAttribute("aria-invalid", "true");
    passwordInput?.focus();
    return;
  }
  if (
    email.toLowerCase() !== "admin@redpulse.test" ||
    password !== "StaffArea2026"
  ) {
    credentialError.value = t("form.credentialsInvalid");
    passwordInput?.focus();
    return;
  }

  setAdminAuth();
  router.push("/admin-home");
}
</script>

<template>
  <PageLayout
    :welcome-eyebrow="t('admin.welcomeEyebrow')"
    :welcome-title="t('admin.welcomeTitle')"
    welcome-title-id="staff-title"
    :welcome-description="t('admin.welcomeDescription')"
    :card-eyebrow="t('admin.cardEyebrow')"
    :card-title="t('admin.cardTitle')"
    card-title-id="admin-login-title"
    :card-description="t('admin.cardDescription')"
    :card-notice="t('common.demoNotice')"
  >
    <AuthForm
      form-id="admin-login-form"
      live-preview
      :email-error="emailError"
      :password-error="passwordError"
      :credential-error="credentialError"
      @submit="submitAdminLogin"
    />

    <DemoAccount
      :toggle-label="t('form.adminDemoToggle')"
      :hide-label="t('form.hideAdminDemoToggle')"
      :note-title="t('form.demoAdminAccount')"
      :details-label="t('form.demoAdminDetails')"
    >
      <span>{{ t("form.demoEmail") }} <code>admin@redpulse.test</code></span>
      <span>{{ t("form.password") }} <code>StaffArea2026</code></span>
    </DemoAccount>

    <a class="secondary-link" href="#/login">
      {{ t("admin.publicLoginLink") }} // Afișează legătura către pagina de
      autentificare publică, tradusă.
    </a>
  </PageLayout>
</template>
