<script setup>
// Admin request moderation (#/admin-requests): a status filter over the
// shared store plus the RequestTable, which reports Close/Delete back
// here. Unlike the role views, the admin also sees Closed requests —
// they are the moderation history.
import "../../css/dashboard.css";
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import RequestTable from "../components/RequestTable.vue";
import { clearAuth } from "../lib/app-config.js";
import {
  closeRequest,
  removeRequest,
  requests,
} from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const filter = ref("All");
// Keeps the table rows in sync with the selected status filter.
const filteredRequests = computed(() =>
  filter.value === "All"
    ? requests.value
    : requests.value.filter(
        (request) => request.status === filter.value,
      ),
);

// Updates the browser title when the selected language changes.
watchEffect(() => {
  document.title = t("adminRequests.pageTitle");
});
</script>

<template>
  <AppDashboardShell role="admin" @sign-out="clearAuth">
    <div class="admin-requests-page">
      <header class="mockup-page-heading">
        <h1>{{ t("adminRequests.title") }}</h1>
        <p>{{ t("adminRequests.subtitle") }}</p>
      </header>

      <section class="admin-panel">
        <label class="filter-control">
          {{ t("adminRequests.filterLabel") }}
          <select v-model="filter">
            <option value="All">{{ t("adminRequests.allStatuses") }}</option>
            <option value="Open">{{ t("status.Open") }}</option>
            <option value="Matched">{{ t("status.Matched") }}</option>
            <option value="Closed">{{ t("status.Closed") }}</option>
          </select>
        </label>
        <RequestTable
          :requests="filteredRequests"
          :total="requests.length"
          @close="closeRequest"
          @remove="removeRequest"
        />
      </section>
    </div>
  </AppDashboardShell>
</template>
