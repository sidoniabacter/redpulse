// Oglindește js/login.js (ținut separat intenționat, ca scriptul donatorului,
// cunoscut ca funcțional, să rămână o copie distinctă). Verificare
// demonstrativă, doar pe client, doar pentru prototip.
import { getLanguage, translate } from "../src/lib/language.js";

// Datele demonstrative publice ale administratorului. Valori de prototip
// verificate în JavaScript pe partea de client, nu o autentificare reală.
const ADMIN_ACCOUNT = {
  email: "admin@redpulse.test",
  password: "StaffArea2026",
};

// Leagă comportamentul formularului de autentificare admin de elementele
// pe care le afișează AdminView din Vue. Apelată din hook-ul onMounted al
// vizualizării; routerul poate remonta vizualizarea fără o reîncărcare a
// paginii, deci legarea trebuie să fie repetabilă.
export function initAdminForm() {
  // Id-urile exacte ale elementelor de care se leagă acest script;
  // componentele Vue le afișează (vezi decizia "js/login.js stays outside
  // Vue").
  const loginForm = document.querySelector("#admin-login-form");
  const emailInput = document.querySelector("#email");
  const passwordInput = document.querySelector("#password");
  const emailError = document.querySelector("#email-error");
  const passwordError = document.querySelector("#password-error");
  const passwordToggle = document.querySelector("#password-toggle");
  const loginButton = document.querySelector("#login-button");
  const formMessage = document.querySelector("#form-message");
  const demoToggle = document.querySelector("#demo-toggle");
  const demoDetails = document.querySelector("#demo-details");
  const t = (key) => translate(key, getLanguage());

  // Păstrează butonul de autentificare dezactivat până când ambele câmpuri
  // conțin text.
  function updateLoginButton() {
    loginButton.disabled = !emailInput.value.trim() || !passwordInput.value;
  }

  // Șterge starea de eroare a unui câmp: demarchează câmpul și ascunde mesajul.
  function clearFieldError(input, error) {
    input.removeAttribute("aria-invalid");
    error.textContent = "";
    error.hidden = true;
  }

  // Marchează un câmp ca invalid, îi afișează mesajul și mută focusul pe el.
  function showFieldError(input, error, message) {
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
    error.hidden = false;
    input.focus();
  }

  // Ascunde mesajul general al formularului, afișat pentru date greșite.
  function clearCredentialError() {
    formMessage.textContent = "";
    formMessage.hidden = true;
  }

  // Comută nota cu datele demonstrative între deschis și închis și
  // schimbă eticheta butonului.
  demoToggle.addEventListener("click", () => {
    const isExpanded = demoToggle.getAttribute("aria-expanded") === "true";
    demoToggle.setAttribute("aria-expanded", String(!isExpanded));
    demoToggle.textContent = t(
      isExpanded ? "form.adminDemoToggle" : "form.hideAdminDemoToggle",
    );
    demoDetails.hidden = isExpanded;
  });

  // Comută câmpul de parolă între "text" și "password" și schimbă
  // eticheta butonului; valoarea introdusă nu se schimbă niciodată.
  passwordToggle.addEventListener("click", () => {
    const isVisible = passwordInput.type === "text";
    passwordInput.type = isVisible ? "password" : "text";
    passwordToggle.setAttribute("aria-pressed", String(!isVisible));
    passwordToggle.textContent = t(
      isVisible ? "form.showPassword" : "form.hidePassword",
    );
  });

  // La fiecare tastă: șterge erorile învechite, ca să dispară în timp ce
  // utilizatorul editează, apoi reîmprospătează starea dezactivată a
  // butonului de autentificare.
  loginForm.addEventListener("input", (event) => {
    if (event.target === emailInput) {
      clearFieldError(emailInput, emailError);
    } else if (event.target === passwordInput) {
      clearFieldError(passwordInput, passwordError);
    }
    clearCredentialError();
    updateLoginButton();
  });

  // Validează formularul, apoi verifică datele față de contul de
  // administrator; o potrivire duce la pagina adminului, orice altceva
  // afișează eroarea.
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFieldError(emailInput, emailError);
    clearFieldError(passwordInput, passwordError);
    clearCredentialError();

    const email = emailInput.value.trim();

    // E-mail lipsă.
    if (!email) {
      showFieldError(emailInput, emailError, t("form.emailMissing"));
      return;
    }

    // Adresă de e-mail malformată. Adica nu respectă sintaxa de e-mail (ex. lipsă @ sau domeniu).
    if (emailInput.validity.typeMismatch) {
      showFieldError(emailInput, emailError, t("form.emailInvalid"));
      return;
    }

    // Parolă lipsă.
    if (!passwordInput.value) {
      showFieldError(passwordInput, passwordError, t("form.passwordMissing"));
      return;
    }

    // Pereche de date de administrator corectă: navigare la pagina adminului.
    if (
      email.toLowerCase() === ADMIN_ACCOUNT.email &&
      passwordInput.value === ADMIN_ACCOUNT.password
    ) {
      window.location.hash = "#/admin-home";
      return;
    }

    // E-mail sau parolă greșită: un singur mesaj general, fără indicii
    // despre ce a eșuat.
    formMessage.textContent = t("form.credentialsInvalid");
    formMessage.hidden = false;
    passwordInput.focus();
  });
}
