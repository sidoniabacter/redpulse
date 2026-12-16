// Logica de validare și de trimitere a formularului de autentificare
import { getLanguage, translate } from "../src/lib/language.js";

// Datele de autentificare demonstrative publice. Sunt valori de prototip
// verificate în JavaScript pe partea de client, nu o autentificare reală.
const DEMO_PASSWORD = "GiveLife2026";
// Conturile demonstrative acceptate ca valoare a câmpului de e-mail, pe rol.
const DEMO_ACCOUNTS = [
  { role: "Donator", email: "donor@redpulse.test" },
  { role: "Pacient", email: "pacient@redpulse.test" },
  { role: "Apartinator", email: "apartinator@redpulse.test" },
];

// Leagă comportamentul formularului de autentificare de elementele pe care
// le afișează LoginView din Vue. Apelată din hook-ul onMounted al
// vizualizării; routerul poate remonta vizualizarea fără o reîncărcare a
// paginii, deci legarea trebuie să fie repetabilă.
export function initLoginForm() {
  // Id-urile exacte ale elementelor de care se leagă acest script;
  // componentele Vue le afișează (vezi decizia "js/login.js stays outside
  // Vue").
  const loginForm = document.querySelector("#login-form");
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
  // schimbă eticheta butonului. Adica dacă utilizatorul dă click pe butonul de toggle,
  //  nota cu datele demonstrative se va deschide sau se va închide și textul butonului
  // se va schimba corespunzător.
  demoToggle.addEventListener("click", () => {
    const isExpanded = demoToggle.getAttribute("aria-expanded") === "true";
    demoToggle.setAttribute("aria-expanded", String(!isExpanded));
    demoToggle.textContent = t(
      isExpanded ? "form.demoToggle" : "form.hideDemoToggle",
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

  // Validează formularul, apoi verifică datele față de conturile
  // demonstrative; o potrivire duce la pagina de bun venit, orice altceva
  // afișează mesajul de eroare.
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

    // Adresă de e-mail malformată.
    if (emailInput.validity.typeMismatch) {
      showFieldError(emailInput, emailError, t("form.emailInvalid"));
      return;
    }

    // Parolă lipsă.
    if (!passwordInput.value) {
      showFieldError(passwordInput, passwordError, t("form.passwordMissing"));
      return;
    }

    // Caută contul demonstrativ după e-mail (fără diferență de majuscule).
    const demoAccount = DEMO_ACCOUNTS.find(
      (account) => account.email === email.toLowerCase(),
    );

    // Pereche de date demonstrative corectă: autentificare prin navigarea
    // la pagina de bun venit.
    if (demoAccount && passwordInput.value === DEMO_PASSWORD) {
      window.location.hash = "#/home";
      return;
    }

    // E-mail sau parolă greșită: un singur mesaj general, fără indicii
    // despre ce a eșuat.
    formMessage.textContent = t("form.credentialsInvalid");
    formMessage.hidden = false;
    passwordInput.focus();
  });
}
