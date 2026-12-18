import { ref } from "vue";

// Stoc reactiv pentru cererile de sânge, partajat de fiecare panou (donator,
// pacient, aparținător, administrator) prin aceeași instanță de modul Vue.
// Toate mutațiile sunt salvate în localStorage sub REQUESTS_STORAGE_KEY, ca
// starea demonstrativă să supraviețuiască unei reîncărcări a paginii;
// datele salvate înlocuiesc setul demonstrativ la încărcare. Acesta este un
// stoc demonstrativ local, în browser: cererile nu sunt partajate între
// vizitatori sau dispozitive (ar fi nevoie de un server).

const REQUESTS_STORAGE_KEY = "redpulse_requests";

// O cerere care are nevoie de cel puțin atâtea unități este urgentă.
export const URGENT_UNITS_THRESHOLD = 2;

// Adevărat când numărul de unități al cererii atinge pragul de urgență;
// folosit la creare și la fiecare editare, ca insigna de urgență să
// urmărească unitățile.
export function isUrgentUnits(units) {
  return Number(units) >= URGENT_UNITS_THRESHOLD;
}

// Momentele de timp ale setului demonstrativ sunt relative la încărcarea
// paginii, ca ordinea inițială a listei să corespundă etichetelor
// „updated" („2 hours ago", „yesterday").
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

// Citește lista salvată din localStorage; revine la setul demonstrativ
// când nimic nu este salvat, datele sunt incorecte sau stocarea nu este
// disponibilă.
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

// Lista unică reactivă a cererilor. Fiecare panou importă acest ref, deci
// o mutație aici se reflectă peste tot în aceeași sesiune.
export const requests = ref(loadRequests());

// Timpul ultimei activități, folosit pentru sortarea cererilor de la cele
// mai noi. Cererile stocate înainte de introducerea momentelor de timp
// revin la 0 și păstrează ordinea după id.
export function requestRecency(request) {
  return request.updatedAt ?? request.createdAt ?? 0;
}

// Id-ul pe care îl primește următoarea cerere creată; derivat din lista
// încărcată, ca id-urile să crească și între reîncărcări, fără să se
// suprapună cu id-urile din setul demonstrativ.
let nextRequestId =
  requests.value.reduce((max, request) => Math.max(max, request.id || 0), 0) +
  1;

// Scrie lista curentă înapoi în localStorage; o scriere eșuată lasă starea
// din memorie intactă și doar consemnează eroarea.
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

// Creează o cerere la începutul listei (cele mai noi primele) și pune
// ambele momente de timp; apelanții trimit câmpurile completate de
// utilizator prin `request`.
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

// Elimină o cerere de peste tot (cardurile donatorului, lista pacientului,
// tabelul de administrare).
export function removeRequest(id) {
  requests.value = requests.value.filter((request) => request.id !== id);
  saveRequests();
}

// Acțiunea donatorului: marchează cererea ca Potrivită.
export function acceptRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Matched";
    request.updatedAt = Date.now();
    saveRequests();
  }
}

// Acțiunea pacientului/aparținătorului: marchează cererea ca Închisă.
// Cererile închise rămân în stoc pentru ca administratorul să le păstreze
// ca istoric; paginile de rol le filtrează.
export function closeRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Closed";
    request.updatedAt = Date.now();
    saveRequests();
  }
}

// Acțiunea „Publică din nou”: readuce o cerere Închisă la starea Deschisă
// și îi reîmprospătează momentul de activitate, ca să reapară în listele
// de rol și la donatori.
export function reopenRequest(id) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    request.status = "Open";
    request.updatedAt = Date.now();
    saveRequests();
  }
}

// Aplică modificări arbitrare de câmpuri (dialogul de editare) și
// actualizează updatedAt, ca cererea să revină sus în listele ordonate
// după ultima activitate.
export function updateRequest(id, changes) {
  const request = requests.value.find((item) => item.id === id);
  if (request) {
    Object.assign(request, changes);
    request.updatedAt = Date.now();
    saveRequests();
  }
}
