<script setup>
import "../../css/dashboard.css";
import { computed, ref } from "vue";
import DashboardShell from "../components/DashboardShell.vue";
import RequestForm from "../components/RequestForm.vue";
import StatusBadge from "../components/StatusBadge.vue";
import {
  addRequest,
  removeRequest,
  requests,
} from "../lib/request-store.js";

const showDetails = ref(true);
const patientRequests = computed(() =>
  requests.value.filter((request) => request.status !== "Closed"),
);
document.title = "Patient dashboard | RedPulse";
</script>

<template>
  <DashboardShell
    eyebrow="Patient dashboard"
    title="Create and follow a blood request"
    role="Patient"
  >
    <button
      type="button"
      class="dashboard-button"
      @click="showDetails = !showDetails"
    >
      {{ showDetails ? "Hide request form" : "Show request form" }}
    </button>
    <div v-show="showDetails" class="patient-grid">
      <RequestForm @create="addRequest" />
      <section class="request-panel">
        <h2>Current requests</h2>
        <article
          v-for="request of patientRequests"
          :key="request.id"
          class="patient-request"
        >
          <div>
            <strong>{{ request.patient }}</strong>
            <span>{{ request.hospital }} · {{ request.units }} units</span>
          </div>
          <StatusBadge :status="request.status" />
          <button
            type="button"
            class="table-action"
            @click="removeRequest(request.id)"
          >
            Remove
          </button>
        </article>
        <p v-if="patientRequests.length === 0" class="empty-state">
          No current requests.
        </p>
      </section>
    </div>
  </DashboardShell>
</template>
