const { expect, test } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem("redpulse_language", "en");
  });
});

test("donor dashboard accepts and removes matching requests", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor");
  await expect(page).toHaveURL(/#\/donor$/);
  await expect(
    page.getByRole("heading", { name: "Matched blood requests" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Accept" }).first().click();
  await expect(page.getByText("Matched").first()).toBeVisible();
  await page.getByRole("button", { name: "Remove" }).first().click();
  await expect(page.locator(".request-card")).toHaveCount(2);
});

test("patient dashboard creates a request from reactive form fields", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient");
  await expect(
    page.getByRole("heading", {
      name: "Create and follow a blood request",
    }),
  ).toBeVisible();

  await page.getByLabel("Patient name").fill("Maria Test");
  await page.getByLabel("Blood group").selectOption("A+");
  await page.getByLabel("Hospital").fill("RedPulse Clinic");
  await page.getByLabel("Units needed").fill("2");
  await page
    .getByLabel("I confirm that these details are correct")
    .check();

  await expect(page.getByText(/Summary: 2 units/)).toBeVisible();
  await page.getByRole("button", { name: "Save request" }).click();
  await expect(page.getByText("Maria Test")).toBeVisible();
});

test("admin dashboard filters and closes requests", async ({ page }) => {
  await page.goto("/#/admin-home");
  await expect(
    page.getByRole("heading", { name: "Welcome to the staff area" }),
  ).toBeVisible();
  await page.getByLabel("Filter by status").selectOption("Closed");
  await expect(page.getByText("Showing 1 of 3 requests")).toBeVisible();
  await page.getByLabel("Filter by status").selectOption("Open");
  await expect(page.getByText("Showing 1 of 3 requests")).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByText("No requests match the filter")).toBeVisible();
});

test("role and admin dashboards stay usable at phone width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "apartinator");
  });
  await page.goto("/#/relative");
  await expect(
    page.getByRole("heading", { name: "Support a patient's request" }),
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
