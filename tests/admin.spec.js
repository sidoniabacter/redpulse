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
});

// Orice eroare de pagină sau consolă are ca rezultat testul eșuat.
test.afterEach(() => {
  expect(browserErrors).toEqual([]);
});

// Verificări pentru legătura dintre autentificarea publică și cea de administrator.
test("the donor login links to admin and keeps its own role dropdown", async ({
  page,
}) => {
  await page.goto("/#\/login");
  await expect(page).toHaveURL(/#\/login$/);

  const roleSelect = page.locator("#role");

  await expect(roleSelect).toBeVisible();
  await expect(
    roleSelect.getByRole("option", { name: "Donor" }),
  ).toHaveCount(1);
  await expect(
    roleSelect.getByRole("option", { name: "Patient" }),
  ).toHaveCount(1);
  await expect(
    roleSelect.getByRole("option", { name: "Relative" }),
  ).toHaveCount(1);
  await expect(
    roleSelect.getByRole("option", { name: /admin/i }),
  ).toHaveCount(0);

  const adminLink = page.getByRole("link", { name: "Sign in as admin" });

  await expect(adminLink).toBeVisible();
  await expect(adminLink).toHaveAttribute("href", "#/admin-login");
});

// Verificări pentru câmpurile, validarea și contul demonstrativ de administrator.
test("the admin link opens the admin login with labeled fields", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Admin sign in" }).click();

  await expect(page).toHaveURL(/#\/admin-login$/);
  await expect(
    page.getByRole("heading", { name: "Sign in as administrator" }),
  ).toBeVisible();

  const email = page.getByLabel("E-mail address");
  const password = page.getByLabel("Password");
  const loginButton = page.getByRole("button", { name: "Login" });

  await expect(email).toBeVisible();
  await expect(password).toBeVisible();
  await expect(loginButton).toBeDisabled();
  await email.fill("admin@redpulse.test");
  await expect(loginButton).toBeDisabled();
  await password.fill("StaffArea2026");
  await expect(loginButton).toBeEnabled();
  await password.fill("");
  await expect(loginButton).toBeDisabled();
});

test("labels admin sign-in as a demo prototype", async ({ page }) => {
  await page.goto("/#\/admin-login");

  await expect(page.locator(".login-description")).toHaveText(
    "Enter your staff details to continue.",
  );
  await expect(page.locator(".login-notice")).toContainText(
    "Demo prototype only",
  );
  await expect(page.locator(".login-notice")).toContainText(
    "no credentials are sent to a server",
  );
});

test("localizes admin login validation and demo toggle in Romanian", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#language-select").selectOption("ro");
  await page.goto("/#\/admin-login");

  await page.locator("#admin-login-form").evaluate((form) =>
    form.requestSubmit(),
  );
  await expect(page.locator("#email-error")).toHaveText(
    "Introdu adresa de e-mail.",
  );

  await page
    .getByRole("button", {
      name: "Afișează contul demonstrativ de administrator",
    })
    .click();
  await expect(
    page.getByRole("button", {
      name: "Ascunde contul demonstrativ de administrator",
    }),
  ).toBeVisible();
});

test("the admin page has no role dropdown", async ({ page }) => {
  await page.goto("/#\/admin-login");

  await expect(page.locator("#role")).toHaveCount(0);
  await expect(page.locator("select")).toHaveCount(0);
});

test("shows an inline error when the e-mail is missing", async ({ page }) => {
  await page.goto("/#\/admin-login");
  await page.locator("#admin-login-form").evaluate((form) =>
    form.requestSubmit(),
  );

  await expect(page.locator("#email-error")).toHaveText(
    "Please enter your e-mail address.",
  );
  await expect(page.locator("#email")).toHaveAttribute("aria-invalid", "true");
});

test("shows an inline error when the password is missing", async ({ page }) => {
  await page.goto("/#\/admin-login");
  await page.getByLabel("E-mail address").fill("admin@redpulse.test");
  await page.locator("#admin-login-form").evaluate((form) =>
    form.requestSubmit(),
  );

  await expect(page.locator("#password-error")).toHaveText(
    "Please enter your password.",
  );
  await expect(page.locator("#password")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});

test("rejects malformed e-mail addresses inline and stays on admin", async ({
  page,
}) => {
  await page.goto("/#\/admin-login");
  await page.getByLabel("E-mail address").fill("not-an-email");
  await page.getByLabel("Password").fill("some-password");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.locator("#email-error")).toHaveText(
    "Enter a valid e-mail address, such as name@example.com.",
  );
  await expect(page.locator("#email")).toHaveAttribute("aria-invalid", "true");
  await expect(page).toHaveURL(/#\/admin-login$/);
});

test("shows the incorrect-credentials message and stays on admin", async ({
  page,
}) => {
  await page.goto("/#\/admin-login");
  await page.getByLabel("E-mail address").fill("someone@example.com");
  await page.getByLabel("Password").fill("incorrect");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByRole("alert")).toHaveText(
    "The e-mail address or password is incorrect.",
  );
  await expect(page).toHaveURL(/#\/admin-login$/);
});

test("signs in with the demo admin account and opens the staff area", async ({
  page,
}) => {
  await page.goto("/#\/admin-login");
  await page.getByLabel("E-mail address").fill("ADMIN@RedPulse.Test");
  await page.getByLabel("Password").fill("StaffArea2026");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/#\/admin-home$/);
  await expect(
    page.getByRole("heading", { name: "Admin dashboard" }),
  ).toBeVisible();
  await expect(page.locator(".admin-home-stat")).toHaveCount(4);
  await page.getByRole("link", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/#\/login$/);
  await page.goto("/#/admin-requests");
  await expect(page).toHaveURL(/#\/admin-login$/);
});

test("reveals and hides the demo admin account details", async ({ page }) => {
  await page.goto("/#\/admin-login");
  const toggle = page.getByRole("button", { name: /^Show demo admin account$/ });
  const details = page.locator("#demo-details");

  await expect(details).toBeHidden();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(details).toBeVisible();
  await expect(details).toContainText("admin@redpulse.test");
  await expect(details).toContainText("StaffArea2026");
  await expect(
    page.getByRole("button", { name: "Hide demo admin account" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Hide demo admin account" }).click();
  await expect(details).toBeHidden();
  await expect(
    page.getByRole("button", { name: "Show demo admin account" }),
  ).toHaveAttribute("aria-expanded", "false");
});

test("toggles password visibility without changing its value", async ({
  page,
}) => {
  await page.goto("/#\/admin-login");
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
