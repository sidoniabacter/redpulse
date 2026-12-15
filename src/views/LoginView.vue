<!-- Pagina publică de autentificare; reține rolul selectat cu ajutorul funcțiilor din app-config. -->

<script setup>
import "../../css/login.css";
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import PageLayout from "../components/PageLayout.vue";
import AuthForm from "../components/AuthForm.vue";
import DemoAccount from "../components/DemoAccount.vue";
import {
  ROLE_LABELS,
  getSavedRole,
  saveRole,
  setAuth,
} from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const route = useRoute();
const router = useRouter();
const emailError = ref("");
const passwordError = ref("");
const credentialError = ref("");
const selectedRole = ref("donator");
document.title = t("title.login");

onMounted(() => {
  // Precompletează selectorul de rol: interogarea #/login?role=... de pe
  // pagina de intrare are prioritate; în rest se restabilește rolul
  // salvat dintr-o vizită anterioară.
  const roleSelect = document.querySelector("#role");

  if (roleSelect) {
    const requestedRole = route.query.role;
    if (
      typeof requestedRole === "string" &&
      ROLE_LABELS[requestedRole]
    ) {
      roleSelect.value = requestedRole;
      selectedRole.value = requestedRole;
      saveRole(requestedRole);
    } else {
      const savedRole = getSavedRole();
      if (savedRole && ROLE_LABELS[savedRole]) {
        roleSelect.value = savedRole;
        selectedRole.value = savedRole;
      }
    }

    roleSelect.addEventListener("change", () => {
      saveRole(roleSelect.value);
    });
  }

  // Păstrează refs-urile de eroare sincronizate cu ce tastează
  // utilizatorul: imediat ce un câmp se schimbă, mesajul său de eroare și
  // marcajul de invalid sunt șterse.
  const loginForm = document.querySelector("#login-form");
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

// Ascunde toate mesajele de eroare și demarchează ambele câmpuri,
// folosită înainte de validarea unei noi încercări de trimitere.
function clearErrors() {
  emailError.value = "";
  passwordError.value = "";
  credentialError.value = "";
  const emailInput = document.querySelector("#email");
  const passwordInput = document.querySelector("#password");
  emailInput?.removeAttribute("aria-invalid");
  passwordInput?.removeAttribute("aria-invalid");
}

// Autentificare demonstrativă: validează câmpurile în ordine (e-mail
// lipsă/invalid, parolă lipsă), le verifică față de conturile
// demonstrative fixe, iar la succes salvează rolul și trimite
// utilizatorul pe ruta panoului său. Datele sunt verificate doar în
// browser — nu se trimite nimic nicăieri.
function submitLogin({ email, password }) {
  clearErrors();
  const accounts = [
    "donor@redpulse.test",
    "pacient@redpulse.test",
    "apartinator@redpulse.test",
  ];
  const emailInput = document.querySelector("#email");
  const passwordInput = document.querySelector("#password");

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
    !accounts.includes(email.toLowerCase()) ||
    password !== "GiveLife2026"
  ) {
    credentialError.value = t("form.credentialsInvalid");
    passwordInput?.focus();
    return;
  }

  // Reține rolul pentru următoarea vizită și duce la panoul acestui rol;
  // "/home" este rezerva dacă rolul este cumva necunoscut.
  saveRole(selectedRole.value);
  setAuth(selectedRole.value);
  const dashboardRoutes = {
    donator: "/donor",
    pacient: "/patient",
    apartinator: "/relative",
  };
  router.push(dashboardRoutes[selectedRole.value] || "/home");
}
</script>

<template>
  <PageLayout
    :welcome-eyebrow="t('login.welcomeEyebrow')"
    :welcome-title="t('login.welcomeTitle')"
    welcome-title-id="welcome-title"
    :welcome-description="t('login.welcomeDescription')"
    :card-eyebrow="t('login.cardEyebrow')"
    :card-title="t('login.cardTitle')"
    card-title-id="login-title"
    :card-description="t('login.cardDescription')"
    :card-notice="t('common.demoNotice')"
  >
    <AuthForm
      form-id="login-form"
      live-preview
      :email-error="emailError"
      :password-error="passwordError"
      :credential-error="credentialError"
      @submit="submitLogin"
    >
      <template #before-fields>
        <div class="field">
          <label for="role">{{ t("form.roleLabel") }}</label>
          <select
            id="role"
            name="role"
            v-model="selectedRole"
            :aria-label="t('form.loginRole')"
            @change="saveRole(selectedRole)"
          >
            <option value="donator">{{ t("role.donator") }}</option>
            <option value="pacient">{{ t("role.pacient") }}</option>
            <option value="apartinator">{{ t("role.apartinator") }}</option>
          </select>
        </div>
      </template>
    </AuthForm>

    <a class="secondary-link" href="#/admin-login">
      {{ t("login.adminDemoLink") }}
    </a>

    <DemoAccount
      :toggle-label="t('form.demoToggle')"
      :hide-label="t('form.hideDemoToggle')"
      :note-title="t('form.demoAccounts')"
      :details-label="t('form.demoAccountDetails')"
    >
      <span>{{ t("form.demoDonator") }} <code>donor@redpulse.test</code></span>
      <span>{{ t("form.demoPacient") }} <code>pacient@redpulse.test</code></span>
      <span>
        {{ t("form.demoApartinator") }} <code>apartinator@redpulse.test</code>
      </span>
      <span>
        {{ t("form.demoPassword") }} <code>GiveLife2026</code>
      </span>
    </DemoAccount>

    <a class="secondary-link" href="#/signup">
      {{ t("form.noAccount") }}
    </a>
  </PageLayout>
</template>

<style scoped></style>
