<script setup>
// Un card din lista de cereri a pacientului/aparținătorului. Pur de
// prezentare: arată starea, unitățile și progresul unei cereri și
// transmite clicurile Editează/Închide vizualizării care îl deține;
// aceasta deschide dialogul sau închide cererea în stoc.
import { useLanguage } from "../lib/language.js";

defineProps({
  request: { type: Object, required: true },
});

const emit = defineEmits(["edit", "close"]); // Evenimentele sunt declanșate când utilizatorul dă click pe butoanele "Editează" sau "Închide".
const { t } = useLanguage(); // Funcția de traducere pentru afișarea textului în limba selectată.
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
      <template v-if="request.urgent"> · {{ t("dashboard.urgent") }} </template>
    </p>

    <p class="request-progress-label">
      {{ t("dashboard.progress") }}
    </p>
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
