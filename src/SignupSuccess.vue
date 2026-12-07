<!-- Sign-up success page: confirms the account created on signup.html and
     links back to the login. Shows the typed e-mail, or the mockup fallback
     when the page is opened directly. -->

<script setup>
import { ref } from "vue";
import PageLayout from "./components/PageLayout.vue";
import { DEMO_LOGIN_NOTICE } from "./lib/app-config.js";
import {
  SIGNUP_EMAIL_KEY,
  readDemoEmail,
} from "./lib/demo-flow.js";

const email = ref(readDemoEmail(SIGNUP_EMAIL_KEY));
</script>

<template>
  <PageLayout
    welcome-eyebrow="Give blood. Give life."
    welcome-title="A safer way to support patients."
    welcome-title-id="signup-success-welcome-title"
    welcome-description="Conectăm donatorii cu oamenii care au nevoie de sprijin."
    card-eyebrow="Bine ai venit"
    card-title="Cont creat"
    card-title-id="signup-success-title"
    card-description="Bun venit în comunitatea RedPulse."
    :card-notice="DEMO_LOGIN_NOTICE"
  >
    <p class="success-badge">
      <span class="bi bi-check-circle" aria-hidden="true"></span>
      <span>Cont creat pentru {{ email }}</span>
    </p>
    <p class="form-note">Autentifică-te cu e-mailul și parola alese.</p>

    <a class="secondary-link" href="login.html">Mergi la autentificare</a>
  </PageLayout>
</template>

<style scoped></style>
