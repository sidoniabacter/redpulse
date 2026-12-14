import { ref } from "vue";

const REQUESTS_STORAGE_KEY = "redpulse_requests";

// A request needing this many units or more is urgent.
export const URGENT_UNITS_THRESHOLD = 2;

export function isUrgentUnits(units) {
  return Number(units) >= URGENT_UNITS_THRESHOLD;
}

const demoRequests = [
  {
    id: 1,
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
  requests.value.unshift({
    id: nextRequestId++,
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
    saveRequests();
  }
}

export function closeRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Closed";
    saveRequests();
  }
}

export function updateRequest(id, changes) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    Object.assign(request, changes);
    saveRequests();
  }
}
