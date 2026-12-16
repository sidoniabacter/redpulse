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
      // Afișează eticheta de introducere a panoului, tradusă.
      <h1 :id="titleId">{{ title }}</h1>
      // Afișează titlul panoului, tradus.
      <p class="welcome-description">{{ description }}</p>
      // Afișează descrierea panoului, tradusă.
    </div>

    <p class="panel-note">{{ note }}</p>
    // Afișează nota de sub panou, tradusă.
  </section>
</template>
