// Transfer pe partea de client între formularele de creare cont/resetare
// și paginile lor de succes. Prototipul nu are server: pagina cu formular
// salvează e-mailul introdus în sessionStorage, iar pagina de succes îl
// citește înapoi, doar pentru afișare. Ambele revin la adresa din machete
// când sunt deschise direct.

export const SIGNUP_EMAIL_KEY = "redpulse_signup_email";
export const RECOVERY_EMAIL_KEY = "redpulse_recovery_email";

export const FALLBACK_EMAIL = "nume@exemplu.ro";

// Salvează e-mailul introdus pe pagina cu formular; eșecurile (stocare
// indisponibilă) lasă pagina de succes pe textul ei alternativ.
export function saveDemoEmail(key, email) {
  try {
    window.sessionStorage.setItem(key, email);
  } catch {
    // sessionStorage indisponibil: prototipul funcționează și fără el.
  }
}

// Citește e-mailul primit de la pagina cu formular; întoarce adresa
// alternativă din machete când nimic nu a fost salvat sau stocarea nu
// este disponibilă.
export function readDemoEmail(key) {
  try {
    return window.sessionStorage.getItem(key) || FALLBACK_EMAIL;
  } catch {
    return FALLBACK_EMAIL;
  }
}
