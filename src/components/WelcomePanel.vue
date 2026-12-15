<!-- Afișează panoul de bun venit cu antetul mărcii și textul specific paginii. -->

<script setup>
import BrandHeader from "./BrandHeader.vue";

// Tot textul vine de la pagina părinte ca props (localizat deja acolo);
// titleId leagă h1 de aria-labelledby al panoului.
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  titleId: { type: String, required: true },
  description: { type: String, required: true },
  note: { type: String, default: "Together, we can help save lives." },
});
</script>

<template>
  <section class="welcome-panel" :aria-labelledby="titleId">
    <BrandHeader />

    <div class="welcome-copy">
      <p class="eyebrow">{{ eyebrow }}</p>
      <h1 :id="titleId">{{ title }}</h1>
      <p class="welcome-description">{{ description }}</p>
    </div>

    <p class="panel-note">{{ note }}</p>
  </section>
</template>
