<!-- Pagina de recuperare a parolei: cere un link de resetare pentru o
     adresă de e-mail (precompletată dacă utilizatorul vine din Profil). -->

<script setup>
import "../../css/signup-recovery.css";
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import PageLayout from "../components/PageLayout.vue";
import { getAuth } from "../lib/app-config.js";
import { RECOVERY_EMAIL_KEY, saveDemoEmail } from "../lib/demo-flow.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const route = useRoute();
const router = useRouter();
const email = ref(
  typeof route.query.email === "string" ? route.query.email : "",
);
const activeRole = getAuth();
const profileRoute = computed(() => {
  if (activeRole === "admin") return "/admin/profile";
  if (activeRole === "donator") return "/donor/profile";
  if (activeRole === "apartinator") return "/relative/profile";
  if (activeRole === "pacient") return "/patient/profile";
  return "";
});

document.title = t("title.recovery");

function sendLink() {
  saveDemoEmail(RECOVERY_EMAIL_KEY, email.value);
  router.push("/recovery-sent");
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

    <a v-if="profileRoute" class="secondary-link" :href="`#${profileRoute}`">
      {{ t("dashboard.backToProfile") }}
    </a>
    <a class="secondary-link" href="#/login">
      {{ t("recovery.back") }}
    </a>
  </PageLayout>
</template>

<style scoped></style>
