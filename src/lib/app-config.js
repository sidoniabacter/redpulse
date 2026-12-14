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

// Stores the signed-in role in both storages: localStorage keeps the role
// across visits (the demo login preselects it), sessionStorage marks the
// current session as authenticated for a specific role.
export function setAuth(role) {
  saveRole(role);
  try {
    window.sessionStorage.setItem(AUTH_STORAGE_KEY, role);
  } catch {
    // The prototype keeps working when browser storage is unavailable.
  }
}

// Marks the current session as admin; the admin demo login has no role
// prefill to save, so only sessionStorage is touched.
export function setAdminAuth() {
  try {
    window.sessionStorage.setItem(AUTH_STORAGE_KEY, "admin");
  } catch {
    // The prototype keeps working when browser storage is unavailable.
  }
}

// Reads the authenticated role for the current session; null means the
// visitor has not signed in during this session.
export function getAuth() {
  try {
    return window.sessionStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

// Ends the current session. The saved role in localStorage is kept on
// purpose: it is a convenience prefill, not an authentication record.
export function clearAuth() {
  try {
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // The prototype keeps working when browser storage is unavailable.
  }
}
