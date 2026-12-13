<script setup>
// The collapsible demo-account note is reactive in Vue.
import { ref } from "vue";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

const props = defineProps({
  toggleLabel: { type: String, required: true },
  hideLabel: { type: String, default: "" },
  noteTitle: { type: String, required: true },
  detailsLabel: { type: String, required: true },
});
const isExpanded = ref(false);
</script>

<template>
  <section class="demo-account">
    <button
      class="demo-toggle"
      id="demo-toggle"
      type="button"
      :aria-expanded="String(isExpanded)"
      aria-controls="demo-details"
      @click="isExpanded = !isExpanded"
    >
      {{
        isExpanded
          ? props.hideLabel || t("form.hideDemoToggle")
          : props.toggleLabel
      }}
    </button>
    <aside
      class="demo-note"
      id="demo-details"
      :aria-label="detailsLabel"
      :hidden="!isExpanded"
    >
      <strong>{{ noteTitle }}</strong>
      <slot></slot>
      <small>{{ t("form.prototypeNote") }}</small>
    </aside>
  </section>
</template>
