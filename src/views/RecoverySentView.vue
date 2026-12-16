<!-- Pagina de confirmare a trimiterii linkului de resetare: confirmă
     cererea făcută pe ruta de recuperare și duce înapoi la autentificare.
     Arată e-mailul introdus sau adresa din machete când pagina e deschisă
     direct. -->

<script setup>
import "../../css/signup-recovery.css";
import { ref } from "vue";
import PageLayout from "../components/PageLayout.vue";
import { RECOVERY_EMAIL_KEY, readDemoEmail } from "../lib/demo-flow.js";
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
      <span>{{ t("recoverySent.confirmation", { email }) }}</span> // Afișează
      mesajul de confirmare a trimiterii linkului de resetare, cu e-mailul
      introdus, tradus.
    </p>
    <p class="form-note">{{ t("recoverySent.nextStep") }}</p>

    <a class="secondary-link" href="#/login">
      {{ t("recovery.back") }} // Afișează legătura către pagina de
      autentificare, tradusă.
    </a>
  </PageLayout>
</template>

<style scoped></style>
