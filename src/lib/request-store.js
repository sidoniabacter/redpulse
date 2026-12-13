import { ref } from "vue";

export const requests = ref([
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
]);

let nextRequestId = 4;

export function addRequest(request) {
  requests.value.unshift({
    id: nextRequestId++,
    ...request,
  });
}

export function removeRequest(id) {
  requests.value = requests.value.filter((request) => request.id !== id);
}

export function acceptRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Matched";
  }
}

export function closeRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Closed";
  }
}

export function updateRequest(id, changes) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    Object.assign(request, changes);
  }
}
