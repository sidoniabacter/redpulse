<script setup>
import "../../css/dashboard.css";
import DashboardShell from "../components/DashboardShell.vue";
import RequestCard from "../components/RequestCard.vue";
import {
  acceptRequest,
  removeRequest,
  requests,
} from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
document.title = "Donor dashboard | RedPulse";
</script>

<template>
  <DashboardShell
    eyebrow="Donor dashboard"
    title="Matched blood requests"
    role="Donor"
  >
    <section v-if="requests.length" class="request-grid">
      <RequestCard
        v-for="request of requests"
        :key="request.id"
        :request="request"
        @accept="acceptRequest"
        @remove="removeRequest"
      />
    </section>
    <p v-else class="empty-state">
      No matched requests are available.
    </p>
  </DashboardShell>
</template>
