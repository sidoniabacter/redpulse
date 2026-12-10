<script setup>
// The collapsible demo-account note. The page scripts in js/*.js own the
// toggle behaviour (they set the "Hide ..." text by replacing the button
// textContent), so keep toggleLabel in sync with those scripts and do not
// add Vue handlers here.
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

defineProps({
  toggleLabel: { type: String, required: true },
  noteTitle: { type: String, required: true },
  detailsLabel: { type: String, required: true },
});
</script>

<template>
  <section class="demo-account">
    <button
      class="demo-toggle"
      id="demo-toggle"
      type="button"
      aria-expanded="false"
      aria-controls="demo-details"
    >
      {{ toggleLabel }}
    </button>
    <aside
      class="demo-note"
      id="demo-details"
      :aria-label="detailsLabel"
      hidden
    >
      <strong>{{ noteTitle }}</strong>
      <slot></slot>
      <small>{{ t("form.prototypeNote") }}</small>
    </aside>
  </section>
</template>
