import { ref } from "vue";

// Reactive store for blood requests, shared by every dashboard (donor,
// patient, relative, admin) through the same Vue module instance. All
// mutations are persisted to localStorage under REQUESTS_STORAGE_KEY, so
// the demo state survives a page reload; saved data replaces the demo
// seed on load. This is a browser-local demo store: requests are not
// shared between visitors or devices (that would need a server).

const REQUESTS_STORAGE_KEY = "redpulse_requests";

// A request needing this many units or more is urgent.
export const URGENT_UNITS_THRESHOLD = 2;

// True when a request's unit count reaches the urgent threshold; used at
// creation and on every edit so the urgent badge follows the units.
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

// Reads the persisted list from localStorage; falls back to the demo seed
// when nothing is saved, the data is malformed, or storage is unavailable.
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

// The single reactive request list. Every dashboard imports this ref, so a
// mutation here is reflected everywhere in the same session.
export const requests = ref(loadRequests());

// Last-activity time used to sort requests newest first. Requests stored
// before timestamps existed fall back to 0 and keep id order.
export function requestRecency(request) {
  return request.updatedAt ?? request.createdAt ?? 0;
}

// Id the next created request receives; derived from the loaded list so
// ids keep increasing across reloads instead of colliding with seed ids.
let nextRequestId =
  requests.value.reduce((max, request) => Math.max(max, request.id || 0), 0) +
  1;

// Writes the current list back to localStorage; a failed write leaves the
// in-memory state intact and only logs the error.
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

// Creates a request at the top of the list (newest first) and stamps both
// timestamps; callers pass the user-entered fields via `request`.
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

// Removes a request everywhere (donor cards, patient list, admin table).
export function removeRequest(id) {
  requests.value = requests.value.filter((request) => request.id !== id);
  saveRequests();
}

// Donor action: marks a request as Matched.
export function acceptRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Matched";
    request.updatedAt = Date.now();
    saveRequests();
  }
}

// Patient/relative action: marks a request Closed. Closed requests stay in
// the store so the admin keeps them as history; the role views filter them
// out.
export function closeRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Closed";
    request.updatedAt = Date.now();
    saveRequests();
  }
}

// Applies arbitrary field changes (the edit dialog) and bumps updatedAt so
// the request resurfaces at the top of the last-activity-ordered lists.
export function updateRequest(id, changes) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    Object.assign(request, changes);
    request.updatedAt = Date.now();
    saveRequests();
  }
}
