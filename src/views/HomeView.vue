<!-- Pagină de prototip, afișată după autentificarea demo publică; arată rolul salvat. -->

<script setup>
import "../../css/home.css";
import { onMounted, ref } from "vue";
import PageLayout from "../components/PageLayout.vue";
import { ROLE_LABELS, getSavedRole } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const roleLabel = ref(t("role.donator"));
document.title = t("title.home");

// După montarea vizualizării, citește rolul salvat la autentificare și
// afișează eticheta lui localizată; "Donator" implicit rămâne dacă nimic
// valid nu este salvat.
onMounted(() => {
  const savedRole = getSavedRole();
  if (savedRole && ROLE_LABELS[savedRole]) {
    roleLabel.value = t(`role.${savedRole}`);
  }
});
</script>

<template>
  <PageLayout
    :welcome-eyebrow="t('home.welcomeEyebrow')"
    :welcome-title="t('home.welcomeTitle')"
    welcome-title-id="home-title"
    :welcome-description="t('home.welcomeDescription')"
    :card-eyebrow="t('home.cardEyebrow')"
    :card-title="t('home.cardTitle')"
    card-title-id="home-message"
    :card-description="t('home.cardDescription')"
  >
    <p class="role-note" :aria-label="t('common.signedInRole')">
      {{ t("home.signedIn") }} <strong>{{ roleLabel }}</strong>
    </p>
    <a class="secondary-link" href="#/login">
      {{ t("form.returnLogin") }}
    </a>
  </PageLayout>
</template>
