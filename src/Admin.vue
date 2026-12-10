<!-- Admin login page built from the shared layout, form, and demo account. -->

<script setup>
import PageLayout from "./components/PageLayout.vue";
import AuthForm from "./components/AuthForm.vue";
import DemoAccount from "./components/DemoAccount.vue";
import { useLanguage } from "./lib/language.js";

const { t } = useLanguage();
document.title = t("title.adminLogin");
</script>

<template>
  <PageLayout
    :welcome-eyebrow="t('admin.welcomeEyebrow')"
    :welcome-title="t('admin.welcomeTitle')"
    welcome-title-id="staff-title"
    :welcome-description="t('admin.welcomeDescription')"
    :card-eyebrow="t('admin.cardEyebrow')"
    :card-title="t('admin.cardTitle')"
    card-title-id="admin-login-title"
    :card-description="t('admin.cardDescription')"
    :card-notice="t('common.demoNotice')"
  >
    <AuthForm form-id="admin-login-form" live-preview />

    <DemoAccount
      :toggle-label="t('form.adminDemoToggle')"
      :note-title="t('form.demoAdminAccount')"
      :details-label="t('form.demoAdminDetails')"
    >
      <span>{{ t("form.demoEmail") }} <code>admin@redpulse.test</code></span>
      <span>{{ t("form.password") }} <code>StaffArea2026</code></span>
    </DemoAccount>

    <a class="secondary-link" href="login.html">
      {{ t("admin.publicLoginLink") }}
    </a>
  </PageLayout>
</template>
