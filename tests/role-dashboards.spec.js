const { expect, test } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem("redpulse_language", "en");
  });
});

test("donor mockup filters matched requests and opens request details", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor");
  await expect(page).toHaveURL(/#\/donor$/);
  await expect(
    page.getByRole("heading", { name: "Matched requests for you" }),
  ).toBeVisible();
  await expect(page.locator(".matched-request-card")).toHaveCount(2);

  await page.getByRole("button", { name: "View request" }).first().click();
  await expect(
    page.locator(".matched-request-details").first(),
  ).toBeVisible();
  await page.getByLabel("Blood group").selectOption("A+");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.locator(".matched-request-card")).toHaveCount(1);

  await page.getByLabel("Blood group").selectOption("all");
  await page.getByLabel("Distance").selectOption("5");
  await expect(page.locator(".matched-request-card")).toHaveCount(1);

  const centerDistances = page.locator(
    ".nearby-center-card .center-distance",
  );
  await expect(centerDistances).toHaveCount(1);
  await page.getByRole("button", { name: "View all centers" }).click();
  await expect(centerDistances).toHaveCount(2);
});

test("donor opens on Home and Requests jumps to the request list", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor");

  const sidebar = page.locator(".mockup-sidebar nav");
  const homeLink = sidebar.getByRole("link", { name: "Home" });
  const requestsLink = sidebar.getByRole("link", { name: "Requests" });

  await expect(homeLink).toHaveClass(/active/);
  await expect(requestsLink).not.toHaveClass(/active/);
  await requestsLink.click();
  await expect(page.locator("#matched-requests")).toBeInViewport();
  await expect(requestsLink).toHaveClass(/active/);

  await homeLink.click();
  await expect(homeLink).toHaveClass(/active/);
});

test("dashboard language selector updates the whole mockup screen", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor");

  const language = page.locator(".mockup-language select");
  await language.selectOption("ro");
  await expect(
    page.getByRole("heading", { name: "Cereri potrivite pentru tine" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Vezi cererea" }).first())
    .toBeVisible();

  await language.selectOption("en");
  await expect(
    page.getByRole("heading", { name: "Matched requests for you" }),
  ).toBeVisible();
});

test("patient mockup edits request details and shows a donor response", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient");
  await expect(
    page.getByRole("heading", { name: "My request" }),
  ).toBeVisible();

  await expect(page.getByText("Active request · A+")).toBeVisible();
  await page.getByRole("button", { name: "Edit request" }).click();
  await page.getByLabel("Units needed").fill("4");
  await expect(page.getByText("4 × 450 ml = 1800 ml")).toBeVisible();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("4 units needed · Urgent")).toBeVisible();

  await page.getByRole("button", { name: "View response" }).click();
  await expect(page.getByText(/The donor is interested/)).toBeVisible();
  await page.getByRole("button", { name: "Close request" }).click();
  await expect(page.getByText("This request is closed.")).toBeVisible();
});

test("admin dashboard filters and closes requests", async ({ page }) => {
  await page.goto("/#/admin-home");
  await expect(
    page.getByRole("heading", { name: "Welcome to the staff area" }),
  ).toBeVisible();
  await page.getByLabel("Filter by status").selectOption("Closed");
  await expect(page.getByText("Showing 1 of 3 requests")).toBeVisible();
  await page.getByLabel("Filter by status").selectOption("Open");
  await expect(page.getByText("Showing 2 of 3 requests")).toBeVisible();
  await page.getByRole("button", { name: "Close" }).first().click();
  await expect(page.getByText("Showing 1 of 3 requests")).toBeVisible();
});

test("patient and donor mockups fit phone and desktop widths", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "apartinator");
  });
  await page.goto("/#/relative");
  await expect(
    page.getByRole("heading", { name: "My request" }),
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

  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(page.locator(".mockup-sidebar")).toBeVisible();
  await expect(page.locator(".mockup-bottom-nav")).toBeHidden();

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor");
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.locator(".mockup-bottom-nav")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Matched requests for you" }),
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
  await expect
    .poll(() =>
      page.locator(".donor-content-grid").evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(" ").length,
      ),
    )
    .toBe(1);

  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(page.locator(".mockup-sidebar")).toBeVisible();
  await expect(page.locator(".donor-content-grid")).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    )
    .toBe(true);
  await expect
    .poll(() =>
      page.locator(".donor-content-grid").evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(" ").length,
      ),
    )
    .toBe(2);
});
