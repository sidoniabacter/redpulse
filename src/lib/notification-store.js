import { computed, ref, unref } from "vue";

// Shared role-scoped notification store persisted in localStorage.
// Each notification targets a specific role ("donator", "pacient",
// "apartinator", or "admin") so donor screens only show donor-relevant alerts
// and patient/relative screens only show patient/relative alerts.

const NOTIFICATIONS_STORAGE_KEY = "redpulse_notifications";

const defaultNotifications = [
  // Donor notifications
  {
    id: 1,
    targetRole: "donator",
    titleKey: "dashboard.notifDonorNewTitle",
    detailKey: "dashboard.notifDonorNewDetail",
    detailParams: { group: "A+", hospital: "Spitalul Județean" },
    route: "/donor/requests/1",
    read: false,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: 2,
    targetRole: "donator",
    titleKey: "dashboard.notifDonorUrgentTitle",
    detailKey: "dashboard.notifDonorUrgentDetail",
    detailParams: { group: "0-", hospital: "Spitalul Municipal" },
    route: "/donor/requests/2",
    read: false,
    createdAt: Date.now() - 5 * 60 * 60 * 1000,
  },
  {
    id: 3,
    targetRole: "donator",
    titleKey: "dashboard.notifDonorCenterTitle",
    detailKey: "dashboard.notifDonorCenterDetail",
    detailParams: {},
    route: "/donor/centers",
    read: true,
    createdAt: Date.now() - 24 * 60 * 60 * 1000,
  },
  // Patient notifications
  {
    id: 4,
    targetRole: "pacient",
    titleKey: "dashboard.notifSeenTitle",
    detailKey: "dashboard.notifSeenDetail",
    detailParams: {},
    route: "/patient/requests",
    read: false,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: 5,
    targetRole: "pacient",
    titleKey: "dashboard.notifCenterGuideTitle",
    detailKey: "dashboard.notifCenterGuideDetail",
    detailParams: {},
    route: "/patient/requests",
    read: false,
    createdAt: Date.now() - 4 * 60 * 60 * 1000,
  },
  {
    id: 6,
    targetRole: "pacient",
    titleKey: "dashboard.notifUpdatedTitle",
    detailKey: "dashboard.notifUpdatedDetail",
    detailParams: {},
    route: "/patient/requests",
    read: true,
    createdAt: Date.now() - 24 * 60 * 60 * 1000,
  },
  // Relative notifications
  {
    id: 7,
    targetRole: "apartinator",
    titleKey: "dashboard.notifSeenTitle",
    detailKey: "dashboard.notifSeenDetail",
    detailParams: {},
    route: "/relative/requests",
    read: false,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: 8,
    targetRole: "apartinator",
    titleKey: "dashboard.notifCenterGuideTitle",
    detailKey: "dashboard.notifCenterGuideDetail",
    detailParams: {},
    route: "/relative/requests",
    read: false,
    createdAt: Date.now() - 4 * 60 * 60 * 1000,
  },
  {
    id: 9,
    targetRole: "apartinator",
    titleKey: "dashboard.notifUpdatedTitle",
    detailKey: "dashboard.notifUpdatedDetail",
    detailParams: {},
    route: "/relative/requests",
    read: true,
    createdAt: Date.now() - 24 * 60 * 60 * 1000,
  },
  // Admin notifications
  {
    id: 10,
    targetRole: "admin",
    titleKey: "dashboard.notifAdminOpenTitle",
    detailKey: "dashboard.notifAdminOpenDetail",
    detailParams: {},
    route: "/admin-requests",
    read: false,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: 11,
    targetRole: "admin",
    titleKey: "dashboard.notifAdminSystemTitle",
    detailKey: "dashboard.notifAdminSystemDetail",
    detailParams: {},
    route: "/admin-home",
    read: true,
    createdAt: Date.now() - 24 * 60 * 60 * 1000,
  },
];

function loadNotifications() {
  try {
    const saved = window.localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    if (!saved) {
      return defaultNotifications.map((item) => ({ ...item }));
    }
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed)
      ? parsed
      : defaultNotifications.map((item) => ({ ...item }));
  } catch (error) {
    console.error("Could not read saved notifications.", error);
    return defaultNotifications.map((item) => ({ ...item }));
  }
}

export const notifications = ref(loadNotifications());

let nextNotificationId =
  notifications.value.reduce((max, item) => Math.max(max, item.id || 0), 0) +
  1;

function saveNotifications() {
  try {
    window.localStorage.setItem(
      NOTIFICATIONS_STORAGE_KEY,
      JSON.stringify(notifications.value),
    );
  } catch (error) {
    console.error("Could not save notifications.", error);
  }
}

/**
 * Returns notifications for a single role, newest first.
 */
export function notificationsForRole(role) {
  return computed(() => {
    const target = typeof role === "function" ? role() : unref(role);
    return notifications.value
      .filter((item) => item.targetRole === target)
      .slice()
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0) || b.id - a.id);
  });
}

/**
 * Returns reactive unread count for a given role.
 */
export function unreadCountForRole(role) {
  return computed(() => {
    const target = typeof role === "function" ? role() : unref(role);
    return notifications.value.filter(
      (item) => item.targetRole === target && !item.read,
    ).length;
  });
}

/**
 * Pushes a new unread notification for one or more target roles.
 */
export function pushNotification({
  targetRole,
  titleKey,
  detailKey,
  detailParams = {},
  route = "",
}) {
  const roles = Array.isArray(targetRole) ? targetRole : [targetRole];
  const now = Date.now();
  for (const role of roles) {
    notifications.value.unshift({
      id: nextNotificationId++,
      targetRole: role,
      titleKey,
      detailKey,
      detailParams,
      route,
      read: false,
      createdAt: now,
    });
  }
  saveNotifications();
}

export function markNotificationRead(id) {
  const item = notifications.value.find((entry) => entry.id === id);
  if (item && !item.read) {
    item.read = true;
    saveNotifications();
  }
}

export function markAllNotificationsRead(role) {
  let changed = false;
  for (const item of notifications.value) {
    if (item.targetRole === role && !item.read) {
      item.read = true;
      changed = true;
    }
  }
  if (changed) {
    saveNotifications();
  }
}
