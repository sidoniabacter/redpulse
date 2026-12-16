<script setup>
// Insignă colorată mică pentru starea unei cereri (Deschisă, Potrivită,
// Închisă). Eticheta este localizată; clasa CSS (status-open, ...) depinde
// de starea brută, ca culorile să nu depindă de limbă.
import { useLanguage } from "../lib/language.js";

defineProps({
  status: { type: String, required: true },
});

const { t } = useLanguage();
</script>

<template>
  <span class="status-badge" :class="`status-${status.toLowerCase()}`">
    {{ t(`status.${status}`) }} // Afișează starea cererii tradusă, cu clasa CSS
    corespunzătoare pentru culoare.
  </span>
</template>
