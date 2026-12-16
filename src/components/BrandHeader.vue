<script setup>
// Afișează legătura mărcii RedPulse și pictograma heart-pulse.
//Adică se creează un antet de marcă cu legătură și pictogramă.
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

// Către ce duce legătura mărcii; fiecare pagină arată aceeași marcă, deci
// diferă doar destinația.
defineProps({
  href: { type: String, default: "#/login" },
});
</script>

<template>
  <a class="brand" :href="href" :aria-label="t('brand.home')">
    // Afișează legătura mărcii cu textul tradus pentru accesibilitate.
    <span class="brand-mark" aria-hidden="true"></span>
    <span>RedPulse</span>
    <span class="bi bi-heart-pulse text-white" aria-hidden="true"></span>
  </a>
</template>
