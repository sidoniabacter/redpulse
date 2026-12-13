<!-- Prototype landing page shown after the administrator signs in. -->

<script setup>
import "../../css/admin-home.css";
import "../../css/dashboard.css";
import { computed, ref } from "vue";
import DashboardShell from "../components/DashboardShell.vue";
import RequestTable from "../components/RequestTable.vue";
import {
  closeRequest,
  removeRequest,
  requests,
} from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const filter = ref("All");
const filteredRequests = computed(() =>
  filter.value === "All"
    ? requests.value
    : requests.value.filter(
        (request) => request.status === filter.value,
      ),
);
document.title = "Admin requests | RedPulse";
</script>

<template>
  <DashboardShell
    :eyebrow="t('admin.welcomeEyebrow')"
    :title="t('adminHome.cardTitle')"
    :role="t('role.admin')"
  >
    <section class="admin-panel">
      <label class="filter-control">
        Filter by status
        <select v-model="filter">
          <option>All</option>
          <option>Open</option>
          <option>Matched</option>
          <option>Closed</option>
        </select>
      </label>
      <RequestTable
        :requests="filteredRequests"
        :total="requests.length"
        @close="closeRequest"
        @remove="removeRequest"
      />
      <RouterLink class="login-button home-button" to="/login">
        Return to public login
      </RouterLink>
    </section>
  </DashboardShell>
</template>
