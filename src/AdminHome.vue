<!-- Prototype landing page shown after the administrator signs in. -->

<script setup>
import PageLayout from "./components/PageLayout.vue";
import { useLanguage } from "./lib/language.js";

const { t } = useLanguage();
document.title = t("title.adminHome");
</script>

<template>
  <PageLayout
    :welcome-eyebrow="t('admin.welcomeEyebrow')"
    :welcome-title="t('adminHome.welcomeTitle')"
    welcome-title-id="staff-home-title"
    :welcome-description="t('adminHome.welcomeDescription')"
    :card-eyebrow="t('adminHome.cardEyebrow')"
    :card-title="t('adminHome.cardTitle')"
    card-title-id="staff-home-message"
    :card-description="t('adminHome.cardDescription')"
  >
    <p class="role-note" :aria-label="t('adminHome.signedIn')">
      {{ t("adminHome.signedIn") }} <strong>{{ t("role.admin") }}</strong>
    </p>
    <a class="login-button home-button" href="login.html">
      {{ t("form.returnPublicLogin") }}
    </a>
  </PageLayout>
</template>
