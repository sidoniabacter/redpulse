<script setup>
// Un card de cerere potrivită pe pagina de cereri a donatorului. Pur de
// prezentare: primește o cerere din stoc, îi arată câmpurile și transmite
// clickul "Vezi cererea" părintelui prin evenimentul `view`.
import { useLanguage } from "../lib/language.js";

defineProps({
  request: { type: Object, required: true },
});

const emit = defineEmits(["view"]); // Evenimentul este declanșat când utilizatorul dă click pe butonul "Vezi cererea".
const { t } = useLanguage(); // Funcția de traducere pentru afișarea textului în limba selectată.
</script>

<template>
  <article class="matched-request-card">
    <header class="matched-request-heading">
      <div>
        <h2>{{ t("dashboard.requestFor", { group: request.bloodGroup }) }}</h2>
        // Afișează titlul cardului de cerere potrivită, indicând grupa sanguină
        necesară.
        <p>
          {{ request.hospital }} · {{ t("dashboard.city") }} ·
          {{ request.updated }}
        </p>
      </div>
      <!-- Cererile urgente primesc insigna; în rest se afișează distanța. -->
      <span v-if="request.urgent" class="urgency-badge">
        {{ t("dashboard.urgent") }}
      </span>
      <span v-else class="distance-badge">
        {{ t("dashboard.distanceKm", { distance: request.distanceKm }) }}
      </span>
    </header>
    <p v-if="request.createdBy === 'apartinator'" class="relative-tag">
      {{ t("dashboard.createdByRelative") }} // Afișează un mesaj dacă cererea a
      fost creată de un aparținător.
    </p>
    <p class="matched-request-summary">
      {{ t("dashboard.patient") }}: {{ request.patient }} ·
      {{ t("dashboard.unitsNeeded", { count: request.units }) }} // Afișează
      numele pacientului și numărul de unități de sânge necesare.
    </p>
    <p class="matched-request-note">
      {{ request.note || t("dashboard.preliminaryMatch") }} // Afișează nota
      cererii sau un mesaj implicit dacă nu există notă.
    </p>
    <slot></slot>
    <footer class="matched-request-footer">
      <button
        type="button"
        class="mockup-button"
        :class="{ primary: request.urgent }"
        @click="emit('view', request.id)"
      >
        {{ t("dashboard.seeRequest") }} // Butonul declanșează evenimentul
        `view` cu ID-ul cererii atunci când este apăsat.
      </button>
    </footer>
  </article>
</template>
