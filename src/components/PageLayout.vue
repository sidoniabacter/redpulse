<script setup>
// Învelișul complet cu două panouri, partajat de fiecare pagină RedPulse.
// Paginile trimit doar textul lor unic și își pun conținutul cardului în
// slot.

import WelcomePanel from "./WelcomePanel.vue";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage(); // Funcția de traducere pentru afișarea textului în limba selectată.

// Proprietățile definite pentru a primi textul și etichetele de pe pagină.
defineProps({
  welcomeEyebrow: { type: String, required: true },
  welcomeTitle: { type: String, required: true },
  welcomeTitleId: { type: String, required: true },
  welcomeDescription: { type: String, required: true },
  welcomeNote: { type: String, default: "" },
  cardEyebrow: { type: String, required: true },
  cardTitle: { type: String, required: true },
  cardTitleId: { type: String, required: true },
  cardDescription: { type: String, required: true },
  // Linie mică opțională de avertisment sub descriere (notarea de
  // demonstrație doar în browser, pe cele două pagini de autentificare).
  cardNotice: { type: String, default: "" },
});
</script>

<template>
  <main class="page-shell">
    <WelcomePanel
      :eyebrow="welcomeEyebrow"
      :title="welcomeTitle"
      :title-id="welcomeTitleId"
      :description="welcomeDescription"
      :note="welcomeNote || t('common.welcomeNote')"
    />

    <section class="login-panel" :aria-labelledby="cardTitleId">
      <div class="login-card">
        <p class="eyebrow">{{ cardEyebrow }}</p>
        <h2 :id="cardTitleId">{{ cardTitle }}</h2>
        <p class="login-description">{{ cardDescription }}</p>
        <p v-if="cardNotice" class="login-notice">{{ cardNotice }}</p>
        <slot></slot>
        <slot name="card-foot"></slot>
      </div>
      <p class="copyright">{{ t("common.copyright") }}</p>
    </section>
  </main>
</template>
