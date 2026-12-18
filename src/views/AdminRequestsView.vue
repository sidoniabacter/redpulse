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

// Cererea aflată în dialogul de confirmare al închiderii; null = ascuns.
const pendingCloseId = ref(null);
const pendingClose = computed(() =>
  requests.value.find((request) => request.id === pendingCloseId.value) ??
  null,
);

function requestClose(id) {
  pendingCloseId.value = id;
}

function cancelClose() {
  pendingCloseId.value = null;
}

// Abia confirmarea din dialog aplică închiderea în stocul partajat.
function confirmClose() {
  if (pendingCloseId.value !== null) {
    closeRequest(pendingCloseId.value);
  }
  pendingCloseId.value = null;
}

// Codul afișat în dialog, în forma din machetă (#REQ-1).
const pendingCloseCode = computed(() =>
  pendingClose.value ? `#REQ-${pendingClose.value.id}` : "",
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
            <option value="Open">{{ t("status.Open") }}</option>
            <option value="Matched">{{ t("status.Matched") }}</option>
            <option value="Fulfilled">{{ t("status.Fulfilled") }}</option>
            <option value="Closed">{{ t("status.Closed") }}</option>
          </select>
        </label>
        <RequestTable
          :requests="filteredRequests"
          :total="requests.length"
          @close="requestClose"
          @remove="removeRequest"
        />
      </section>

      <div
        v-if="pendingClose"
        class="admin-confirm"
        role="dialog"
        aria-modal="true"
        :aria-label="
          t('adminRequests.closeConfirmTitle', { code: pendingCloseCode })
        "
      >
        <p class="admin-confirm-title">
          {{ t("adminRequests.closeConfirmTitle", { code: pendingCloseCode }) }}
        </p>
        <p>
          {{
            t("adminRequests.closeConfirmDetail", {
              group: pendingClose.bloodGroup,
              city: pendingClose.hospital,
            })
          }}
        </p>
        <p>{{ t("adminRequests.closeConfirmDonors") }}</p>
        <p>{{ t("adminRequests.closeConfirmPatient") }}</p>
        <div class="admin-confirm-actions">
          <button
            type="button"
            class="mockup-button primary"
            @click="confirmClose"
          >
            {{ t("adminRequests.closeConfirmApply") }}
          </button>
          <button type="button" class="mockup-button" @click="cancelClose">
            {{ t("adminRequests.closeConfirmCancel") }}
          </button>
        </div>
      </div>
    </div>
  </AppDashboardShell>
</template>
