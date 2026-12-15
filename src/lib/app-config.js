// Constante și funcții ajutătoare partajate de prototip. Un singur loc
// pentru schimbarea etichetelor sau a cheii de stocare; fiecare pagină
// care afișează sau salvează rolul citește de aici.

// Etichetă lizibilă pentru fiecare rol, în aceeași ordine ca opțiunile
// din selectorul de rol al paginii de autentificare.
export const ROLE_LABELS = {
  donator: "Donator",
  pacient: "Pacient",
  apartinator: "Apartinator",
};

// Cheia sub care rolul ales este reținut între pagini.
export const STORAGE_KEY = "redpulse_role";
export const AUTH_STORAGE_KEY = "redpulse_auth";

// Citește rolul salvat din localStorage; întoarce null dacă nimic nu a
// fost salvat sau dacă localStorage nu este disponibil.
export function getSavedRole() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // localStorage indisponibil: prototipul funcționează și fără el.
    return null;
  }
}

// Salvează rolul ales în localStorage; rolurile necunoscute sunt ignorate.
export function saveRole(role) {
  if (!ROLE_LABELS[role]) return;

  try {
    window.localStorage.setItem(STORAGE_KEY, role);
  } catch {
    // localStorage indisponibil: prototipul funcționează și fără el.
  }
}

// Salvează rolul autentificat în ambele stocuri: localStorage păstrează
// rolul între vizite (autentificarea demonstrativă îl preselectează),
// sessionStorage marchează sesiunea curentă ca autentificată pentru un
// rol anume.
export function setAuth(role) {
  saveRole(role);
  try {
    window.sessionStorage.setItem(AUTH_STORAGE_KEY, role);
  } catch {
    // Prototipul funcționează și când stocarea browserului nu este disponibilă.
  }
}

// Marchează sesiunea curentă ca administrator; autentificarea
// demonstrativă de admin nu are un rol de preselectat, deci se scrie
// doar în sessionStorage.
export function setAdminAuth() {
  try {
    window.sessionStorage.setItem(AUTH_STORAGE_KEY, "admin");
  } catch {
    // Prototipul funcționează și când stocarea browserului nu este disponibilă.
  }
}

// Citește rolul autentificat al sesiunii curente; null înseamnă că
// vizitatorul nu s-a autentificat în această sesiune.
export function getAuth() {
  try {
    return window.sessionStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

// Încheie sesiunea curentă. Rolul salvat în localStorage este păstrat
// în mod intenționat: este o preselectare de confort, nu o evidență de
// autentificare.
export function clearAuth() {
  try {
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Prototipul funcționează și când stocarea browserului nu este disponibilă.
  }
}
