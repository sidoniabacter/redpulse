<script setup>
// Moderarea cererilor de către admin (#/admin-requests): un filtru de
// stare peste stocul partajat plus RequestTable, care transmite aici
// clicurile Închide/Șterge. Spre deosebire de paginile de rol, adminul
// vede și cererile Închise — ele sunt istoricul moderării.
import "../../css/dashboard.css";
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import RequestTable from "../components/RequestTable.vue";
import { clearAuth } from "../lib/app-config.js";
import { closeRequest, removeRequest, requests } from "../lib/request-store.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();
const filter = ref("All");
// Păstrează rândurile tabelului sincronizate cu filtrul de stare selectat.
const filteredRequests = computed(() =>
  filter.value === "All"
    ? requests.value
    : requests.value.filter((request) => request.status === filter.value),
);

// Actualizează titlul browserului când se schimbă limba selectată.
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
            // Afișează opțiunea "Toate stările" tradusă.
            <option value="Open">{{ t("status.Open") }}</option>
            // Afișează opțiunea "Deschis" tradusă.
            <option value="Matched">{{ t("status.Matched") }}</option>
            // Afișează opțiunea "Potrivit" tradusă.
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
