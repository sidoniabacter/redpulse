<!-- Prototype landing page shown after the administrator signs in. -->

<script setup>
import PageLayout from "./components/PageLayout.vue";
</script>

<template>
  <PageLayout
    welcome-eyebrow="Staff area"
    welcome-title="Welcome, administrator."
    welcome-title-id="staff-home-title"
    welcome-description="This is the staff area of the RedPulse. Admin tools for managing donations will live here in future versions of the prototype."
    card-eyebrow="Admin login complete"
    card-title="Welcome to the staff area"
    card-title-id="staff-home-message"
    card-description="This is a prototype staff home page. No account or session data is stored."
  >
    <p class="role-note" aria-label="Signed in role">
      Signed in as: <strong>Administrator</strong>
    </p>
    <a class="login-button home-button" href="login.html"
      >Return to public login</a
    >
  </PageLayout>
</template>
