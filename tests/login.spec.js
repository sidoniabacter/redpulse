const { expect, test } = require("@playwright/test");

let browserErrors;

// Pregătește limba engleză și înregistrează erorile din browser.
test.beforeEach(async ({ page }) => {
  browserErrors = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      browserErrors.push(message.text());
    }
  });
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem("redpulse_language", "en");
  });
  await page.goto("/#\/login");
});

// Orice eroare de pagină sau consolă are ca rezultat testul eșuat.
test.afterEach(() => {
  expect(browserErrors).toEqual([]);
});

// Verificări pentru pagina publică, limbă și navigarea după rol.
test("opens the public landing page at root and loads page icons", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(#\/)?$/);
  await expect(
    page.getByRole("heading", {
      name: "Every drop can make a difference.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Continue as a donor/ }),
  ).toHaveAttribute("href", "#/login?role=donator");
  await expect(
    page.getByRole("link", { name: /Continue as a patient/ }),
  ).toHaveAttribute("href", "#/login?role=pacient");
  await expect(
    page.getByRole("link", { name: /Continue as a relative/ }),
  ).toHaveAttribute("href", "#/login?role=apartinator");
  await expect(
    page.getByRole("link", { name: "Admin sign in" }),
  ).toHaveAttribute("href", "#/admin-login");
  await expect(page.locator("#language-select")).toHaveValue("en");

  await page.goto("/#\/login");
  await expect(
    page.getByRole("heading", { name: "Sign in to your account" }),
  ).toBeVisible();
  await expect(page.locator(".login-description")).toHaveText(
    "Enter your details to continue.",
  );
  await expect(page.locator(".login-notice")).toContainText(
    "Demo prototype only",
  );
  await expect(page.locator(".login-notice")).toContainText(
    "no credentials are sent to a server",
  );

  const icon = page.locator(".brand .bi-heart-pulse");

  await expect(icon).toBeVisible();
  await expect(icon).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect
    .poll(() =>
      icon.evaluate((element) =>
        getComputedStyle(element, "::before").fontFamily,
      ),
    )
    .toContain("bootstrap-icons");

  await page.goto("/#\/home");
  await expect(page.locator(".brand .bi-heart-pulse")).toHaveCSS(
    "color",
    "rgb(255, 255, 255)",
  );
  await expect(
    page.getByRole("heading", { name: "Welcome to RedPulse" }),
  ).toBeVisible();
});

test("language selection persists and translates every project page", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.removeItem("redpulse_language");
  });
  await page.reload();

  const languageSelect = page.locator("#language-select");
  await expect(languageSelect).toHaveValue("ro");
  await expect(
    page.getByRole("heading", {
      name: "Fiecare picătură poate face diferența.",
    }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "ro");

  const romanianPages = [
    ["#/login", "Autentifică-te în cont"],
    ["#/home", "Bun venit la RedPulse"],
    ["#/donor", "Următoarea ta donație începe aici"],
    ["#/donor/requests", "Cereri potrivite pentru tine"],
    ["#/patient", "Cererea ta, pe scurt"],
    ["#/patient/requests", "Cererea mea"],
    ["#/relative", "Cererea pacientului, pe scurt"],
    ["#/relative/requests", "Cererea mea"],
    ["#/admin-login", "Autentificare ca administrator"],
    ["#/admin-home", "Panou administrator"],
    ["#/admin-requests", "Gestionarea cererilor"],
    ["#/signup", "Creează un cont"],
    ["#/signup-success", "Cont creat"],
    ["#/recovery", "Resetează parola"],
    ["#/recovery-sent", "Resetează parola"],
  ];

  const protectedRole = {
    "#/donor": "donator",
    "#/donor/requests": "donator",
    "#/patient": "pacient",
    "#/patient/requests": "pacient",
    "#/relative": "apartinator",
    "#/relative/requests": "apartinator",
    "#/admin-requests": "admin",
  };

  for (const [path, heading] of romanianPages) {
    await page.evaluate((role) => {
      if (role) {
        sessionStorage.setItem("redpulse_auth", role);
      } else {
        sessionStorage.removeItem("redpulse_auth");
      }
    }, protectedRole[path]);
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", "ro");
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }

  await page.goto("/");
  await languageSelect.selectOption("en");
  await expect(
    page.getByRole("heading", {
      name: "Every drop can make a difference.",
    }),
  ).toBeVisible();
  await expect(page).toHaveTitle("RedPulse | Give blood. Give life.");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  const pages = [
    ["#/login", "Sign in to your account"],
    ["#/home", "Welcome to RedPulse"],
    ["#/donor", "Your next donation starts here"],
    ["#/donor/requests", "Matched requests for you"],
    ["#/patient", "Your request, at a glance"],
    ["#/patient/requests", "My request"],
    ["#/relative", "The patient's request, at a glance"],
    ["#/relative/requests", "My request"],
    ["#/admin-login", "Sign in as administrator"],
    ["#/admin-home", "Admin dashboard"],
    ["#/admin-requests", "Manage requests"],
    ["#/signup", "Create an account"],
    ["#/signup-success", "Account created"],
    ["#/recovery", "Reset your password"],
    ["#/recovery-sent", "Reset your password"],
  ];

  for (const [path, heading] of pages) {
    await page.evaluate((role) => {
      if (role) {
        sessionStorage.setItem("redpulse_auth", role);
      } else {
        sessionStorage.removeItem("redpulse_auth");
      }
    }, protectedRole[path]);
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }

  await page.goto("/");
  await expect(languageSelect).toHaveValue("en");
  await languageSelect.selectOption("ro");
  await expect(page).toHaveTitle("RedPulse | Donează sânge. Oferă viață.");
  await page.goto("/#\/login");
  await page.locator("#login-form").evaluate((form) => form.requestSubmit());
  await expect(page.locator("#email-error")).toHaveText(
    "Introdu adresa de e-mail.",
  );
});

// Verificări pentru adaptarea interfeței pe ecranul mic.
test("the language selector fits the landing page on a 320px screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");

  await expect(page.locator("#language-select")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Admin sign in" }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    )
    .toBe(true);
});

test("role buttons preselect the matching login role", async ({ page }) => {
  const roleButtons = [
    { label: /Continue as a donor/, role: "donator" },
    { label: /Continue as a patient/, role: "pacient" },
    { label: /Continue as a relative/, role: "apartinator" },
  ];

  for (const { label, role } of roleButtons) {
    await page.goto("/");
    await page.getByRole("link", { name: label }).click();

    await expect(page).toHaveURL(new RegExp(`#/login\\?role=${role}$`));
    await expect(page.locator("#role")).toHaveValue(role);
  }
});

// Verificări pentru activarea butonului și validarea formularului.
test("enables Login only when both fields contain text", async ({ page }) => {
  const email = page.getByLabel("E-mail address");
  const password = page.getByLabel("Password");
  const loginButton = page.getByRole("button", { name: "Login" });

  await expect(loginButton).toBeDisabled();
  await email.fill("donor@redpulse.test");
  await expect(loginButton).toBeDisabled();
  await password.fill("GiveLife2026");
  await expect(loginButton).toBeEnabled();
  await email.fill("");
  await expect(loginButton).toBeDisabled();
  await email.fill("donor@redpulse.test");
  await password.fill("");
  await expect(loginButton).toBeDisabled();
});

test("shows an inline error when the e-mail is missing", async ({ page }) => {
  await page.locator("#login-form").evaluate((form) => form.requestSubmit());

  await expect(page.locator("#email-error")).toHaveText(
    "Please enter your e-mail address.",
  );
  await expect(page.locator("#email")).toHaveAttribute("aria-invalid", "true");
});

test("shows an inline error when the password is missing", async ({ page }) => {
  await page.getByLabel("E-mail address").fill("donor@redpulse.test");
  await page.locator("#login-form").evaluate((form) => form.requestSubmit());

  await expect(page.locator("#password-error")).toHaveText(
    "Please enter your password.",
  );
  await expect(page.locator("#password")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});

test("clears inline validation errors when the affected field is edited", async ({
  page,
}) => {
  const email = page.getByLabel("E-mail address");
  const password = page.getByLabel("Password");
  const form = page.locator("#login-form");

  await form.evaluate((element) => element.requestSubmit());
  await expect(page.locator("#email-error")).toBeVisible();
  await email.fill("donor@redpulse.test");
  await expect(page.locator("#email-error")).toBeHidden();
  await expect(email).not.toHaveAttribute("aria-invalid", "true");

  await form.evaluate((element) => element.requestSubmit());
  await expect(page.locator("#password-error")).toBeVisible();
  await password.fill("GiveLife2026");
  await expect(page.locator("#password-error")).toBeHidden();
  await expect(password).not.toHaveAttribute("aria-invalid", "true");
});

test("rejects malformed e-mail addresses inline", async ({ page }) => {
  await page.getByLabel("E-mail address").fill("not-an-email");
  await page.getByLabel("Password").fill("some-password");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.locator("#email-error")).toHaveText(
    "Enter a valid e-mail address, such as name@example.com.",
  );
  await expect(page.locator("#email")).toHaveAttribute("aria-invalid", "true");
  await expect(page).toHaveURL(/#\/login$/);
});

test("shows and clears the incorrect-credentials message while staying on login", async ({
  page,
}) => {
  await page.getByLabel("E-mail address").fill("someone@example.com");
  await page.getByLabel("Password").fill("incorrect");
  await page.getByRole("button", { name: "Login" }).click();

  const message = page.getByRole("alert");
  await expect(message).toHaveText(
    "The e-mail address or password is incorrect.",
  );
  await expect(page).toHaveURL(/#\/login$/);

  await page.getByLabel("E-mail address").fill("another@example.com");
  await expect(message).toBeHidden();
  await page.getByLabel("Password").fill("still-incorrect");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(message).toBeVisible();
  await page.getByLabel("Password").fill("edited-password");
  await expect(message).toBeHidden();
});

test("signs in as a donor and returns to login from the dashboard", async ({
  page,
}) => {
  await page.getByLabel("E-mail address").fill("DONOR@RedPulse.Test");
  await page.getByLabel("Password").fill("GiveLife2026");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/#\/donor$/);
  await expect(
    page.getByRole("heading", { name: "Your next donation starts here" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/#\/login$/);
  await expect(
    page.getByRole("heading", { name: "Sign in to your account" }),
  ).toBeVisible();
  await page.goto("/#/donor");
  await expect(page).toHaveURL(/#\/login$/);
});

test("routes patient and relative logins to their matching dashboards", async ({
  page,
}) => {
  for (const { email, role, route, heading } of [
    {
      email: "pacient@redpulse.test",
      role: "pacient",
      route: "patient",
      heading: "Your request, at a glance",
    },
    {
      email: "APARTINATOR@RedPulse.Test",
      role: "apartinator",
      route: "relative",
      heading: "The patient's request, at a glance",
    },
  ]) {
    await page.goto("/#\/login");
    await page.locator("#role").selectOption(role);
    await page.getByLabel("E-mail address").fill(email);
    await page.getByLabel("Password").fill("GiveLife2026");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL(new RegExp(`#\\/${route}$`));
    await expect(
      page.getByRole("heading", { name: heading }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Sign out" }).click();
    await expect(page).toHaveURL(/#\/login$/);
  }
});

test("sends users to the selected role dashboard after signing in", async ({
  page,
}) => {
  await page.goto("/#\/login");
  await page.getByRole("combobox", { name: "Login role" }).selectOption({
    label: "Patient",
  });
  await page.getByLabel("E-mail address").fill("donor@redpulse.test");
  await page.getByLabel("Password").fill("GiveLife2026");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/#\/patient$/);
  await expect(
    page.getByRole("heading", { name: "Your request, at a glance" }),
  ).toBeVisible();
  await expect(page.locator(".mockup-profile")).toContainText(
    "Patient · Profile",
  );
});

test("reveals and hides the demo account details", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "Show demo account" });
  const details = page.locator("#demo-details");

  await expect(details).toBeHidden();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(details).toBeVisible();
  await expect(details).toContainText("donor@redpulse.test");
  await expect(details).toContainText("GiveLife2026");
  await expect(
    page.getByRole("button", { name: "Hide demo account" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Hide demo account" }).click();
  await expect(details).toBeHidden();
  await expect(
    page.getByRole("button", { name: "Show demo account" }),
  ).toHaveAttribute("aria-expanded", "false");
});

test("toggles password visibility without changing its value", async ({
  page,
}) => {
  const password = page.getByLabel("Password");
  const toggle = page.locator("#password-toggle");
  const value = "secret-password";

  await password.fill(value);
  await expect(password).toHaveAttribute("type", "password");
  await toggle.click();
  await expect(password).toHaveAttribute("type", "text");
  await expect(password).toHaveValue(value);
  await expect(toggle).toHaveText("Hide password");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.click();
  await expect(password).toHaveAttribute("type", "password");
  await expect(password).toHaveValue(value);
  await expect(toggle).toHaveText("Show password");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});
