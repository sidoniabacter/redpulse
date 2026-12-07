<script setup>
// Renders the RedPulse brand link and heart-pulse icon.
defineProps({
  href: { type: String, default: "login.html" },
});
</script>

<template>
  <a class="brand" :href="href" aria-label="RedPulse home">
    <span class="brand-mark" aria-hidden="true"></span>
    <span>RedPulse</span>
    <span class="bi bi-heart-pulse text-white" aria-hidden="true"></span>
  </a>
</template>
