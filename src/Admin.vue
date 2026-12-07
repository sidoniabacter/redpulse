<!-- Admin login page built from the shared layout, form, and demo account. -->

<script setup>
import PageLayout from "./components/PageLayout.vue";
import AuthForm from "./components/AuthForm.vue";
import DemoAccount from "./components/DemoAccount.vue";
import { DEMO_LOGIN_NOTICE } from "./lib/app-config.js";
</script>

<template>
  <PageLayout
    welcome-eyebrow="Staff area"
    welcome-title="Sign in to the staff area."
    welcome-title-id="staff-title"
    welcome-description="This page is for RedPulse administrators. Donors and patients use the public login page."
    card-eyebrow="Admin sign in"
    card-title="Sign in as administrator"
    card-title-id="admin-login-title"
    card-description="Enter your staff details to continue."
    :card-notice="DEMO_LOGIN_NOTICE"
  >
    <AuthForm form-id="admin-login-form" live-preview />

    <DemoAccount
      toggle-label="Show demo admin account"
      note-title="Demo admin account"
      details-label="Demo admin account details"
    >
      <span>E-mail: <code>admin@redpulse.test</code></span>
      <span>Password: <code>StaffArea2026</code></span>
    </DemoAccount>

    <a class="secondary-link" href="login.html">Not staff? Donor login</a>
  </PageLayout>
</template>
