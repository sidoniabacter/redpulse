<script setup>
import { useLanguage } from "../lib/language.js";

defineProps({
  status: { type: String, required: true },
});

const { t } = useLanguage();
</script>

<template>
  <span class="status-badge" :class="`status-${status.toLowerCase()}`">
    {{ t(`status.${status}`) }}
  </span>
</template>
