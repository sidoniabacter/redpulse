<!-- Public login page; remembers the selected role with app-config helpers. -->

<script setup>
import { onMounted } from "vue";
import PageLayout from "./components/PageLayout.vue";
import AuthForm from "./components/AuthForm.vue";
import DemoAccount from "./components/DemoAccount.vue";
import {
  DEMO_LOGIN_NOTICE,
  ROLE_LABELS,
  getSavedRole,
  saveRole,
} from "./lib/app-config.js";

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
    welcome-eyebrow="Give blood. Give life."
    welcome-title="Every drop can make a difference."
    welcome-title-id="welcome-title"
    welcome-description="Sign in to stay connected with your community and the lives your generosity can touch."
    card-eyebrow="Welcome back"
    card-title="Sign in to your account"
    card-title-id="login-title"
    card-description="Enter your details to continue."
    :card-notice="DEMO_LOGIN_NOTICE"
  >
    <AuthForm form-id="login-form" live-preview>
      <template #before-fields>
        <div class="field">
          <label for="role">I am logging in as</label>
          <select id="role" name="role" aria-label="Login role">
            <option value="donator" selected>Donator</option>
            <option value="pacient">Pacient</option>
            <option value="apartinator">Apartinator</option>
          </select>
        </div>
      </template>
    </AuthForm>

    <a class="secondary-link" href="admin-login.html">Sign in as admin</a>

    <DemoAccount
      toggle-label="Show demo account"
      note-title="Demo accounts"
      details-label="Demo account details"
    >
      <span>Donator: <code>donor@redpulse.test</code></span>
      <span>Pacient: <code>pacient@redpulse.test</code></span>
      <span>Apartinator: <code>apartinator@redpulse.test</code></span>
      <span>Password for all: <code>GiveLife2026</code></span>
    </DemoAccount>

    <a class="secondary-link" href="signup.html">Nu ai cont? Creează un cont</a>
  </PageLayout>
</template>

<style scoped></style>
