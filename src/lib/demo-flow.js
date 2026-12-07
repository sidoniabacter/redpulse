// Client-side handoff between the sign-up/recovery forms and their success
// pages. The prototype has no server: the form page stores the typed e-mail
// in sessionStorage and the success page reads it back for display only.
// Both fall back to the mockup address when opened directly.

export const SIGNUP_EMAIL_KEY = "redpulse_signup_email";
export const RECOVERY_EMAIL_KEY = "redpulse_recovery_email";

export const FALLBACK_EMAIL = "nume@exemplu.ro";

// Stores the e-mail typed on a form page; failures (storage unavailable)
// leave the success page on its fallback text.
export function saveDemoEmail(key, email) {
  try {
    window.sessionStorage.setItem(key, email);
  } catch {
    // sessionStorage unavailable: the prototype keeps working without it.
  }
}

// Reads the e-mail handed over by a form page; returns the mockup fallback
// when nothing was stored or storage is unavailable.
export function readDemoEmail(key) {
  try {
    return window.sessionStorage.getItem(key) || FALLBACK_EMAIL;
  } catch {
    return FALLBACK_EMAIL;
  }
}
