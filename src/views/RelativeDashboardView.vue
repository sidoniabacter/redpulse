<script setup>
import "../../css/dashboard.css";
import DashboardShell from "../components/DashboardShell.vue";
import StatusBadge from "../components/StatusBadge.vue";
import { removeRequest, requests } from "../lib/request-store.js";
document.title = "Relative dashboard | RedPulse";
</script>

<template>
  <DashboardShell
    eyebrow="Relative dashboard"
    title="Support a patient's request"
    role="Relative"
  >
    <section v-if="requests.length" class="request-grid">
      <article
        v-for="request of requests"
        :key="request.id"
        class="request-card"
      >
        <div>
          <h3>{{ request.patient }}</h3>
          <p>{{ request.hospital }}</p>
        </div>
        <div class="request-meta">
          <strong>{{ request.bloodGroup }}</strong>
          <span>{{ request.units }} units</span>
          <StatusBadge :status="request.status" />
        </div>
        <button
          type="button"
          class="dashboard-button"
          @click="removeRequest(request.id)"
        >
          Remove
        </button>
      </article>
    </section>
    <p v-else class="empty-state">
      No requests are available to manage.
    </p>
  </DashboardShell>
</template>
