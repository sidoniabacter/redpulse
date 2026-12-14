<script setup>
// Renders the RedPulse brand link and heart-pulse icon.
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

// Where the brand links back to; every page shows the same brand, so only
// the destination differs.
defineProps({
  href: { type: String, default: "#/login" },
});
</script>

<template>
  <a class="brand" :href="href" :aria-label="t('brand.home')">
    <span class="brand-mark" aria-hidden="true"></span>
    <span>RedPulse</span>
    <span class="bi bi-heart-pulse text-white" aria-hidden="true"></span>
  </a>
</template>
