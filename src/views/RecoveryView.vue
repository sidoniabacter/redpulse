<!-- Password-recovery page: requests a reset link for an e-mail address.
     Nothing is sent anywhere; submitting hands the typed e-mail to
     the recovery-sent route (see src/lib/demo-flow.js). -->

<script setup>
import "../../css/signup-recovery.css";
import { ref } from "vue";
import PageLayout from "../components/PageLayout.vue";
import {
  RECOVERY_EMAIL_KEY,
  saveDemoEmail,
} from "../lib/demo-flow.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const email = ref("");
document.title = t("title.recovery");

// The submit event only fires after the browser's native validation passes.
function sendLink() {
  saveDemoEmail(RECOVERY_EMAIL_KEY, email.value);
  window.location.hash = "#/recovery-sent";
}
</script>

<template>
  <PageLayout
    :welcome-eyebrow="t('signup.welcomeEyebrow')"
    :welcome-title="t('signup.welcomeTitle')"
    welcome-title-id="recovery-welcome-title"
    :welcome-description="t('signup.welcomeDescription')"
    :card-eyebrow="t('recovery.cardEyebrow')"
    :card-title="t('recovery.cardTitle')"
    card-title-id="recovery-title"
    :card-description="t('recovery.cardDescription')"
    :card-notice="t('common.demoNotice')"
  >
    <form id="recovery-form" @submit.prevent="sendLink">
      <div class="field">
        <label for="recovery-email">{{ t("recovery.email") }}</label>
        <input
          id="recovery-email"
          name="email"
          type="email"
          autocomplete="username"
          :placeholder="t('recovery.emailPlaceholder')"
          required
          v-model.trim="email"
        />
      </div>

      <p class="form-note">
        {{ t("recovery.note") }}
      </p>

      <button class="login-button" type="submit">
        {{ t("recovery.submit") }}
      </button>
    </form>

    <a class="secondary-link" href="#/login">
      {{ t("recovery.back") }}
    </a>
  </PageLayout>
</template>

<style scoped></style>
