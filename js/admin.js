// Mirrors js/login.js (kept separate on purpose so the known-good donor
// login script stays a distinct copy). Prototype-only, client-side demo check.
import { getLanguage, translate } from "../src/lib/language.js";

// The public demo admin credentials. Prototype values checked in
// client-side JavaScript, not real authentication.
const ADMIN_ACCOUNT = {
  email: "admin@redpulse.test",
  password: "StaffArea2026",
};

// Binds the admin login form behavior to the elements the Vue AdminView
// renders. Called from the view's onMounted hook; the router may remount
// the view without a page reload, so the binding must be repeatable.
export function initAdminForm() {
  // The exact element IDs this script binds to; the Vue components render
  // them (see the decision "js/login.js stays outside Vue").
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

  // Keeps the Login button disabled until both fields contain text.
  function updateLoginButton() {
    loginButton.disabled = !emailInput.value.trim() || !passwordInput.value;
  }

  // Removes a single field's error state: unmarks the input and hides the message.
  function clearFieldError(input, error) {
    input.removeAttribute("aria-invalid");
    error.textContent = "";
    error.hidden = true;
  }

  // Marks a single field invalid, shows its message, and moves focus to it.
  function showFieldError(input, error, message) {
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
    error.hidden = false;
    input.focus();
  }

  // Hides the general form message shown for wrong credentials.
  function clearCredentialError() {
    formMessage.textContent = "";
    formMessage.hidden = true;
  }

  // Toggles the demo-credentials note open/closed and swaps the button label.
  demoToggle.addEventListener("click", () => {
    const isExpanded = demoToggle.getAttribute("aria-expanded") === "true";
    demoToggle.setAttribute("aria-expanded", String(!isExpanded));
    demoToggle.textContent = t(
      isExpanded ? "form.adminDemoToggle" : "form.hideAdminDemoToggle",
    );
    demoDetails.hidden = isExpanded;
  });

  // Toggles the password input between "text" and "password" and swaps the
  // button label; the value itself is never changed.
  passwordToggle.addEventListener("click", () => {
    const isVisible = passwordInput.type === "text";
    passwordInput.type = isVisible ? "password" : "text";
    passwordToggle.setAttribute("aria-pressed", String(!isVisible));
    passwordToggle.textContent = t(
      isVisible ? "form.showPassword" : "form.hidePassword",
    );
  });

  // On every keystroke: clear the stale errors so they disappear as the user
  // edits, then refresh the Login button's disabled state.
  loginForm.addEventListener("input", (event) => {
    if (event.target === emailInput) {
      clearFieldError(emailInput, emailError);
    } else if (event.target === passwordInput) {
      clearFieldError(passwordInput, passwordError);
    }
    clearCredentialError();
    updateLoginButton();
  });

  // Validates the form, then checks the credentials against the admin account;
  // a match redirects to the admin home page, anything else shows the error.
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFieldError(emailInput, emailError);
    clearFieldError(passwordInput, passwordError);
    clearCredentialError();

    const email = emailInput.value.trim();

    // Missing e-mail.
    if (!email) {
      showFieldError(emailInput, emailError, t("form.emailMissing"));
      return;
    }

    // Malformed e-mail address.
    if (emailInput.validity.typeMismatch) {
      showFieldError(
        emailInput,
        emailError,
        t("form.emailInvalid"),
      );
      return;
    }

    // Missing password.
    if (!passwordInput.value) {
      showFieldError(passwordInput, passwordError, t("form.passwordMissing"));
      return;
    }

    // Correct admin credential pair: navigate to the admin home page.
    if (
      email.toLowerCase() === ADMIN_ACCOUNT.email &&
      passwordInput.value === ADMIN_ACCOUNT.password
    ) {
      window.location.hash = "#/admin-home";
      return;
    }

    // Wrong e-mail or password: one general message, no hint which part failed.
    formMessage.textContent = t("form.credentialsInvalid");
    formMessage.hidden = false;
    passwordInput.focus();
  });
}
