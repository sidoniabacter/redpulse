<script setup>
// One card in the patient/relative requests list. Presentational: shows a
// request's status, units, and progress, and reports Edit/Close clicks
// back to the owning view, which opens the dialog or closes the request
// in the store.
import { useLanguage } from "../lib/language.js";

defineProps({
  request: { type: Object, required: true },
});

const emit = defineEmits(["edit", "close"]);
const { t } = useLanguage();
</script>

<template>
  <section class="patient-request-card">
    <div class="patient-request-heading">
      <div>
        <h2>
          {{
            request.status === "Open"
              ? t("dashboard.requestActive", {
                group: request.bloodGroup,
              })
              : t(`status.${request.status}`)
          }}
        </h2>
        <p>
          {{ request.hospital }} ·
          {{ t("dashboard.createdToday") }}
        </p>
      </div>
      <span class="request-status-badge">
        {{
          request.status === "Open"
            ? t("dashboard.waiting")
            : t(`status.${request.status}`)
        }}
      </span>
    </div>

    <p class="request-units">
      {{ t("dashboard.unitsNeeded", { count: request.units }) }}
      <template v-if="request.urgent">
        · {{ t("dashboard.urgent") }}
      </template>
    </p>

    <p class="request-progress-label">
      {{ t("dashboard.progress") }}
    </p>
    <!-- The three steps of the demo progress story; counts are fixed
         demo content, not store data. -->
    <div class="request-progress">
      <span>{{ t("dashboard.published") }}</span>
      <span>{{ t("dashboard.seenBy", { count: 2 }) }}</span>
      <span>{{ t("dashboard.responses") }}</span>
    </div>

    <div class="patient-actions">
      <button
        type="button"
        class="mockup-button"
        @click="emit('edit', request)"
      >
        {{ t("dashboard.editRequest") }}
      </button>
      <button
        type="button"
        class="mockup-button"
        @click="emit('close', request)"
      >
        {{ t("dashboard.closeRequest") }}
      </button>
    </div>
  </section>
</template>
