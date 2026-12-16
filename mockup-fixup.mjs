// SCRIPT DE CORECȚII FINALE – nu construiește machete noi.
// Acest fișier ajustează pozițiile, dimensiunile și elementele existente
// pentru machetele de autentificare donator și admin în
// docs/mockups/redpulse.excalidraw.
//
// Diferență față de mockup-update.mjs:
// update.mjs adaugă/creează conținutul inițial; fixup.mjs doar aplică
// corecții de aranjament peste un mockup creat anterior.
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "docs/mockups/redpulse.excalidraw";
const doc = JSON.parse(readFileSync(PATH, "utf8"));
const largeScreenLabels = doc.elements.filter(
  (element) =>
    element.type === "text" &&
    !element.isDeleted &&
    element.text.startsWith("LARGE"),
);
const smallScreenLabels = doc.elements.filter(
  (element) =>
    element.type === "text" &&
    !element.isDeleted &&
    element.text.startsWith("SMALL"),
);

if (largeScreenLabels.length || smallScreenLabels.length) {
  if (largeScreenLabels.length !== 13 || smallScreenLabels.length !== 13) {
    throw new Error(
      `Incomplete merged mockup: found ${largeScreenLabels.length} large and ` +
        `${smallScreenLabels.length} small app screen labels.`,
    );
  }

  console.log("Merged app screens detected; legacy fixup skipped.");
  process.exit(0);
}

const byId = Object.fromEntries(doc.elements.map((e) => [e.id, e]));
const now = Date.now();
const changedElements = new Set();

// Actualizează un element după ID sau text; aruncă excepție dacă elementul
// cerut lipsește.
function set(id, patch) {
  const el =
    byId[id] ||
    doc.elements.find(
      (e) => (e.text === id || e.originalText === id) && !e.isDeleted,
    );
  if (!el) throw new Error("missing " + id);
  for (const [k, v] of Object.entries(patch)) {
    if (k === "t") {
      if (el.text !== v || el.originalText !== v) {
        el.text = v;
        el.originalText = v;
        changedElements.add(el);
      }
    } else if (el[k] !== v) {
      el[k] = v;
      changedElements.add(el);
    }
  }
}

// Compară coordonatele cu o toleranță mică pentru valorile zecimale.
function near(a, b) {
  return Math.abs(a - b) < 0.01;
}

// ---- Donator desktop: etichete/note mai sus, spații mai largi între câmpuri, caseta demo încape ----
set("mock-001", { y: 276 }); // "I am logging in as"
set("mock-002", { y: 308 }); // caseta de rol
set("mock-003", { y: 320 }); // valoarea rolului
set("mock-004", { y: 682 }); // Sign in as admin
set("mock-005", { y: 758, height: 92 }); // dreptunghiul demo
set("mock-006", { y: 764 }); // titlul Demo accounts
set("mock-007", { y: 784 });
set("mock-008", { y: 800 });
set("mock-009", { y: 816 });
set("mock-010", { y: 832 });
set("mock-011", { isDeleted: true }); // nota de prototip eliminată pe desktop
set("WELCOME BACK", { y: 110 });
set("Sign in to your account", { y: 149 });
set("Enter your details to continue.", { y: 207 });
set("E-mail address", { y: 380 });
set("you@example.com", { y: 424 });
set("Password", { y: 486 });
set("Enter your password", { y: 530 });
set("Show password", { y: 530 });
set("Login", { y: 611 });
for (const el of doc.elements) {
  if (el.type !== "rectangle" || el.isDeleted) continue;
  if (near(el.x, 796) && near(el.y, 456)) set(el.id, { y: 412 });
  if (near(el.x, 796) && near(el.y, 546)) set(el.id, { y: 518 });
  if (near(el.x, 796) && near(el.y, 612)) {
    set(el.id, { y: 598, height: 52 });
  }
  if (el.id === "f73936ed6c594045ab73") {
    // dreptunghiul Login, care nu are coordonate exacte
    set(el.id, { y: 598, height: 52 });
  }
}
const deskToggle = doc.elements.find(
  (e) => e.text === "Show demo account" && e.y < 1000 && !e.isDeleted,
);
set(deskToggle.id, { y: 720 });
const deskFoot = doc.elements.find(
  (e) =>
    (e.originalText || "").includes("Making every donation") &&
    e.y < 1000 &&
    !e.isDeleted,
);
set(deskFoot.id, { y: 852 });

// Limitează potrivirea textului la zona de telefon, ca copiile de desktop
// să rămână neatinse.
function setPh(id, patch) {
  const el = doc.elements.find(
    (e) =>
      (e.text === id || e.originalText === id) && !e.isDeleted && e.y > 1000,
  );
  if (!el) throw new Error("missing phone text " + id);
  return set(el.id, patch);
}

// ---- Donator telefon: același ritm, lista demo fără casetă, nota/titlul eliminate ----
set("mock-013", { y: 1572 });
set("mock-014", { y: 1581 });
set("mock-015", { y: 1834 });
set("mock-016", { isDeleted: true });
set("mock-017", { isDeleted: true });
set("mock-018", { y: 1878 });
set("mock-019", { y: 1891 });
set("mock-020", { y: 1904 });
set("mock-021", { y: 1917 });
set("mock-022", { isDeleted: true });
setPh("E-mail address", { y: 1626 });
setPh("you@example.com", { y: 1660 });
setPh("Password", { y: 1702 });
setPh("Enter your password", { y: 1736 });
setPh("Show password", { x: 317, y: 1736 });
setPh("Login", { y: 1784 });
for (const el of doc.elements) {
  if (el.type !== "rectangle" || el.isDeleted) continue;
  if (near(el.x, 93) && near(el.y, 1568)) set(el.id, { y: 1572 });
  if (near(el.x, 93) && near(el.y, 1634)) set(el.id, { y: 1650 });
  if (near(el.x, 93) && near(el.y, 1700)) set(el.id, { y: 1726 });
  if (near(el.x, 93) && near(el.y, 1748)) {
    set(el.id, { y: 1774, height: 40 });
  }
}
const phToggle = doc.elements.find(
  (e) => e.text === "Show demo account" && e.y > 1000 && !e.isDeleted,
);
set(phToggle.id, { y: 1856 });

// ---- Admin desktop: subsolul sub legătura de autentificare donator ----
set("mock-052", { y: 818 }); // "Not staff? Donor login"
set("mock-053", { y: 848 }); // subsolul
// ---- Admin telefon: spațiu între comutator și caseta demo ----
set("mock-074", { y: 590 });
set("mock-075", { y: 616, height: 78 });
set("mock-076", { y: 624 });
set("mock-077", { y: 642 });
set("mock-078", { y: 655 });
set("mock-079", { y: 670 });
set("mock-080", { y: 712 });
set("mock-081", { y: 788 });

if (changedElements.size === 0) {
  console.log("Fixup already applied; no changes written.");
  process.exit(0);
}

for (const el of changedElements) {
  el.version += 1;
  el.updated = now;
  el.versionNonce = Math.floor(Math.random() * 2 ** 31);
}

writeFileSync(PATH, JSON.stringify(doc, null, 2) + "\n");
console.log(`Fixup applied to ${changedElements.size} elements.`);
