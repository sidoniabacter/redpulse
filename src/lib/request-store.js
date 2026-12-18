import { ref } from "vue";
import { pushNotification } from "./notification-store.js";

// Shared reactive blood-request store persisted in localStorage.
// Mutations (create, edit, publish draft, seen, interested/match, fulfill,
// close, reopen, delete) sync across Donor, Patient, Relative, and Admin
// dashboards and emit role-scoped notifications.
//
// Pledge tracking: each entry in `responses` is a pledge with
// { id, bloodGroup, city, donorName, units, center, plannedDate,
//   status ("pledged" | "withdrawn" | "completed"), createdAt }.
// Status flips to "Matched" only when pledged units >= needed units;
// withdrawing a pledge below the need returns status to "Open".

const REQUESTS_STORAGE_KEY = "redpulse_requests";

// Requests needing at least two units are automatically urgent.
export const URGENT_UNITS_THRESHOLD = 2;

export function isUrgentUnits(units) {
  return Number(units) >= URGENT_UNITS_THRESHOLD;
}

const seedBaseTime = Date.now();
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

const demoRequests = [
  {
    id: 1,
    createdAt: seedBaseTime - 2 * HOUR_MS,
    updatedAt: seedBaseTime - 2 * HOUR_MS,
    patient: "A.M.",
    bloodGroup: "A+",
    hospital: "Spitalul Județean",
    city: "Cluj-Napoca",
    units: 2,
    status: "Open",
    distanceKm: 3.2,
    urgent: true,
    updated: "2 hours ago",
    neededBy: "2026-12-28",
    component: "wholeBlood",
    seenCount: 2,
    donorSeen: false,
    donorInterested: false,
    responses: [],
  },
  {
    id: 2,
    createdAt: seedBaseTime - 26 * HOUR_MS,
    updatedAt: seedBaseTime - 26 * HOUR_MS,
    patient: "M.D.",
    bloodGroup: "0-",
    hospital: "Spitalul Municipal",
    city: "Cluj-Napoca",
    units: 1,
    status: "Open",
    distanceKm: 8,
    urgent: false,
    updated: "yesterday",
    neededBy: "2026-12-30",
    note: "A similar request was already marked as seen.",
    component: "wholeBlood",
    seenCount: 1,
    donorSeen: false,
    donorInterested: false,
    responses: [],
  },
  {
    id: 3,
    createdAt: seedBaseTime - 3 * DAY_MS,
    updatedAt: seedBaseTime - 3 * DAY_MS,
    patient: "Elena Dumitru",
    bloodGroup: "B+",
    hospital: "Spitalul Județean",
    city: "Cluj-Napoca",
    units: 1,
    status: "Closed",
    component: "wholeBlood",
    seenCount: 2,
    donorSeen: false,
    donorInterested: false,
    responses: [],
  },
];

function loadRequests() {
  try {
    const saved = window.localStorage.getItem(REQUESTS_STORAGE_KEY);
    if (!saved) {
      return demoRequests.map((item) => ({ ...item, responses: [] }));
    }
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed)
      ? parsed
      : demoRequests.map((item) => ({ ...item, responses: [] }));
  } catch (error) {
    console.error("Could not read the saved requests.", error);
    return demoRequests.map((item) => ({ ...item, responses: [] }));
  }
}

export const requests = ref(loadRequests());

export function requestRecency(request) {
  return request.updatedAt ?? request.createdAt ?? 0;
}

/**
 * Returns true if an active request's neededBy date is strictly before today.
 */
export function isRequestExpired(request) {
  if (!request?.neededBy) return false;
  if (request.status === "Closed" || request.status === "Fulfilled") {
    return false;
  }
  const target = new Date(`${request.neededBy}T23:59:59`);
  if (Number.isNaN(target.getTime())) return false;
  return target.getTime() < Date.now();
}

/** Sum units from pledges with status "pledged" or "completed". */
export function pledgedUnits(request) {
  const pledges = Array.isArray(request?.responses) ? request.responses : [];
  return pledges.reduce(
    (sum, pledge) =>
      sum + (pledge.status === "pledged" || pledge.status === "completed"
        ? Number(pledge.units || 0)
        : 0),
    0,
  );
}

/** Units still needed after counting active pledges. */
export function remainingUnits(request) {
  if (!request) return 0;
  return Math.max(0, Number(request.units || 0) - pledgedUnits(request));
}

/** Returns only active (non-withdrawn) pledges for a request. */
export function getPledges(request) {
  const pledges = Array.isArray(request?.responses) ? request.responses : [];
  return pledges.filter((pledge) => pledge.status !== "withdrawn");
}

/** Recompute request status from pledged vs needed units. */
export function recomputeMatchStatus(request) {
  if (!request || request.status === "Closed" || request.status === "Fulfilled")
    return;
  const needed = Number(request.units || 0);
  const pledged = pledgedUnits(request);
  if (needed > 0 && pledged >= needed) {
    request.status = "Matched";
  } else if (request.status === "Matched" && pledged < needed) {
    request.status = "Open";
  }
}

let nextRequestId =
  requests.value.reduce((max, request) => Math.max(max, request.id || 0), 0) +
  1;

function saveRequests() {
  try {
    window.localStorage.setItem(
      REQUESTS_STORAGE_KEY,
      JSON.stringify(requests.value),
    );
  } catch (error) {
    console.error("Could not save the requests.", error);
  }
}

function ownerTargets(request) {
  if (request.createdBy === "apartinator") return ["apartinator"];
  if (request.createdBy === "pacient") return ["pacient"];
  return ["pacient", "apartinator"];
}

export function addRequest(request) {
  const timestamp = Date.now();
  const entry = {
    id: nextRequestId++,
    createdAt: timestamp,
    updatedAt: timestamp,
    seenCount: 0,
    donorSeen: false,
    donorInterested: false,
    responses: [],
    ...request,
    component: request.component ?? "wholeBlood",
    urgent:
      request.urgent ??
      (isUrgentUnits(request.units) || request.urgencyLevel === "high"),
  };
  requests.value.unshift(entry);
  saveRequests();

  if (entry.status === "Open") {
    pushNotification({
      targetRole: ["donator", "admin"],
      titleKey: "dashboard.notifDonorNewTitle",
      detailKey: "dashboard.notifDonorNewDetail",
      detailParams: { group: entry.bloodGroup, hospital: entry.hospital },
      route: `/donor/requests/${entry.id}`,
    });
  }
}

export function publishDraft(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request && request.status === "Draft") {
    request.status = "Open";
    request.updatedAt = Date.now();
    request.updated = "just now";
    saveRequests();
    pushNotification({
      targetRole: ["donator", "admin"],
      titleKey: "dashboard.notifDonorNewTitle",
      detailKey: "dashboard.notifDonorNewDetail",
      detailParams: { group: request.bloodGroup, hospital: request.hospital },
      route: `/donor/requests/${request.id}`,
    });
  }
}

export function removeRequest(id) {
  requests.value = requests.value.filter((request) => request.id !== id);
  saveRequests();
}

export function markRequestSeen(id) {
  const request = requests.value.find((item) => item.id === id);
  if (!request) return;
  if (!request.donorSeen) {
    request.donorSeen = true;
    request.seenCount = (request.seenCount ?? 0) + 1;
    saveRequests();
    pushNotification({
      targetRole: ownerTargets(request),
      titleKey: "dashboard.notifSeenTitle",
      detailKey: "dashboard.notifDynamicDetail",
      detailParams: {
        group: request.bloodGroup,
        hospital: request.hospital,
      },
      route: "/patient/requests",
    });
  }
}

export function acceptRequest(id, donorInfo = {}) {
  const request = requests.value.find((item) => item.id === id);
  if (!request) return;

  if (!request.donorSeen) {
    request.donorSeen = true;
    request.seenCount = (request.seenCount ?? 0) + 1;
  }

  const alreadyInterested = Boolean(request.donorInterested);
  request.donorInterested = true;
  if (!Array.isArray(request.responses)) {
    request.responses = [];
  }
  if (!alreadyInterested) {
    request.responses.unshift({
      id: Date.now(),
      bloodGroup: donorInfo.bloodGroup || request.bloodGroup,
      city: donorInfo.city || request.city || "Cluj-Napoca",
      donorName: donorInfo.name || "",
      units: Number(donorInfo.units || 1),
      center: donorInfo.center || "",
      plannedDate: donorInfo.plannedDate || "",
      status: "pledged",
      createdAt: Date.now(),
    });
  }
  recomputeMatchStatus(request);
  request.updatedAt = Date.now();
  request.updated = "just now";
  saveRequests();

  if (!alreadyInterested) {
    pushNotification({
      targetRole: ownerTargets(request),
      titleKey: "dashboard.notifInterestTitle",
      detailKey: "dashboard.notifDynamicDetail",
      detailParams: {
        group: request.bloodGroup,
        hospital: request.hospital,
      },
      route: "/patient/requests",
    });
    pushNotification({
      targetRole: "admin",
      titleKey: "dashboard.notifAdminMatchedTitle",
      detailKey: "dashboard.notifDynamicDetail",
      detailParams: {
        group: request.bloodGroup,
        hospital: request.hospital,
      },
      route: "/admin-requests",
    });
    pushNotification({
      targetRole: "donator",
      titleKey: "dashboard.notifDonorResponseSavedTitle",
      detailKey: "dashboard.notifDynamicDetail",
      detailParams: {
        group: request.bloodGroup,
        hospital: request.hospital,
      },
      route: `/donor/requests/${request.id}`,
    });
  }
}

/** Update fields on an existing pledge (units, center, planned date). */
export function updatePledge(requestId, pledgeId, changes) {
  const request = requests.value.find((item) => item.id === requestId);
  if (!request || !Array.isArray(request.responses)) return;
  const pledge = request.responses.find((item) => item.id === pledgeId);
  if (!pledge || pledge.status === "withdrawn") return;
  Object.assign(pledge, changes);
  recomputeMatchStatus(request);
  request.updatedAt = Date.now();
  saveRequests();
}

/** Withdraw a pledge, returning its units to the pool. */
export function withdrawPledge(requestId, pledgeId) {
  const request = requests.value.find((item) => item.id === requestId);
  if (!request || !Array.isArray(request.responses)) return;
  const pledge = request.responses.find((item) => item.id === pledgeId);
  if (!pledge || pledge.status === "withdrawn") return;
  pledge.status = "withdrawn";
  recomputeMatchStatus(request);
  request.updatedAt = Date.now();
  saveRequests();
  pushNotification({
    targetRole: ownerTargets(request),
    titleKey: "dashboard.notifInterestTitle",
    detailKey: "dashboard.notifDynamicDetail",
    detailParams: {
      group: request.bloodGroup,
      hospital: request.hospital,
    },
    route: "/patient/requests",
  });
}

/** Mark a pledge as completed (donation done). */
export function completePledge(requestId, pledgeId) {
  const request = requests.value.find((item) => item.id === requestId);
  if (!request || !Array.isArray(request.responses)) return;
  const pledge = request.responses.find((item) => item.id === pledgeId);
  if (!pledge || pledge.status === "withdrawn") return;
  pledge.status = "completed";
  recomputeMatchStatus(request);
  request.updatedAt = Date.now();
  saveRequests();
  pushNotification({
    targetRole: [...ownerTargets(request), "admin"],
    titleKey: "dashboard.notifFulfilledTitle",
    detailKey: "dashboard.notifDynamicDetail",
    detailParams: {
      group: request.bloodGroup,
      hospital: request.hospital,
    },
    route: "/admin-requests",
  });
}

export function fulfillRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Fulfilled";
    request.updatedAt = Date.now();
    saveRequests();
    pushNotification({
      targetRole: [...ownerTargets(request), "admin"],
      titleKey: "dashboard.notifFulfilledTitle",
      detailKey: "dashboard.notifDynamicDetail",
      detailParams: {
        group: request.bloodGroup,
        hospital: request.hospital,
      },
      route: "/admin-requests",
    });
  }
}

export function closeRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Closed";
    request.updatedAt = Date.now();
    saveRequests();
    pushNotification({
      targetRole: ownerTargets(request),
      titleKey: "dashboard.notifClosedTitle",
      detailKey: "dashboard.notifDynamicDetail",
      detailParams: {
        group: request.bloodGroup,
        hospital: request.hospital,
      },
      route: "/patient/requests",
    });
  }
}

export function reopenRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Open";
    request.updatedAt = Date.now();
    saveRequests();
  }
}

export function updateRequest(id, changes) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    Object.assign(request, changes);
    request.updatedAt = Date.now();
    saveRequests();
  }
}
