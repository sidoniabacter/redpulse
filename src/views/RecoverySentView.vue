<!-- Reset-link-sent page: confirms the request made on the recovery route and
     links back to the login. Shows the typed e-mail, or the mockup fallback
     when the page is opened directly. -->

<script setup>
import "../../css/signup-recovery.css";
import { ref } from "vue";
import PageLayout from "../components/PageLayout.vue";
import {
  RECOVERY_EMAIL_KEY,
  readDemoEmail,
} from "../lib/demo-flow.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const email = ref(readDemoEmail(RECOVERY_EMAIL_KEY));
document.title = t("title.recoverySent");
</script>

<template>
  <PageLayout
    :welcome-eyebrow="t('signup.welcomeEyebrow')"
    :welcome-title="t('signup.welcomeTitle')"
    welcome-title-id="recovery-sent-welcome-title"
    :welcome-description="t('signup.welcomeDescription')"
    :card-eyebrow="t('recovery.cardEyebrow')"
    :card-title="t('recovery.cardTitle')"
    card-title-id="recovery-sent-title"
    :card-description="t('recoverySent.cardDescription')"
    :card-notice="t('common.demoNotice')"
  >
    <p class="success-badge">
      <span class="bi bi-check-circle" aria-hidden="true"></span>
      <span>{{ t("recoverySent.confirmation", { email }) }}</span>
    </p>
    <p class="form-note">{{ t("recoverySent.nextStep") }}</p>

    <a class="secondary-link" href="#/login">
      {{ t("recovery.back") }}
    </a>
  </PageLayout>
</template>

<style scoped></style>
