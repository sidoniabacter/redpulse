<!-- Public login page; remembers the selected role with app-config helpers. -->

<script setup>
import { onMounted } from "vue";
import PageLayout from "./components/PageLayout.vue";
import AuthForm from "./components/AuthForm.vue";
import DemoAccount from "./components/DemoAccount.vue";
import { ROLE_LABELS, getSavedRole, saveRole } from "./lib/app-config.js";
import { useLanguage } from "./lib/language.js";

const { t } = useLanguage();
document.title = t("title.login");

onMounted(() => {
  const roleSelect = document.querySelector("#role");
  if (!roleSelect) return;

  const requestedRole = new URLSearchParams(window.location.search).get("role");
  if (requestedRole && ROLE_LABELS[requestedRole]) {
    roleSelect.value = requestedRole;
    saveRole(requestedRole);
  } else {
    const savedRole = getSavedRole();
    if (savedRole && ROLE_LABELS[savedRole]) {
      roleSelect.value = savedRole;
    }
  }

  roleSelect.addEventListener("change", () => {
    saveRole(roleSelect.value);
  });
});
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
    <AuthForm form-id="login-form" live-preview>
      <template #before-fields>
        <div class="field">
          <label for="role">{{ t("form.roleLabel") }}</label>
          <select id="role" name="role" :aria-label="t('form.loginRole')">
            <option value="donator">{{ t("role.donator") }}</option>
            <option value="pacient">{{ t("role.pacient") }}</option>
            <option value="apartinator">{{ t("role.apartinator") }}</option>
          </select>
        </div>
      </template>
    </AuthForm>

    <a class="secondary-link" href="admin-login.html">
      {{ t("login.adminDemoLink") }}
    </a>

    <DemoAccount
      :toggle-label="t('form.demoToggle')"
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

    <a class="secondary-link" href="signup.html">
      {{ t("form.noAccount") }}
    </a>
  </PageLayout>
</template>

<style scoped></style>
