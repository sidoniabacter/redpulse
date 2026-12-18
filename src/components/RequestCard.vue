<script setup>
// Card de cerere potrivită pe pagina de cereri a donatorului. Afișează
// detalii limitate ale cererii, compatibilitatea cu grupa donatorului și
// avertismentul de expirare dacă termenul a trecut.
import { computed } from "vue";
import { useLanguage } from "../lib/language.js";
import { isRequestExpired } from "../lib/request-store.js";

const props = defineProps({
  request: { type: Object, required: true },
  donorGroup: { type: String, default: "" },
  isCompatibleMatch: { type: Boolean, default: false },
  isExpiringSoon: { type: Boolean, default: false },
});

const emit = defineEmits(["view"]);
const { t } = useLanguage();
const expired = computed(() => isRequestExpired(props.request));
const displayCity = computed(() => props.request.city || t("dashboard.city"));
</script>

<template>
  <article class="matched-request-card">
    <header class="matched-request-heading">
      <div>
        <h2>{{ t("dashboard.requestFor", { group: request.bloodGroup }) }}</h2>
        <p>
          {{ request.hospital }} · {{ displayCity }} ·
          {{ request.updated || "just now" }}
        </p>
      </div>
      <span v-if="request.urgent" class="urgency-badge">
        {{ t("dashboard.urgent") }}
      </span>
      <span v-else-if="isExpiringSoon" class="expiring-badge">
        {{ t("dashboard.expiringSoon") }}
      </span>
      <span v-else class="distance-badge">
        {{ t("dashboard.distanceKm", { distance: request.distanceKm }) }}
      </span>
    </header>
    <p v-if="request.createdBy === 'apartinator'" class="relative-tag">
      {{ t("dashboard.createdByRelative") }}
    </p>
    <p v-if="isCompatibleMatch && donorGroup" class="compat-tag">
      {{ t("dashboard.compatibleBadge", { group: donorGroup }) }}
    </p>
    <p class="matched-request-summary">
      {{ t("dashboard.patient") }}: {{ request.patient }} ·
      {{ t("dashboard.unitsNeeded", { count: request.units }) }}
    </p>
    <p v-if="expired" class="request-expired-note">
      {{ t("status.Expired") }} · {{ request.neededBy }}
    </p>
    <p class="matched-request-note">
      {{ request.note || t("dashboard.preliminaryMatch") }}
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
