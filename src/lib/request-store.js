import { ref } from "vue";

const REQUESTS_STORAGE_KEY = "redpulse_requests";

// A request needing this many units or more is urgent.
export const URGENT_UNITS_THRESHOLD = 2;

export function isUrgentUnits(units) {
  return Number(units) >= URGENT_UNITS_THRESHOLD;
}

// Demo seed timestamps are relative to the page load so the initial list
// order matches the "updated" labels ("2 hours ago", "yesterday").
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
    units: 2,
    status: "Open",
    distanceKm: 3.2,
    urgent: true,
    updated: "2 hours ago",
  },
  {
    id: 2,
    createdAt: seedBaseTime - 26 * HOUR_MS,
    updatedAt: seedBaseTime - 26 * HOUR_MS,
    patient: "M.D.",
    bloodGroup: "0-",
    hospital: "Spitalul Municipal",
    units: 1,
    status: "Open",
    distanceKm: 8,
    urgent: false,
    updated: "yesterday",
    note: "A similar request was already marked as seen.",
  },
  {
    id: 3,
    createdAt: seedBaseTime - 3 * DAY_MS,
    updatedAt: seedBaseTime - 3 * DAY_MS,
    patient: "Elena Dumitru",
    bloodGroup: "B+",
    hospital: "Spitalul Județean",
    units: 1,
    status: "Closed",
  },
];

function loadRequests() {
  try {
    const saved = window.localStorage.getItem(REQUESTS_STORAGE_KEY);
    if (!saved) {
      return demoRequests;
    }
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : demoRequests;
  } catch (error) {
    console.error("Could not read the saved requests.", error);
    return demoRequests;
  }
}

export const requests = ref(loadRequests());

// Last-activity time used to sort requests newest first. Requests stored
// before timestamps existed fall back to 0 and keep id order.
export function requestRecency(request) {
  return request.updatedAt ?? request.createdAt ?? 0;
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

export function addRequest(request) {
  const timestamp = Date.now();
  requests.value.unshift({
    id: nextRequestId++,
    createdAt: timestamp,
    updatedAt: timestamp,
    ...request,
  });
  saveRequests();
}

export function removeRequest(id) {
  requests.value = requests.value.filter((request) => request.id !== id);
  saveRequests();
}

export function acceptRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Matched";
    request.updatedAt = Date.now();
    saveRequests();
  }
}

export function closeRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Closed";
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
