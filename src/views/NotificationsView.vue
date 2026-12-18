<script setup>
// Pagina de notificări filtrată pe rol (#/donor/notifications,
// #/patient/notifications, #/relative/notifications, #/admin/notifications).
// Citește și persistă starea în notification-store.js și permite deschiderea
// rutei asociate fiecărei notificări.
import { computed, ref, watchEffect } from "vue";
import { useRouter } from "vue-router";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";
import {
  markAllNotificationsRead,
  markNotificationRead,
  notificationsForRole,
} from "../lib/notification-store.js";

const props = defineProps({
  // "donator", "pacient", "apartinator" sau "admin".
  role: { type: String, required: true },
});

const { t } = useLanguage();
const router = useRouter();
const roleNotifications = notificationsForRole(() => props.role);
const filter = ref("all");

const unreadCount = computed(
  () => roleNotifications.value.filter((item) => !item.read).length,
);

const visibleNotifications = computed(() =>
  filter.value === "all"
    ? roleNotifications.value
    : roleNotifications.value.filter((item) => !item.read),
);

function markRead(item) {
  markNotificationRead(item.id);
}

function markAllRead() {
  markAllNotificationsRead(props.role);
}

function openNotification(item) {
  markNotificationRead(item.id);
  if (item.route) {
    router.push(item.route);
  }
}

watchEffect(() => {
  document.title = t("title.notifications");
});
</script>

<template>
  <AppDashboardShell :role="props.role" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("dashboard.notifications") }}</h1>
      <p>{{ t(`role.${props.role}`) }} · {{ t("dashboard.notificationsSubtitle") }}</p>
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
      <button
        v-if="unreadCount > 0"
        type="button"
        class="mockup-button"
        @click="markAllRead"
      >
        {{ t("dashboard.markAllRead") }}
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
          <p>{{ t(item.detailKey, item.detailParams || {}) }}</p>
        </div>
        <div class="notifications-item-actions">
          <button
            v-if="item.route"
            type="button"
            class="mockup-button"
            @click="openNotification(item)"
          >
            {{ t("dashboard.openRelated") }}
          </button>
          <button
            v-if="!item.read"
            type="button"
            class="mockup-button"
            @click="markRead(item)"
          >
            {{ t("dashboard.markRead") }}
          </button>
        </div>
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
