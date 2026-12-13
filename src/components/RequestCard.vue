<script setup>
import StatusBadge from "./StatusBadge.vue";

defineProps({
  request: { type: Object, required: true },
});

const emit = defineEmits(["accept", "remove"]);
</script>

<template>
  <article class="request-card">
    <div>
      <h3>{{ request.patient }}</h3>
      <p>{{ request.hospital }}</p>
    </div>
    <div class="request-meta">
      <strong>{{ request.bloodGroup }}</strong>
      <span>{{ request.units }} units</span>
      <StatusBadge :status="request.status" />
    </div>
    <div class="request-actions">
      <button
        type="button"
        class="dashboard-button primary"
        @click="emit('accept', request.id)"
      >
        Accept
      </button>
      <button
        type="button"
        class="dashboard-button"
        @click="emit('remove', request.id)"
      >
        Remove
      </button>
    </div>
  </article>
</template>
