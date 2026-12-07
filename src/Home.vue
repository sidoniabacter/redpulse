<!-- Prototype page shown after public demo sign-in; displays the saved role. -->

<script setup>
import { onMounted, ref } from "vue";
import PageLayout from "./components/PageLayout.vue";
import { ROLE_LABELS, getSavedRole } from "./lib/app-config.js";

const roleLabel = ref("Donator");

onMounted(() => {
  const savedRole = getSavedRole();
  if (savedRole && ROLE_LABELS[savedRole]) {
    roleLabel.value = ROLE_LABELS[savedRole];
  }
});
</script>

<template>
  <PageLayout
    welcome-eyebrow="Thank you for being here"
    welcome-title="Your generosity can change a life."
    welcome-title-id="home-title"
    welcome-description="You are signed in to the RedPulse. Every donation
      brings hope a little closer."
    card-eyebrow="Login complete"
    card-title="Welcome to RedPulse"
    card-title-id="home-message"
    card-description="This is a prototype home page. No account or session
      data is stored."
  >
    <p class="role-note" aria-label="Signed in role">
      Signed in as: <strong>{{ roleLabel }}</strong>
    </p>
    <a class="secondary-link" href="login.html">Return to login</a>
  </PageLayout>
</template>
