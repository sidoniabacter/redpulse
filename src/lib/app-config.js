// Shared prototype constants and helpers. One place to change labels or
// the storage key; every page that shows or saves the role reads this.

// Human-readable label per role, kept in the same order as the login
// role select's options.
export const ROLE_LABELS = {
  donator: "Donator",
  pacient: "Pacient",
  apartinator: "Apartinator",
};

// Key under which the chosen role is remembered between pages.
export const STORAGE_KEY = "redpulse_role";
export const AUTH_STORAGE_KEY = "redpulse_auth";

// Reads the saved role from localStorage; returns null if none was saved
// or if localStorage is unavailable.
export function getSavedRole() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // localStorage unavailable: the prototype keeps working without it.
    return null;
  }
}

// Persists the chosen role to localStorage; unknown roles are ignored.
export function saveRole(role) {
  if (!ROLE_LABELS[role]) return;

  try {
    window.localStorage.setItem(STORAGE_KEY, role);
  } catch {
    // localStorage unavailable: the prototype keeps working without it.
  }
}

export function setAuth(role) {
  saveRole(role);
  try {
    window.sessionStorage.setItem(AUTH_STORAGE_KEY, role);
  } catch {
    // The prototype keeps working when browser storage is unavailable.
  }
}

export function setAdminAuth() {
  try {
    window.sessionStorage.setItem(AUTH_STORAGE_KEY, "admin");
  } catch {
    // The prototype keeps working when browser storage is unavailable.
  }
}

export function getAuth() {
  try {
    return window.sessionStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function clearAuth() {
  try {
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // The prototype keeps working when browser storage is unavailable.
  }
}
