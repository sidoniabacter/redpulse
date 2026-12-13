import { ref } from "vue";

export const requests = ref([
  {
    id: 1,
    patient: "Ana Popescu",
    bloodGroup: "A+",
    hospital: "Spitalul Municipal",
    units: 2,
    status: "Open",
  },
  {
    id: 2,
    patient: "Mihai Ionescu",
    bloodGroup: "0-",
    hospital: "Institutul Clinic",
    units: 3,
    status: "Matched",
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
