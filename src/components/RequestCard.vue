<script setup>
// One matched-request card on the donor's requests page. Purely present-
// ational: receives a store request, shows its fields, and reports the
// "See request" click back to the parent via the `view` event.
import { useLanguage } from "../lib/language.js";

defineProps({
  request: { type: Object, required: true },
});

const emit = defineEmits(["view"]);
const { t } = useLanguage();
</script>

<template>
  <article class="matched-request-card">
    <header class="matched-request-heading">
      <div>
        <h2>{{ t("dashboard.requestFor", { group: request.bloodGroup }) }}</h2>
        <p>
          {{ request.hospital }} · {{ t("dashboard.city") }} ·
          {{ request.updated }}
        </p>
      </div>
      <!-- Urgent requests get the badge; otherwise the distance shows. -->
      <span
        v-if="request.urgent"
        class="urgency-badge"
      >
        {{ t("dashboard.urgent") }}
      </span>
      <span v-else class="distance-badge">
        {{ t("dashboard.distanceKm", { distance: request.distanceKm }) }}
      </span>
    </header>
    <p v-if="request.createdBy === 'apartinator'" class="relative-tag">
      {{ t("dashboard.createdByRelative") }}
    </p>
    <p class="matched-request-summary">
      {{ t("dashboard.patient") }}: {{ request.patient }} ·
      {{ t("dashboard.unitsNeeded", { count: request.units }) }}
    </p>
    <p class="matched-request-note">
      {{
        request.note ||
        t("dashboard.preliminaryMatch")
      }}
    </p>
    <slot></slot>
    <footer class="matched-request-footer">
      <button
        type="button"
        class="mockup-button"
        :class="{ primary: request.urgent }"
        @click="emit('view', request.id)"
      >
        {{ t("dashboard.seeRequest") }}
      </button>
    </footer>
  </article>
</template>
