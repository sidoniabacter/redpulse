const { expect, test } = require("@playwright/test");

let browserErrors;

// Înregistrează erorile de pagină și de consolă pentru fiecare scenariu.
test.beforeEach(async ({ page }) => {
  browserErrors = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      browserErrors.push(message.text());
    }
  });
});

// Orice eroare de browser are ca rezultat testul eșuat.
test.afterEach(() => {
  expect(browserErrors).toEqual([]);
});

// Verificări pentru legăturile dintre autentificare și recuperarea contului.
test("the login page links to sign-up and password recovery", async ({
  page,
}) => {
  await page.goto("/#\/login");

  const signupLink = page.getByRole("link", {
    name: "Nu ai cont? Creează un cont",
  });

  await expect(signupLink).toBeVisible();
  await signupLink.click();
  await expect(page).toHaveURL(/#\/signup$/);
  await expect(
    page.getByRole("heading", { name: "Creează un cont" }),
  ).toBeVisible();

  await page.goto("/#\/login");
  await page.getByRole("link", { name: "Ai uitat parola?" }).click();
  await expect(page).toHaveURL(/#\/recovery$/);
  await expect(
    page.getByRole("heading", { name: "Resetează parola" }),
  ).toBeVisible();
});

test("creates a demo account and shows the typed e-mail", async ({ page }) => {
  await page.goto("/#\/signup");

  await page.getByLabel("Tip de cont").selectOption({ label: "Pacient" });
  await page.getByLabel("Nume complet").fill("Ana Pop");
  await page.getByLabel("Adresă de e-mail").fill("ana@example.ro");
  await page.getByLabel("Parolă").fill("parola-demo-1");
  await page
    .getByLabel("Accept termenii și politica de confidențialitate")
    .check();
  await page.getByRole("button", { name: "Creează contul" }).click();

  await expect(page).toHaveURL(/#\/signup-success$/);
  await expect(
    page.getByText("Cont creat pentru ana@example.ro"),
  ).toBeVisible();

  await page.getByRole("link", { name: "Mergi la autentificare" }).click();
  await expect(page).toHaveURL(/#\/login$/);
});

test("sign-up keeps the page open while required fields are missing", async ({
  page,
}) => {
  await page.goto("/#\/signup");

  await page.getByLabel("Nume complet").fill("Ana Pop");
  await page.getByRole("button", { name: "Creează contul" }).click();

  await expect(page).toHaveURL(/#\/signup$/);
  await expect(page.locator("#signup-email")).toHaveJSProperty(
    "validity.valueMissing",
    true,
  );
});

test("sends the reset link and shows the typed e-mail", async ({ page }) => {
  await page.goto("/#\/recovery");

  await page.getByLabel("Adresă de e-mail").fill("ana@example.ro");
  await page
    .getByRole("button", { name: "Trimite linkul de resetare" })
    .click();

  await expect(page).toHaveURL(/#\/recovery-sent$/);
  await expect(
    page.getByText("Link trimis către ana@example.ro"),
  ).toBeVisible();
  await expect(page.getByText("Expiră în 30 de minute.")).toBeVisible();

  await page.getByRole("link", { name: "Înapoi la autentificare" }).click();
  await expect(page).toHaveURL(/#\/login$/);
});

test("shows the mockup fallback e-mail on direct success visits", async ({
  page,
}) => {
  await page.goto("/#\/signup-success");
  await expect(
    page.getByText("Cont creat pentru nume@exemplu.ro"),
  ).toBeVisible();

  await page.goto("/#\/recovery-sent");
  await expect(
    page.getByText("Link trimis către nume@exemplu.ro"),
  ).toBeVisible();
});
