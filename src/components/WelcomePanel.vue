<!-- Renders the welcome panel with its brand header and page-specific text. -->

<script setup>
import BrandHeader from "./BrandHeader.vue";

// All copy comes from the parent page as props (already localized there);
// titleId ties the h1 to the panel's aria-labelledby.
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
