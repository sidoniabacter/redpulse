<script setup>
// Nota retractabilă a contului demonstrativ este reactivă în Vue.
// Butonul #demo-toggle și caseta #demo-details sunt legate și de
// scripturile cunoscute ca funcționale din js/ (care ascultă pe
// evenimentele lor); acest handler Vue comută doar starea hidden a
// panoului, deci cele două nu trebuie să se certe pe etichete (vezi
// decizia din 2026-11-23).
import { ref } from "vue";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage(); // Afișează textul tradus pentru etichetele și notele din componentă.

const props = defineProps({
  toggleLabel: { type: String, required: true }, // Eticheta butonului de comutare a notei demonstrative.
  hideLabel: { type: String, default: "" },
  noteTitle: { type: String, required: true },
  detailsLabel: { type: String, required: true },
});
const isExpanded = ref(false); // Starea de vizibilitate a notei demonstrative; inițial ascunsă.
</script>

<template>
  <section class="demo-account">
    // Containerul notei demonstrative, cu butonul de comutare și caseta de
    detalii.
    <button
      class="demo-toggle"
      id="demo-toggle"
      type="button"
      :aria-expanded="String(isExpanded)"
      aria-controls="demo-details"
      @click="isExpanded = !isExpanded"
    >
      // Butonul de comutare a notei demonstrative; comută starea isExpanded la
      click.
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
      <strong>{{ noteTitle }}</strong> // Afișează titlul notei demonstrative.
      <slot></slot>
      <small>{{ t("form.prototypeNote") }}</small> // Afișează nota despre
      prototip, tradusă.
    </aside>
  </section>
</template>
