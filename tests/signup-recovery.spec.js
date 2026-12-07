const { expect, test } = require("@playwright/test");

let browserErrors;

test.beforeEach(async ({ page }) => {
  browserErrors = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      browserErrors.push(message.text());
    }
  });
});

test.afterEach(() => {
  expect(browserErrors).toEqual([]);
});

test("the login page links to sign-up and password recovery", async ({
  page,
}) => {
  await page.goto("/login.html");

  const signupLink = page.getByRole("link", {
    name: "Nu ai cont? Creează un cont",
  });

  await expect(signupLink).toBeVisible();
  await signupLink.click();
  await expect(page).toHaveURL(/\/signup\.html$/);
  await expect(
    page.getByRole("heading", { name: "Creează un cont" }),
  ).toBeVisible();

  await page.goto("/login.html");
  await page.getByRole("link", { name: "Ai uitat parola?" }).click();
  await expect(page).toHaveURL(/\/recovery\.html$/);
  await expect(
    page.getByRole("heading", { name: "Resetează parola" }),
  ).toBeVisible();
});

test("creates a demo account and shows the typed e-mail", async ({ page }) => {
  await page.goto("/signup.html");

  await page.getByLabel("Tip de cont").selectOption({ label: "Pacient" });
  await page.getByLabel("Nume complet").fill("Ana Pop");
  await page.getByLabel("Adresă de e-mail").fill("ana@example.ro");
  await page.getByLabel("Parolă").fill("parola-demo-1");
  await page.getByLabel(
    "Accept termenii și politica de confidențialitate",
  ).check();
  await page.getByRole("button", { name: "Creează contul" }).click();

  await expect(page).toHaveURL(/\/signup-success\.html$/);
  await expect(
    page.getByText("Cont creat pentru ana@example.ro"),
  ).toBeVisible();

  await page.getByRole("link", { name: "Mergi la autentificare" }).click();
  await expect(page).toHaveURL(/\/login\.html$/);
});

test("sign-up keeps the page open while required fields are missing", async ({
  page,
}) => {
  await page.goto("/signup.html");

  await page.getByLabel("Nume complet").fill("Ana Pop");
  await page.getByRole("button", { name: "Creează contul" }).click();

  await expect(page).toHaveURL(/\/signup\.html$/);
  await expect(page.locator("#signup-email")).toHaveJSProperty(
    "validity.valueMissing",
    true,
  );
});

test("sends the reset link and shows the typed e-mail", async ({ page }) => {
  await page.goto("/recovery.html");

  await page.getByLabel("Adresă de e-mail").fill("ana@example.ro");
  await page.getByRole("button", { name: "Trimite linkul de resetare" }).click();

  await expect(page).toHaveURL(/\/recovery-sent\.html$/);
  await expect(
    page.getByText("Link trimis către ana@example.ro"),
  ).toBeVisible();
  await expect(page.getByText("Expiră în 30 de minute.")).toBeVisible();

  await page.getByRole("link", { name: "Înapoi la autentificare" }).click();
  await expect(page).toHaveURL(/\/login\.html$/);
});

test("shows the mockup fallback e-mail on direct success visits", async ({
  page,
}) => {
  await page.goto("/signup-success.html");
  await expect(
    page.getByText("Cont creat pentru nume@exemplu.ro"),
  ).toBeVisible();

  await page.goto("/recovery-sent.html");
  await expect(
    page.getByText("Link trimis către nume@exemplu.ro"),
  ).toBeVisible();
});
