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
  await expect(page).toHaveURL(/#\/donor\/requests\/\d+$/);
  await expect(
    page.getByRole("heading", { name: "Request details" }),
  ).toBeVisible();
  await page.goBack();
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

// Verificări pentru pagina de detalii a cererii donatorului: acțiunile
// demonstrative și starea de cerere inexistentă.
test("donor request details shows demo actions and a not-found state", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");
  await page.getByRole("button", { name: "View request" }).first().click();
  await expect(
    page.getByRole("heading", { name: "Request details" }),
  ).toBeVisible();
  await expect(page.getByText(/limited information/)).toBeVisible();

  await page.getByRole("button", { name: "Mark as seen" }).click();
  await expect(page.getByText("After viewing")).toBeVisible();
  await expect(
    page.getByText(/You have seen this request/),
  ).toBeVisible();

  await page.getByRole("button", { name: "I'm interested" }).click();
  await expect(
    page.getByText(/Your demo response was recorded/),
  ).toBeVisible();

  // O cerere inexistentă arată starea goală cu legătură înapoi.
  await page.goto("/#/donor/requests/9999");
  await expect(page.getByText(/no longer available|not found/i)).toBeVisible();
  await page.getByRole("link", { name: "Back to matched requests" }).click();
  await expect(page).toHaveURL(/#\/donor\/requests$/);
});

// Verificări pentru pagina centrelor de donare: filtrare și butonul de
// locație demonstrativ.
test("donor centers page filters by search and fills the city stub", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/centers");
  await expect(
    page.getByRole("heading", { name: "Donation centers" }),
  ).toBeVisible();
  await expect(page.locator(".center-card")).toHaveCount(2);

  await page.getByLabel("City or postal code").fill("municipal");
  await expect(page.locator(".center-card")).toHaveCount(1);

  await page.getByLabel("City or postal code").fill("nowhere");
  await expect(page.getByText("No centers match your search.")).toBeVisible();

  await page.getByRole("button", { name: "Use my location" }).click();
  await expect(page.getByLabel("City or postal code")).toHaveValue(
    "Cluj-Napoca",
  );
  await expect(page.locator(".center-card")).toHaveCount(2);

  await page.getByRole("button", { name: "See details" }).first().click();
  await expect(page.locator(".center-card-details").first()).toBeVisible();
});

// Verificări pentru pagina grupei de sânge a pacientului, potrivită
// machetei: cardul mare roz, căutarea, salvarea și resetarea grupei.
test("patient blood group page matches the mockup and resets a change", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/blood-group");
  await expect(
    page.getByRole("heading", { name: "Blood group", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Your blood group")).toBeVisible();
  await expect(page.locator(".pr-bg-value")).toHaveText("A+");

  // Căutarea filtrează opțiunile selectului în modul de schimbare.
  await page.getByRole("button", { name: "Edit blood group" }).click();
  await page.getByLabel("Blood group search").fill("AB");
  await expect(page.locator(".pr-bg-form select option")).toHaveCount(2);
  await page.getByLabel("Blood group search").fill("zz");
  await expect(
    page.getByText("No group matches your search."),
  ).toBeVisible();

  // Salvarea unei grupe diferite actualizează cardul mare și oferă
  // „Reset blood group”, care revine la grupa de la intrarea în pagină.
  await page.getByLabel("Blood group search").fill("");
  await page
    .getByRole("combobox", { name: "Blood group", exact: true })
    .selectOption("O+");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.locator(".pr-bg-value")).toHaveText("O+");
  await expect(
    page.getByRole("heading", { name: "Reset blood group" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Reset", exact: true })
    .click();
  await expect(page.locator(".pr-bg-value")).toHaveText("A+");
});

// Verificări pentru pagina de profil a pacientului, potrivită machetei:
// ordinea câmpurilor, telefonul demonstrativ și editarea cu salvare.
test("patient profile page matches the mockup and saves edits", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/profile");
  await expect(
    page.getByRole("heading", { name: "Profile", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Phone number")).toBeVisible();
  await expect(page.getByText("Not available")).toBeVisible();
  await expect(page.getByText(/The data is fictional/)).toBeVisible();

  // Modul de editare: Salvează modificările aplică, Anulează le pierde.
  await page.getByRole("button", { name: "Edit profile" }).click();
  await page.getByLabel("Full name").fill("Andrei P.");
  await page
    .getByRole("button", { name: "Cancel changes" })
    .click();
  await expect(page.getByText("Andrei Popescu").first()).toBeVisible();

  await page.getByRole("button", { name: "Edit profile" }).click();
  await page.getByLabel("Full name").fill("Andrei P.");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Andrei P.").first()).toBeVisible();
  await expect(page.locator(".profile-avatar")).toHaveText("AP");
});

// Verificări pentru pagina grupei de sânge a donatorului, potrivită
// machetei: același card roz ca la pacient, cu salvare și resetare.
test("donor blood group page matches the mockup and resets a change", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/blood-group");
  await expect(
    page.getByRole("heading", { name: "Blood group", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Your blood group")).toBeVisible();
  await expect(page.locator(".pr-bg-value")).toHaveText("A+");

  await page.getByRole("button", { name: "Edit blood group" }).click();
  await page
    .getByRole("combobox", { name: "Blood group", exact: true })
    .selectOption("O+");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.locator(".pr-bg-value")).toHaveText("O+");
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.locator(".pr-bg-value")).toHaveText("A+");
});

// Verificări pentru profilul donatorului, potrivit machetei: arată
// rândul „Role” și fără telefonul pe care îl vede pacientul.
test("donor profile page matches the mockup and hides the phone row", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/profile");
  await expect(
    page.getByRole("heading", { name: "Profile", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Role")).toBeVisible();
  await expect(page.getByText("Donor", { exact: true })).toBeVisible();
  await expect(page.getByText("Phone number")).toHaveCount(0);
  await expect(page.getByText(/The data is fictional/)).toBeVisible();

  await page.getByRole("button", { name: "Edit profile" }).click();
  await page.getByRole("button", { name: "Cancel changes" }).click();
  await expect(page.getByText("Andrei Popescu").first()).toBeVisible();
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
  await page.getByLabel("Required blood group").selectOption("B+");
  await page.getByLabel("Hospital / medical center").fill("Spitalul Nou");
  await page.getByLabel("Needed by").fill("2026-12-01");
  await page
    .getByLabel("I confirm I have consent to publish this request.")
    .check();
  await page.getByRole("button", { name: "Publish request" }).click();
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
  // Toate cele patru elemente de navigare admin sunt legături reale:
  // Utilizatori și Grupe de sânge duc la panourile lor noi.
  await expect(
    page.locator(".mockup-sidebar nav a"),
  ).toHaveCount(4);
  await expect(
    page.locator(".mockup-sidebar .mockup-nav-disabled"),
  ).toHaveCount(0);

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
  await expect(
    page.getByText(/Close request #REQ-\d+\?/),
  ).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByText("Showing 2 of 3 requests")).toBeVisible();

  await page.getByRole("button", { name: "Close" }).first().click();
  await page
    .getByRole("button", { name: "Close request", exact: true })
    .click();
  await expect(page.getByText("Showing 1 of 3 requests")).toBeVisible();
});

// Verificări pentru panoul de utilizatori al adminului: filtrare, panoul
// de acțiuni și ștergerea cu confirmare.
test("admin users panel filters, changes roles and confirms deletion", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-users");
  await expect(
    page.getByRole("heading", { name: "Manage users" }),
  ).toBeVisible();
  await expect(page.locator(".request-table tbody tr")).toHaveCount(4);

  await page.getByLabel("Search users").fill("a.m.");
  await expect(page.locator(".request-table tbody tr")).toHaveCount(1);
  await page.getByLabel("Search users").fill("");
  await page
    .getByRole("combobox", { name: "Role", exact: true })
    .selectOption("pacient");
  await expect(page.locator(".request-table tbody tr")).toHaveCount(1);
  await page
    .getByRole("combobox", { name: "Role", exact: true })
    .selectOption("all");

  // Panoul de acțiuni pentru primul cont și schimbarea rolului.
  await page.getByRole("button", { name: "Actions" }).first().click();
  await expect(page.getByText(/Account: /)).toBeVisible();
  await page
    .getByRole("combobox", { name: "Change role" })
    .selectOption("apartinator");
  await expect(
    page.locator(".request-table tbody tr").first(),
  ).toContainText("Relative");

  // Suspendarea schimbă starea afișată în panou.
  await page.getByRole("button", { name: "Suspend account" }).click();
  await expect(page.getByText(/Account: Suspended/)).toBeVisible();

  // Ștergerea cere confirmare; Anulează păstrează contul.
  await page.getByRole("button", { name: "Delete account" }).click();
  await expect(page.getByText(/Delete account U-\d+\?/)).toBeVisible();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(page.locator(".request-table tbody tr")).toHaveCount(4);

  await page.getByRole("button", { name: "Delete account" }).click();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await expect(page.locator(".request-table tbody tr")).toHaveCount(3);
  await expect(page.getByText(/was removed from this demo list/))
    .toBeVisible();
});

// Verificări pentru matricea de compatibilitate: antete, legendă și
// evidențierea grupei selectate.
test("admin compatibility matrix highlights the selected group", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-compatibility");
  await expect(
    page.getByRole("heading", { name: "Blood group compatibility" }),
  ).toBeVisible();
  await expect(page.locator(".compat-matrix tbody tr")).toHaveCount(8);
  await expect(page.locator(".compat-matrix thead th")).toHaveCount(9);
  await expect(page.getByText("Checkmark = can donate to")).toBeVisible();

  // Selectarea A+ evidențiază rândul și coloana, arată rezumatul și
  // deschide cardul lateral din machetă.
  await page.locator(".compat-matrix tbody th", { hasText: "A+" }).click();
  await expect(page.getByText("Selected group: A+")).toBeVisible();
  await expect(
    page.locator(".compat-matrix tbody th.selected"),
  ).toHaveText("A+");
  await expect(
    page.locator(".compat-matrix thead th.selected"),
  ).toHaveText("A+");
  await expect(
    page.getByText("Can donate to", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("A+, AB+")).toBeVisible();
  await expect(page.getByText("O-, O+, A-, A+")).toBeVisible();

  await page.getByRole("button", { name: "Clear selection" }).click();
  await expect(page.getByText(/Selected group:/)).toHaveCount(0);
});

// Verificări pentru protecția rutelor noi de admin.
test("admin users and compatibility routes require an admin session", async ({
  page,
}) => {
  await page.goto("/#/admin-users");
  await expect(page).toHaveURL(/#\/admin-login$/);
  await page.goto("/#/admin-compatibility");
  await expect(page).toHaveURL(/#\/admin-login$/);
  await page.goto("/#/admin/profile");
  await expect(page).toHaveURL(/#\/admin-login$/);
});

// Verificări pentru profilul administratorului, potrivit machetei:
// rândul „Role” cu „Administrator” și fără telefonul pacientului.
test("admin profile page matches the mockup and hides the phone row", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin/profile");
  await expect(
    page.getByRole("heading", { name: "Profile", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Role")).toBeVisible();
  await expect(page.getByText("Administrator", { exact: true })).toBeVisible();
  await expect(page.getByText("Phone number")).toHaveCount(0);
  await expect(page.getByText("admin@redpulse.test")).toBeVisible();
  await expect(page.getByText(/The data is fictional/)).toBeVisible();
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
  await page.getByLabel("Required blood group").selectOption("0+");
  await page.getByLabel("Hospital / medical center").fill("Spitalul Municipal");
  await page.getByLabel("Number of units").fill("3");
  await page.getByLabel("Needed by").fill("2026-12-01");
  await expect(page.getByText("3 × 450 ml = 1350 ml")).toBeVisible();
  await page
    .getByLabel("I confirm I have consent to publish this request.")
    .check();
  await page.getByRole("button", { name: "Publish request" }).click();
  await expect(page.getByText("Active request · 0+")).toBeVisible();
  await expect(page.getByText("3 units needed · Urgent")).toBeVisible();

  await page.reload();
  await expect(page.getByText("Active request · 0+")).toBeVisible();

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");
  await expect(page.getByText("Patient: AP")).toBeVisible();
  await expect(
    page
      .locator(".matched-request-card", { hasText: "Patient: AP" })
      .locator(".urgency-badge"),
  ).toHaveText("Urgent");

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-requests");
  await expect(page.getByRole("cell", { name: "AP" })).toBeVisible();

  await page.goto("/#/admin-home");
  await expect(page.locator(".admin-home-stat > strong")).toHaveText([
    "3",
    "0",
    "1",
    "4",
  ]);
  await expect(page.getByText("AP · 0+")).toBeVisible();
});

test("a one-unit request is not marked urgent", async ({ page }) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/requests");
  await page.getByRole("button", { name: "Create request" }).click();
  await page.getByLabel("Required blood group").selectOption("0+");
  await page.getByLabel("Hospital / medical center").fill("Spitalul Municipal");
  await page.getByLabel("Number of units").fill("1");
  await page.getByLabel("Needed by").fill("2026-12-01");
  await page
    .getByLabel("I confirm I have consent to publish this request.")
    .check();
  await page.getByRole("button", { name: "Publish request" }).click();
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
  const anaCard = page
    .locator(".matched-request-card", { hasText: "Patient: AP" });
  await expect(anaCard.getByText("Patient: AP")).toBeVisible();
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
  await page.getByLabel("Required blood group").selectOption("AB+");
  await page.getByLabel("Hospital / medical center").fill("Spitalul Județean");
  await page.getByLabel("Needed by").fill("2026-12-01");
  await page
    .getByLabel("I confirm I have consent to publish this request.")
    .check();
  await page.getByRole("button", { name: "Publish request" }).click();
  await expect(page.getByText("Active request · AB+")).toBeVisible();

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");
  await expect(page.getByText("Patient: AP")).toBeVisible();
  await expect(page.getByText("Created by a relative")).toBeVisible();

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-requests");
  await expect(page.getByText("Created by a relative")).toBeVisible();
});

test("donor filter supports all 8 groups, 0/O normalization, and compatibility mode", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/requests");

  // Filter select includes all 8 blood groups plus All groups.
  await expect(page.getByLabel("Blood group").locator("option")).toHaveCount(
    9,
  );

  // Selecting O- matches the seeded 0- request via internal normalization.
  await page.getByLabel("Blood group").selectOption("O-");
  await expect(page.locator(".matched-request-card")).toHaveCount(1);
  await expect(page.locator(".matched-request-card").first()).toContainText(
    "0-",
  );

  // Reset group filter and enable compatibility toggle for A+ donor (A+ or AB+).
  await page.getByLabel("Blood group").selectOption("all");
  await page.getByLabel(/Compatible with my group/).check();
  await expect(page.locator(".matched-request-card")).toHaveCount(1);
  await expect(page.locator(".matched-request-card").first()).toContainText(
    "A+",
  );
});

test("donor interest persists cross-role to patient responses and role-scoped notifications", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });

  // Donor notifications only show donor-relevant alerts.
  await page.goto("/#/donor/notifications");
  await expect(page.getByText("A donor viewed your request")).toHaveCount(0);
  await expect(page.getByText("New blood request available")).toBeVisible();

  await page.goto("/#/donor/requests/1");
  await page.getByRole("button", { name: "Mark as seen" }).click();
  await page.getByRole("button", { name: "I'm interested" }).click();
  await expect(
    page.getByRole("button", { name: "Interest recorded & request status updated" }),
  ).toBeDisabled();

  await page.reload();
  await expect(
    page.getByText(/Your demo response was recorded/),
  ).toBeVisible();

  // Patient sees live response and unread notification.
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/requests");
  await expect(
    page.getByText(/Interested donor \(A\+, Cluj-Napoca\)/),
  ).toBeVisible();

  await page.goto("/#/patient/notifications");
  await expect(
    page.getByRole("heading", { name: "A donor expressed interest" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Mark all as read" }).click();
  await expect(page.locator(".notification-count")).toHaveCount(0);
});

test("profiles stay isolated by role, Reset password opens recovery, and navigation links match", async ({
  page,
}) => {
  // Edit patient profile and verify donor profile remains isolated.
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/profile");
  await page.getByRole("button", { name: "Edit profile" }).click();
  await page.getByLabel("Full name").fill("Ion Patient");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Ion Patient").first()).toBeVisible();

  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor/profile");
  await expect(page.getByText("Andrei Popescu").first()).toBeVisible();

  // Reset password opens recovery with donor email prefilled.
  await page.getByRole("button", { name: "Reset password" }).click();
  await expect(page).toHaveURL(/#\/recovery\?email=donor(@|%40)redpulse\.test$/);
  await expect(page.getByLabel("E-mail address")).toHaveValue(
    "donor@redpulse.test",
  );

  // Mobile bottom nav Profile opens donor profile instead of signing out.
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#/donor");
  await page.locator(".mockup-bottom-nav").getByRole("link", { name: "Profile" }).click();
  await expect(page).toHaveURL(/#\/donor\/profile$/);

  // Admin sidebar Profile opens #/admin/profile.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "admin");
  });
  await page.goto("/#/admin-home");
  await page.locator(".mockup-profile").getByRole("link", { name: "Profile" }).click();
  await expect(page).toHaveURL(/#\/admin\/profile$/);
});

test("donor Home centers link, eligibility check, help dialog, and draft publish work end to end", async ({
  page,
}) => {
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "donator");
  });
  await page.goto("/#/donor");

  // Help modal opens and closes.
  await page.getByRole("button", { name: "Help" }).click();
  await expect(page.getByRole("dialog", { name: "How RedPulse works" })).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();

  // Eligibility self-check detects deferral and cooldown.
  await page.getByLabel("Feeling healthy today (no fever, infection, or recent antibiotics)").uncheck();
  await expect(page.getByText(/Temporary pause recommended/)).toBeVisible();
  await page.getByLabel("Feeling healthy today (no fever, infection, or recent antibiotics)").check();
  const today = new Date().toISOString().slice(0, 10);
  await page.getByLabel("Last donation date (optional)").fill(today);
  await expect(page.getByText(/Waiting period active: 56 days remaining/)).toBeVisible();

  // Donor Home centers button goes to #/donor/centers.
  await page.getByRole("link", { name: "View all centers" }).click();
  await expect(page).toHaveURL(/#\/donor\/centers$/);

  // Patient saves a draft, then publishes it so donor can see it.
  await page.evaluate(() => {
    sessionStorage.setItem("redpulse_auth", "pacient");
  });
  await page.goto("/#/patient/requests/new");
  await page.getByLabel("Required blood group").selectOption("AB-");
  await page.getByLabel("Hospital / medical center").fill("Spitalul Draft");
  await page.getByLabel("Needed by").fill("2026-12-29");
  await page.getByRole("button", { name: "Save as draft" }).click();
  await expect(page).toHaveURL(/#\/patient\/requests$/);
  const draftCard = page.locator(".patient-request-card", { hasText: "Spitalul Draft" });
  await expect(draftCard).toContainText("Draft");
  await draftCard.getByRole("button", { name: "Publish request" }).click();
  await expect(draftCard).toContainText("Waiting");
});
