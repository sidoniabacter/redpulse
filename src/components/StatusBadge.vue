<script setup>
// Small colored pill for a request status (Open, Matched, Closed). The
// label is localized; the CSS class (status-open, ...) keys off the raw
// status so the colors stay language-independent.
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
