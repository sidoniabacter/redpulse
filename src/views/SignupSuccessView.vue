<!-- Sign-up success page: confirms the account created on the signup route and
     links back to the login. Shows the typed e-mail, or the mockup fallback
     when the page is opened directly. -->

<script setup>
import "../../css/signup-recovery.css";
import { ref } from "vue";
import PageLayout from "../components/PageLayout.vue";
import {
  SIGNUP_EMAIL_KEY,
  readDemoEmail,
} from "../lib/demo-flow.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const email = ref(readDemoEmail(SIGNUP_EMAIL_KEY));
document.title = t("title.signupSuccess");
</script>

<template>
  <PageLayout
    :welcome-eyebrow="t('signup.welcomeEyebrow')"
    :welcome-title="t('signup.welcomeTitle')"
    welcome-title-id="signup-success-welcome-title"
    :welcome-description="t('signup.welcomeDescription')"
    :card-eyebrow="t('signupSuccess.cardEyebrow')"
    :card-title="t('signupSuccess.cardTitle')"
    card-title-id="signup-success-title"
    :card-description="t('signupSuccess.cardDescription')"
    :card-notice="t('common.demoNotice')"
  >
    <p class="success-badge">
      <span class="bi bi-check-circle" aria-hidden="true"></span>
      <span>{{ t("signupSuccess.createdFor", { email }) }}</span>
    </p>
    <p class="form-note">{{ t("signupSuccess.nextStep") }}</p>

    <a class="secondary-link" href="#/login">
      {{ t("signupSuccess.loginLink") }}
    </a>
  </PageLayout>
</template>

<style scoped></style>
