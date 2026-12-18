<script setup>
// Pagina de notificări (#/donor/notifications, #/patient/notifications,
// #/relative/notifications), potrivită machetei „Notificări”. Conținutul
// este demonstrativ, ținut doar în componentă: filtrele Toate/Necitite
// și acțiunea „Marchează ca citit” trăiesc în sesiunea paginii și nu
// sunt salvate sau trimise nicăieri.
import { computed, reactive, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const props = defineProps({
  // "donator", "pacient" sau "apartinator"; alege învelișul corect.
  role: { type: String, required: true },
});

const { t } = useLanguage();

// Notificările demonstrative din machetă; „read” pornește ca în machetă
// (o parte sunt necitite) și se schimbă doar în această sesiune.
const notifications = reactive([
  { id: 1, titleKey: "dashboard.notifSeenTitle", detailKey: "dashboard.notifSeenDetail", read: false },
  { id: 2, titleKey: "dashboard.notifInterestTitle", detailKey: "dashboard.notifInterestDetail", read: false },
  { id: 3, titleKey: "dashboard.notifUpdatedTitle", detailKey: "dashboard.notifUpdatedDetail", read: true },
]);

// „Toate” sau „necitite”, ca în machetă.
const filter = ref("all");

const visibleNotifications = computed(() =>
  filter.value === "all"
    ? notifications
    : notifications.filter((item) => !item.read),
);

// Marchează o notificare ca citită; nu se salvează nicăieri.
function markRead(item) {
  item.read = true;
}

watchEffect(() => {
  document.title = t("title.notifications");
});
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.notifications") }}</h1>
      <p>{{ t("dashboard.notificationsSubtitle") }}</p>
    </header>

    <div class="notifications-filter" role="group">
      <button
        type="button"
        class="mockup-button"
        :class="{ primary: filter === 'all' }"
        @click="filter = 'all'"
      >
        {{ t("dashboard.filterAll") }}
      </button>
      <button
        type="button"
        class="mockup-button"
        :class="{ primary: filter === 'unread' }"
        @click="filter = 'unread'"
      >
        {{ t("dashboard.filterUnread") }}
      </button>
    </div>

    <div class="notifications-list">
      <article
        v-for="item of visibleNotifications"
        :key="item.id"
        class="notifications-item"
        :class="{ 'notifications-item-read': item.read }"
      >
        <div>
          <h2>{{ t(item.titleKey) }}</h2>
          <p>{{ t(item.detailKey) }}</p>
        </div>
        <button
          v-if="!item.read"
          type="button"
          class="mockup-button"
          @click="markRead(item)"
        >
          {{ t("dashboard.markRead") }}
        </button>
      </article>

      <div v-if="visibleNotifications.length === 0" class="mockup-empty-state">
        <p>{{ t("dashboard.noUnread") }}</p>
        <p class="notifications-empty-hint">
          {{ t("dashboard.noUnreadHint") }}
        </p>
      </div>
    </div>
  </AppDashboardShell>
</template>
