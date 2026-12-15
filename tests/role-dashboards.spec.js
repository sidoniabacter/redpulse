const { expect, test } = require("@playwright/test");

// Pregătește limba engleză înaintea fiecărui scenariu de dashboard.
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem("redpulse_language", "en");
  });
});

// Verificări pentru lista cererilor potrivite donatorului.
test("donor mockup filters matched requests and opens request details", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");
  await expect(page).toHaveURL(/#\/donor\/requests$/);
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

// Verificări pentru panoul principal al donatorului și navigarea acestuia.
test("donor Home previews activity and links to matched requests", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor");

  const sidebar = page.locator(".mockup-sidebar nav");
  const homeLink = sidebar.getByRole("link", { name: "Home" });
  const requestsLink = sidebar.getByRole("link", { name: "Requests" });

  await expect(
    page.getByRole("heading", { name: "Your next donation starts here" }),
  ).toBeVisible();
  await expect(page.locator(".dashboard-home-count-card > strong"))
    .toHaveText("2");
  await expect(homeLink).toHaveClass(/active/);
  await expect(requestsLink).not.toHaveClass(/active/);
  await expect(page.locator(".mockup-sidebar")).toBeVisible();
  await expect
    .poll(() =>
      page.locator(".dashboard-home-grid").evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(" ").length,
      ),
    )
    .toBe(2);

  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.locator(".mockup-bottom-nav")).toBeVisible();
  await expect(page.locator(".mockup-bottom-nav a.active")).toHaveText(
    "Home",
  );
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
      page.locator(".dashboard-home-grid").evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(" ").length,
      ),
    )
    .toBe(1);

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.getByRole("link", { name: "Browse matched requests" }).first()
    .click();
  await expect(page).toHaveURL(/#\/donor\/requests$/);
  await expect(
    page.getByRole("heading", { name: "Matched requests for you" }),
  ).toBeVisible();
  await expect(requestsLink).toHaveClass(/active/);
  await expect(homeLink).not.toHaveClass(/active/);
});

// Protecția rutelor verifică existența unei sesiuni active pentru rol.
test("donor requests route requires a donor session", async ({ page }) => {
  await page.goto("/#/donor/requests");
  await expect(page).toHaveURL(/#\/login$/);
});

// Verificări pentru schimbarea limbii în dashboardurile donatorului și administratorului.
test("dashboard language selector updates the whole mockup screen", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");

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

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-home");

  const adminLanguage = page.locator(".mockup-language select");

  await expect(adminLanguage).toBeVisible();
  await adminLanguage.selectOption("ro");
  await expect(
    page.getByRole("heading", { name: "Panou administrator" }),
  ).toBeVisible();
  await expect(page).toHaveTitle("Panou administrator | RedPulse");
  await expect(page.getByRole("link", { name: "Deschide lista cererilor" }))
    .toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "ro");
  await adminLanguage.selectOption("en");
  await expect(
    page.getByRole("heading", { name: "Admin dashboard" }),
  ).toBeVisible();
  await expect(page).toHaveTitle("Admin dashboard | RedPulse");
});

// Verificări pentru editarea și crearea cererilor pacienților.
test("patient mockup edits request details and shows a donor response", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/requests");
  await expect(
    page.getByRole("heading", { name: "My request" }),
  ).toBeVisible();

  await expect(page.getByText("Active request · A+")).toBeVisible();
  const activeCard = page
    .locator(".patient-request-card")
    .filter({ hasText: "Active request · A+" });
  await activeCard.getByRole("button", { name: "Edit request" }).click();
  await page.getByLabel("Units needed").fill("4");
  await expect(page.getByText("4 × 450 ml = 1800 ml")).toBeVisible();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("4 units needed · Urgent")).toBeVisible();
  await expect(
    page.locator(".patient-request-card").first(),
  ).toContainText("Active request · A+");

  await page.getByRole("button", { name: "View response" }).click();
  await expect(page.getByText(/The donor is interested/)).toBeVisible();
});

test("patient requests list shows the most recent request first", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/requests");
  const cards = page.locator(".patient-request-card");
  await expect(cards).toHaveCount(2);
  await expect(cards.first()).toContainText("Active request · A+");
  await expect(cards.nth(1)).toContainText("Active request · 0-");

  await page.getByRole("button", { name: "Create request" }).click();
  await page.getByLabel("Patient initials").fill("T.P.");
  await page.getByLabel("Blood group").selectOption("B+");
  await page.getByLabel("Hospital").fill("Spitalul Nou");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(cards.first()).toContainText("Spitalul Nou");

  const oldestCard = page
    .locator(".patient-request-card")
    .filter({ hasText: "Active request · 0-" });
  await oldestCard.getByRole("button", { name: "Edit request" }).click();
  await page.getByLabel("Units needed").fill("3");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(cards.first()).toContainText("Active request · 0-");
  await expect(cards.nth(1)).toContainText("Spitalul Nou");
  await expect(cards.nth(2)).toContainText("Active request · A+");
  await expect(oldestCard).toContainText("3 units needed · Urgent");
});

test("closing a request hides it from the patient but keeps it for the admin", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/requests");
  const closedCard = page
    .locator(".patient-request-card")
    .filter({ hasText: "Active request · A+" });
  await closedCard.getByRole("button", { name: "Close request" }).click();
  await expect(page.locator(".patient-request-card")).toHaveCount(1);
  await expect(
    page.locator(".patient-request-card").first(),
  ).toContainText("Active request · 0-");

  await page.reload();
  await expect(page.locator(".patient-request-card")).toHaveCount(1);

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-requests");
  await page.getByLabel("Filter by status").selectOption("Closed");
  await expect(page.getByRole("cell", { name: "A.M." })).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Elena Dumitru" }),
  ).toBeVisible();
});

test("patient and relative Home summaries link to their request panels", async ({
  page,
}) => {
  for (const { role, homeRoute, requestRoute, title } of [
    {
      role: "pacient",
      homeRoute: "patient",
      requestRoute: "patient/requests",
      title: "Your request, at a glance",
    },
    {
      role: "apartinator",
      homeRoute: "relative",
      requestRoute: "relative/requests",
      title: "The patient's request, at a glance",
    },
  ]) {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.evaluate((authRole) => {
      sessionStorage.setItem("redpulse_auth", authRole);
    }, role);
    await page.goto(`/#/${homeRoute}`);
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await expect(
      page.getByRole("region", { name: "Request overview" }),
    ).toContainText("Active request · A+");
    await expect(
      page.getByRole("region", { name: "Request status" }),
    ).toContainText("Waiting");
    await expect(page.locator(".mockup-bottom-nav a.active")).toHaveText(
      "Home",
    );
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
        page.locator(".dashboard-home-grid").evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.split(" ").length,
        ),
      )
      .toBe(1);

    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(page.locator(".mockup-sidebar")).toBeVisible();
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
        page.locator(".mockup-sidebar nav a.active").first().innerText(),
      )
      .toBe("Home");
    await expect
      .poll(() =>
        page.locator(".dashboard-home-grid").evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.split(" ").length,
        ),
      )
      .toBe(2);

    await page.getByRole("link", { name: "View my request" }).first().click();
    await expect(page).toHaveURL(new RegExp(`#\\/${requestRoute}$`));
    await expect(
      page.getByRole("heading", { name: "My request" }),
    ).toBeVisible();
  }
});

test("admin Home matches the mockup and opens the requests panel", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-home");

  await expect(
    page.getByRole("heading", { name: "Admin dashboard" }),
  ).toBeVisible();
  await expect(page.locator(".admin-home-stat")).toHaveCount(4);
  await expect(
    page.locator(".admin-home-stat > strong"),
  ).toHaveText(["2", "0", "1", "3"]);
  await expect(
    page.getByText("A.M. · A+"),
  ).toBeVisible();
  await expect(
    page.locator(".mockup-sidebar nav a.active"),
  ).toHaveText("Dashboard");
  await expect(
    page.locator(".mockup-sidebar .mockup-nav-disabled"),
  ).toHaveCount(2);

  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.locator(".mockup-bottom-nav a.active")).toHaveText(
    "Dashboard",
  );
  await expect(page.getByRole("combobox", { name: "Select language" }))
    .toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    )
    .toBe(true);

  await page.getByRole("link", { name: "Open request list" }).click();
  await expect(page).toHaveURL(/#\/admin-requests$/);
  await expect(
    page.getByRole("heading", { name: "Manage requests" }),
  ).toBeVisible();
});

test("admin requests panel filters and closes requests", async ({ page }) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-requests");
  await expect(
    page.getByRole("heading", { name: "Manage requests" }),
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
  await page.goto("/#/relative/requests");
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
  await page.goto("/#/donor/requests");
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

test("patient creates a request that appears for donor and admin", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/requests");
  await page.getByRole("button", { name: "Create request" }).click();
  await page.getByLabel("Patient initials").fill("Ion P.");
  await page.getByLabel("Blood group").selectOption("0+");
  await page.getByLabel("Hospital").fill("Spitalul Municipal");
  await page.getByLabel("Units needed").fill("3");
  await expect(page.getByText("3 × 450 ml = 1350 ml")).toBeVisible();
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Active request · 0+")).toBeVisible();
  await expect(page.getByText("3 units needed · Urgent")).toBeVisible();

  await page.reload();
  await expect(page.getByText("Active request · 0+")).toBeVisible();

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");
  await expect(page.getByText("Patient: Ion P.")).toBeVisible();
  await expect(
    page
      .locator(".matched-request-card", { hasText: "Ion P." })
      .locator(".urgency-badge"),
  ).toHaveText("Urgent");

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-requests");
  await expect(page.getByRole("cell", { name: "Ion P." })).toBeVisible();

  await page.goto("/#/admin-home");
  await expect(page.locator(".admin-home-stat > strong")).toHaveText([
    "3",
    "0",
    "1",
    "4",
  ]);
  await expect(page.getByText("Ion P. · 0+")).toBeVisible();
});

test("a one-unit request is not marked urgent", async ({ page }) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/requests");
  await page.getByRole("button", { name: "Create request" }).click();
  await page.getByLabel("Patient initials").fill("Ana M.");
  await page.getByLabel("Blood group").selectOption("0+");
  await page.getByLabel("Hospital").fill("Spitalul Municipal");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Active request · 0+")).toBeVisible();
  const newCard = page
    .locator(".patient-request-card")
    .filter({ hasText: "Active request · 0+" });
  await expect(newCard.locator(".request-units")).toContainText(
    "1 units needed",
  );
  await expect(newCard.locator(".request-units")).not.toContainText("Urgent");

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");
  const anaCard = page.locator(".matched-request-card", { hasText: "Ana M." });
  await expect(anaCard.getByText("Patient: Ana M.")).toBeVisible();
  await expect(anaCard.locator(".urgency-badge")).toHaveCount(0);
  await expect(anaCard.locator(".distance-badge")).toBeVisible();
});

test("a request created by a relative carries the relative tag", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "apartinator");
  });
  await page.goto("/#/relative/requests");
  await page.getByRole("button", { name: "Create request" }).click();
  await page.getByLabel("Patient initials").fill("Elena R.");
  await page.getByLabel("Blood group").selectOption("AB+");
  await page.getByLabel("Hospital").fill("Spitalul Județean");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Active request · AB+")).toBeVisible();

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");
  await expect(page.getByText("Patient: Elena R.")).toBeVisible();
  await expect(page.getByText("Created by a relative")).toBeVisible();

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-requests");
  await expect(page.getByText("Created by a relative")).toBeVisible();
});
