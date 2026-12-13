<script setup>
import StatusBadge from "./StatusBadge.vue";

defineProps({
  requests: { type: Array, required: true },
  total: { type: Number, required: true },
});

const emit = defineEmits(["close", "remove"]);
</script>

<template>
  <div>
    <p class="table-counter">
      Showing {{ requests.length }} of {{ total }} requests
    </p>
    <table v-if="requests.length" class="request-table">
      <thead>
        <tr>
          <th>Patient</th>
          <th>Group</th>
          <th>Hospital</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="request of requests" :key="request.id">
          <td>{{ request.patient }}</td>
          <td>{{ request.bloodGroup }}</td>
          <td>{{ request.hospital }}</td>
          <td><StatusBadge :status="request.status" /></td>
          <td>
            <button
              type="button"
              class="table-action"
              @click="emit('close', request.id)"
            >
              Close
            </button>
            <button
              type="button"
              class="table-action"
              @click="emit('remove', request.id)"
            >
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else class="empty-state">
      No requests match the filter.
    </p>
  </div>
</template>
