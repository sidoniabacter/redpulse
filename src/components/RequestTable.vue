<script setup>
// Tabelul de moderare a cererilor al administratorului. Primește lista
// (deja filtrată) de cereri plus totalul și transmite clicurile Închide/
// Șterge vizualizării părinte, care deține mutațiile din stoc.
import StatusBadge from "./StatusBadge.vue";
import { useLanguage } from "../lib/language.js";

defineProps({
  requests: { type: Array, required: true },
  total: { type: Number, required: true },
});

const emit = defineEmits(["close", "remove"]); // Evenimentele sunt declanșate când utilizatorul dă click pe butoanele "Închide" sau "Șterge".
const { t } = useLanguage(); // Funcția de traducere pentru afișarea textului în limba selectată.
</script>

<template>
  <div>
    <p class="table-counter">
      {{
        t("adminRequests.counter", {
          shown: requests.length,
          total,
        })
      }}
    </p>
    // Afișează numărul de cereri afișate și totalul, tradus.
    <table v-if="requests.length" class="request-table">
      <thead>
        <tr>
          <th>{{ t("adminRequests.patient") }}</th>
          <th>{{ t("adminRequests.group") }}</th>
          <th>{{ t("adminRequests.hospital") }}</th>
          <th>{{ t("adminRequests.status") }}</th>
          <th>{{ t("adminRequests.actions") }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="request of requests" :key="request.id">
          // Iterează prin lista de cereri și afișează câmpurile relevante în
          rânduri.
          <td>
            {{ request.patient }}
            <span
              v-if="request.createdBy === 'apartinator'"
              class="relative-tag"
            >
              {{ t("dashboard.createdByRelative") }} // Afișează un mesaj dacă
              cererea a fost creată de un aparținător.
            </span>
          </td>
          <td>{{ request.bloodGroup }}</td>
          // Afișează grupa sanguină a cererii.
          <td>{{ request.hospital }}</td>
          <td><StatusBadge :status="request.status" /></td>
          <td>
            <button
              type="button"
              class="table-action"
              @click="emit('close', request.id)"
            >
              {{ t("adminRequests.close") }} // Butonul declanșează evenimentul
              `close` cu ID-ul cererii atunci când este apăsat.
            </button>
            <button
              type="button"
              class="table-action"
              @click="emit('remove', request.id)"
            >
              {{ t("adminRequests.delete") }} // Butonul declanșează evenimentul
              `remove` cu ID-ul cererii atunci când este apăsat.
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else class="empty-state">
      {{ t("adminRequests.empty") }} // Afișează un mesaj dacă nu există cereri
      de afișat, tradus.
    </p>
  </div>
</template>
