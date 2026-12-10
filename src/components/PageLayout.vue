<script setup>
// The full two-panel page shell shared by every RedPulse page.
// Pages only pass their unique copy and put their card content in the slot.

import WelcomePanel from "./WelcomePanel.vue";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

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
  // Optional small warning line under the description (the browser-only
  // demo notice on the two login pages).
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
