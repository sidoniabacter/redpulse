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

// Shown on both sign-in pages to make the browser-only prototype explicit.
export const DEMO_LOGIN_NOTICE =
  "Demo prototype only. Sign-in is simulated in this browser; " +
  "no credentials are sent to a server. Do not enter a real password.";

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
