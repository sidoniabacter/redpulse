// SCRIPT PRINCIPAL DE ACTUALIZARE – creează și modifică conținutul machetelor.
// Acest fișier construiește machetele de autentificare donator/admin pentru
// desktop și telefon, apoi rescrie docs/mockups/redpulse.excalidraw.
//
// Diferență față de mockup-fixup.mjs:
// update.mjs efectuează actualizarea inițială/majoră și adaugă elemente noi;
// fixup.mjs păstrează aceleași machete și schimbă doar aranjarea finală.
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "docs/mockups/redpulse.excalidraw";
const doc = JSON.parse(readFileSync(PATH, "utf8"));
const updateIds = Array.from(
  { length: 81 },
  (_, index) => "mock-" + String(index + 1).padStart(3, "0"),
);
const existingUpdateIds = new Set(
  doc.elements
    .map((element) => element.id)
    .filter((id) => updateIds.includes(id)),
);

if (existingUpdateIds.size > 0) {
  const missingIds = updateIds.filter((id) => !existingUpdateIds.has(id));
  if (missingIds.length > 0) {
    throw new Error(
      "The mockup update appears partially applied. Refusing to rewrite " +
        `${PATH}; missing IDs: ${missingIds.join(", ")}.`,
    );
  }

  console.log("Mockup update already applied; no changes written.");
  process.exit(0);
}

const byId = Object.fromEntries(doc.elements.map((e) => [e.id, e]));
const now = Date.now();
let idx = 34;
let uidN = 0;
const nextIndex = () => "c0" + String(idx++).padStart(2, "0");
const uid = () => "mock-" + String(++uidN).padStart(3, "0");
const rn = () => Math.floor(Math.random() * 2 ** 31);

// Creează elemente Excalidraw de formă și de text, de adăugat în machetă.
function rect({ x, y, w, h, stroke, fill, round = true }) {
  return {
    id: uid(),
    type: "rectangle",
    x,
    y,
    width: w,
    height: h,
    angle: 0,
    strokeColor: stroke,
    backgroundColor: fill,
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness: 0,
    opacity: 100,
    groupIds: [],
    frameId: null,
    index: nextIndex(),
    roundness: round ? { type: 3 } : null,
    seed: rn(),
    version: 1,
    versionNonce: rn(),
    isDeleted: false,
    boundElements: [],
    updated: now,
    created: now,
    link: null,
    locked: false,
  };
}
function ellipse({ x, y, w, h, color }) {
  return {
    id: uid(),
    type: "ellipse",
    x,
    y,
    width: w,
    height: h,
    angle: 0,
    strokeColor: color,
    backgroundColor: color,
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness: 0,
    opacity: 100,
    groupIds: [],
    frameId: null,
    index: nextIndex(),
    roundness: null,
    seed: rn(),
    version: 1,
    versionNonce: rn(),
    isDeleted: false,
    boundElements: [],
    updated: now,
    created: now,
    link: null,
    locked: false,
  };
}
function text({ x, y, w, h, t, fs, ff = 2, align = "left", color }) {
  return {
    id: uid(),
    type: "text",
    x,
    y,
    width: w,
    height: h,
    angle: 0,
    strokeColor: color,
    backgroundColor: "transparent",
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness: 0,
    opacity: 100,
    groupIds: [],
    frameId: null,
    index: nextIndex(),
    roundness: null,
    seed: rn(),
    version: 1,
    versionNonce: rn(),
    isDeleted: false,
    boundElements: [],
    updated: now,
    created: now,
    link: null,
    locked: false,
    text: t,
    originalText: t,
    fontSize: fs,
    baseFontSize: null,
    fontFamily: ff,
    textAlign: align,
    verticalAlign: "top",
    containerId: null,
    autoResize: false,
    lineHeight: 1.25,
    labelPosition: null,
  };
}

// Actualizează un element existent după ID sau după textul lui vizibil.
function edit(id, patch) {
  const el =
    byId[id] ||
    doc.elements.find(
      (e) => (e.text === id || e.originalText === id) && !e.isDeleted,
    );
  if (!el) throw new Error("missing element " + id);
  for (const [k, v] of Object.entries(patch)) {
    if (k === "t") {
      el.text = v;
      el.originalText = v;
    } else {
      el[k] = v;
    }
  }
  el.version += 1;
  el.updated = now;
  el.versionNonce = rn();
}

// Găsește textul potrivit în zona desktop sau telefon înainte de actualizare.
function editSel(scope, t, patch) {
  const el = doc.elements.find(
    (e) =>
      !e.isDeleted &&
      (e.text === t || e.originalText === t) &&
      (scope === "desktop" ? e.y < 1000 : e.y > 1000),
  );
  if (!el) throw new Error("missing element: " + JSON.stringify([scope, t]));
  return edit.call(null, el.id, patch);
}

const INK = "#27211f",
  MUTED = "#716a67",
  FAINT = "#a39a96",
  LINK = "#842033",
  BOX_B = "#e8e0dc",
  BRAND = "#8a2437",
  BRAND2 = "#9f3042",
  LOGO_A = "#a9283c",
  CREAM = "#ffd8d7",
  PINK = "#f9e6e3",
  NOTE = "#f3d6d4",
  BTN = "#cbb8b8",
  DEMO_BG = "#faf6f4",
  FOOT = "#716a67";

const FOOTER = "RedPulse · Making every donation count";
const PROTO_NOTE = "This prototype checks credentials in your browser only.";

// ---------- 1. Autentificare donator, desktop: rând de rol, legătură admin, casetă demo, rearanjare ----------
const D = "desktop",
  PH = "phone";
editSel(D, "E-mail address", { y: 432 });
editSel(D, "you@example.com", { y: 475 });
editSel(D, "Password", { y: 522 });
editSel(D, "Enter your password", { y: 558 });
editSel(D, "Show password", { y: 558 });
editSel(D, "Show demo account", { y: 716, width: 520, textAlign: "center" });
editSel(D, "RedPulse - Making every donation count", { y: 846, t: FOOTER });
// casetele de input și butonul sunt dreptunghiuri; sunt selectate după poziție
for (const el of doc.elements) {
  if (el.type !== "rectangle" || el.isDeleted) continue;
  if (el.x === 796 && el.y === 404) {
    el.y = 456;
    el.height = 48;
  }
  if (el.x === 796 && el.y === 520) {
    el.y = 546;
    el.height = 48;
  }
  if (el.x === 796 && el.y === 610) {
    el.y = 612;
    el.height = 50;
  }
}
editSel(D, "Login", { y: 626 });
doc.elements.push(
  text({
    x: 796,
    y: 344,
    w: 500,
    h: 24,
    t: "I am logging in as",
    fs: 15,
    color: INK,
  }),
  rect({ x: 796, y: 368, w: 520, h: 48, stroke: BOX_B, fill: "#ffffff" }),
  text({ x: 816, y: 379, w: 390, h: 24, t: "Donator", fs: 15, color: INK }),
  text({
    x: 796,
    y: 686,
    w: 520,
    h: 24,
    t: "Sign in as admin",
    fs: 15,
    align: "center",
    color: LINK,
  }),
  rect({ x: 796, y: 744, w: 520, h: 92, stroke: BOX_B, fill: DEMO_BG }),
  text({
    x: 816,
    y: 750,
    w: 480,
    h: 18,
    t: "Demo accounts",
    fs: 13,
    color: INK,
  }),
  text({
    x: 816,
    y: 769,
    w: 480,
    h: 16,
    t: "Donator: donor@redpulse.test",
    fs: 12,
    color: MUTED,
  }),
  text({
    x: 816,
    y: 785,
    w: 480,
    h: 16,
    t: "Pacient: pacient@redpulse.test",
    fs: 12,
    color: MUTED,
  }),
  text({
    x: 816,
    y: 801,
    w: 480,
    h: 16,
    t: "Apartinator: apartinator@redpulse.test",
    fs: 12,
    color: MUTED,
  }),
  text({
    x: 816,
    y: 817,
    w: 480,
    h: 16,
    t: "Password for all: GiveLife2026",
    fs: 12,
    color: MUTED,
  }),
  text({ x: 816, y: 833, w: 480, h: 15, t: PROTO_NOTE, fs: 11, color: FAINT }),
);

// ---------- 2. Autentificare donator, telefon: aceleași actualizări ----------
editSel(
  PH,
  "Stay connected with your community and the lives your\ngenerosity can touch.",
  {
    t: "Sign in to stay connected with your community and the\nlives your generosity can touch.",
    width: 334,
  },
);
editSel(PH, "E-mail address", { y: 1616 });
editSel(PH, "you@example.com", { y: 1645 });
editSel(PH, "Password", { y: 1682 });
editSel(PH, "Enter your password", { y: 1711 });
editSel(PH, "Show password", { y: 1711, x: 317 });
editSel(PH, "Show demo account", {
  y: 1812,
  x: 93,
  width: 334,
  textAlign: "center",
});
editSel(PH, "RedPulse - Making every donation count", { t: FOOTER });
for (const el of doc.elements) {
  if (el.type !== "rectangle" || el.isDeleted) continue;
  if (el.x > 92.9 && el.x < 93.1 && el.y === 1572) {
    el.y = 1634;
    el.height = 36;
  }
  if (el.x > 92.9 && el.x < 93.1 && el.y === 1642) {
    el.y = 1700;
    el.height = 36;
  }
  if (el.x > 92.9 && el.x < 93.1 && el.y === 1696) {
    el.y = 1748;
    el.height = 38;
  }
}
editSel(PH, "Login", { y: 1759 });
doc.elements.push(
  text({
    x: 93,
    y: 1548,
    w: 330,
    h: 16,
    t: "I am logging in as",
    fs: 11,
    color: INK,
  }),
  rect({ x: 93, y: 1568, w: 334, h: 36, stroke: BOX_B, fill: "#ffffff" }),
  text({ x: 107, y: 1578, w: 220, h: 16, t: "Donator", fs: 11, color: INK }),
  text({
    x: 93,
    y: 1798,
    w: 334,
    h: 16,
    t: "Sign in as admin",
    fs: 11,
    align: "center",
    color: LINK,
  }),
  rect({ x: 93, y: 1826, w: 334, h: 86, stroke: BOX_B, fill: DEMO_BG }),
  text({
    x: 93,
    y: 1833,
    w: 334,
    h: 14,
    t: "Demo accounts",
    fs: 10,
    align: "center",
    color: INK,
  }),
  text({
    x: 93,
    y: 1849,
    w: 334,
    h: 13,
    t: "Donator: donor@redpulse.test",
    fs: 10,
    align: "center",
    color: MUTED,
  }),
  text({
    x: 93,
    y: 1862,
    w: 334,
    h: 13,
    t: "Pacient: pacient@redpulse.test",
    fs: 10,
    align: "center",
    color: MUTED,
  }),
  text({
    x: 93,
    y: 1875,
    w: 334,
    h: 13,
    t: "Apartinator: apartinator@redpulse.test",
    fs: 10,
    align: "center",
    color: MUTED,
  }),
  text({
    x: 93,
    y: 1888,
    w: 334,
    h: 13,
    t: "Password for all: GiveLife2026",
    fs: 10,
    align: "center",
    color: MUTED,
  }),
  text({
    x: 93,
    y: 1902,
    w: 334,
    h: 12,
    t: PROTO_NOTE,
    fs: 9,
    align: "center",
    color: FAINT,
  }),
);

// ---------- 3. Autentificare admin, desktop (în planșa pregătită 1440x900) ----------
const DX = -2734.67,
  DY = -17.2;
const A = (v) => +(DX + v).toFixed(1);
const B = (v) => +(DY + v).toFixed(1);
doc.elements.push(
  rect({ x: A(32), y: B(32), w: 622, h: 836, stroke: BRAND, fill: BRAND }),
  rect({
    x: A(682),
    y: B(32),
    w: 726,
    h: 836,
    stroke: "#f1e9e6",
    fill: "#ffffff",
  }),
  ellipse({ x: A(430), y: B(640), w: 210, h: 210, color: BRAND2 }),
  ellipse({ x: A(522), y: B(118), w: 74, h: 74, color: BRAND2 }),
  ellipse({ x: A(96), y: B(96), w: 42, h: 42, color: "#ffffff" }),
  ellipse({ x: A(108), y: B(108), w: 18, h: 18, color: LOGO_A }),
  text({
    x: A(154),
    y: B(102),
    w: 250,
    h: 36,
    t: "RedPulse",
    fs: 24,
    color: "#ffffff",
  }),
  text({
    x: A(100),
    y: B(278),
    w: 470,
    h: 26,
    t: "STAFF AREA",
    fs: 15,
    color: CREAM,
  }),
  text({
    x: A(100),
    y: B(324),
    w: 470,
    h: 140,
    t: "Sign in to the\nstaff area.",
    fs: 50,
    ff: 1,
    color: "#ffffff",
  }),
  text({
    x: A(100),
    y: B(492),
    w: 458,
    h: 78,
    t: "This page is for RedPulse administrators. Donors\nand patients use the public login page.",
    fs: 19,
    color: PINK,
  }),
  text({
    x: A(100),
    y: B(792),
    w: 460,
    h: 28,
    t: "Together, we can help save lives.",
    fs: 15,
    color: NOTE,
  }),
  text({
    x: A(796),
    y: B(205),
    w: 500,
    h: 24,
    t: "ADMIN SIGN IN",
    fs: 14,
    color: "#a9283c",
  }),
  text({
    x: A(796),
    y: B(244),
    w: 540,
    h: 52,
    t: "Sign in as administrator",
    fs: 34,
    ff: 1,
    color: INK,
  }),
  text({
    x: A(796),
    y: B(302),
    w: 500,
    h: 30,
    t: "Enter your staff details to continue.",
    fs: 16,
    color: MUTED,
  }),
  text({
    x: A(796),
    y: B(352),
    w: 500,
    h: 24,
    t: "E-mail address",
    fs: 15,
    color: INK,
  }),
  rect({ x: A(796), y: B(384), w: 520, h: 58, stroke: BOX_B, fill: "#ffffff" }),
  text({
    x: A(816),
    y: B(403),
    w: 390,
    h: 24,
    t: "you@example.com",
    fs: 15,
    color: FAINT,
  }),
  text({
    x: A(796),
    y: B(468),
    w: 500,
    h: 24,
    t: "Password",
    fs: 15,
    color: INK,
  }),
  rect({ x: A(796), y: B(500), w: 520, h: 58, stroke: BOX_B, fill: "#ffffff" }),
  text({
    x: A(816),
    y: B(519),
    w: 320,
    h: 24,
    t: "Enter your password",
    fs: 15,
    color: FAINT,
  }),
  text({
    x: A(1172),
    y: B(521),
    w: 126,
    h: 20,
    t: "Show password",
    fs: 13,
    color: LINK,
  }),
  rect({ x: A(796), y: B(590), w: 520, h: 58, stroke: BTN, fill: BTN }),
  text({
    x: A(796),
    y: B(609),
    w: 520,
    h: 26,
    t: "Login",
    fs: 16,
    align: "center",
    color: "#ffffff",
  }),
  text({
    x: A(796),
    y: B(680),
    w: 520,
    h: 24,
    t: "Show demo admin account",
    fs: 15,
    align: "center",
    color: LINK,
  }),
  rect({ x: A(796), y: B(712), w: 520, h: 96, stroke: BOX_B, fill: DEMO_BG }),
  text({
    x: A(816),
    y: B(720),
    w: 480,
    h: 18,
    t: "Demo admin account",
    fs: 13,
    color: INK,
  }),
  text({
    x: A(816),
    y: B(740),
    w: 480,
    h: 17,
    t: "E-mail: admin@redpulse.test",
    fs: 12,
    color: MUTED,
  }),
  text({
    x: A(816),
    y: B(757),
    w: 480,
    h: 17,
    t: "Password: StaffArea2026",
    fs: 12,
    color: MUTED,
  }),
  text({
    x: A(816),
    y: B(774),
    w: 480,
    h: 15,
    t: PROTO_NOTE,
    fs: 11,
    color: FAINT,
  }),
  text({
    x: A(796),
    y: B(824),
    w: 520,
    h: 24,
    t: "Not staff? Donor login",
    fs: 15,
    align: "center",
    color: LINK,
  }),
  text({
    x: A(796),
    y: B(848),
    w: 520,
    h: 20,
    t: FOOTER,
    fs: 13,
    align: "center",
    color: FOOT,
  }),
);

// ---------- 4. Autentificare admin, telefon (în ecranul pregătit 380x824) ----------
const PX = -2245.33,
  PY = 1054.63;
const P = (v) => +(PX + v).toFixed(1);
const Q = (v) => +(PY + v).toFixed(1);
doc.elements.push(
  rect({ x: P(0), y: Q(0), w: 380, h: 280, stroke: BRAND, fill: BRAND }),
  rect({ x: P(150), y: Q(6), w: 80, h: 8, stroke: INK, fill: INK }),
  ellipse({ x: P(23), y: Q(24), w: 30, h: 30, color: "#ffffff" }),
  ellipse({ x: P(32), y: Q(33), w: 12, h: 12, color: LOGO_A }),
  text({
    x: P(63),
    y: Q(26),
    w: 250,
    h: 24,
    t: "RedPulse",
    fs: 17,
    color: "#ffffff",
  }),
  text({
    x: P(23),
    y: Q(68),
    w: 330,
    h: 18,
    t: "STAFF AREA",
    fs: 10,
    color: CREAM,
  }),
  text({
    x: P(23),
    y: Q(90),
    w: 334,
    h: 64,
    t: "Sign in to the\nstaff area.",
    fs: 25,
    ff: 1,
    color: "#ffffff",
  }),
  text({
    x: P(23),
    y: Q(169),
    w: 334,
    h: 48,
    t: "This page is for RedPulse administrators. Donors\nand patients use the public login page.",
    fs: 12,
    color: PINK,
  }),
  text({
    x: P(23),
    y: Q(303),
    w: 330,
    h: 18,
    t: "ADMIN SIGN IN",
    fs: 10,
    color: "#a9283c",
  }),
  text({
    x: P(23),
    y: Q(320),
    w: 334,
    h: 30,
    t: "Sign in as administrator",
    fs: 20,
    ff: 1,
    color: INK,
  }),
  text({
    x: P(23),
    y: Q(356),
    w: 330,
    h: 18,
    t: "Enter your staff details to continue.",
    fs: 12,
    color: MUTED,
  }),
  text({
    x: P(23),
    y: Q(388),
    w: 330,
    h: 18,
    t: "E-mail address",
    fs: 11,
    color: INK,
  }),
  rect({ x: P(23), y: Q(408), w: 334, h: 36, stroke: BOX_B, fill: "#ffffff" }),
  text({
    x: P(37),
    y: Q(419),
    w: 220,
    h: 18,
    t: "you@example.com",
    fs: 11,
    color: FAINT,
  }),
  text({
    x: P(23),
    y: Q(462),
    w: 330,
    h: 18,
    t: "Password",
    fs: 11,
    color: INK,
  }),
  rect({ x: P(23), y: Q(482), w: 334, h: 36, stroke: BOX_B, fill: "#ffffff" }),
  text({
    x: P(37),
    y: Q(493),
    w: 190,
    h: 18,
    t: "Enter your password",
    fs: 11,
    color: FAINT,
  }),
  text({
    x: P(234),
    y: Q(493),
    w: 110,
    h: 18,
    t: "Show password",
    fs: 10,
    color: LINK,
  }),
  rect({ x: P(23), y: Q(536), w: 334, h: 38, stroke: BTN, fill: BTN }),
  text({
    x: P(23),
    y: Q(548),
    w: 334,
    h: 20,
    t: "Login",
    fs: 13,
    align: "center",
    color: "#ffffff",
  }),
  text({
    x: P(23),
    y: Q(596),
    w: 334,
    h: 18,
    t: "Show demo admin account",
    fs: 11,
    align: "center",
    color: LINK,
  }),
  rect({ x: P(23), y: Q(614), w: 334, h: 74, stroke: BOX_B, fill: DEMO_BG }),
  text({
    x: P(23),
    y: Q(622),
    w: 334,
    h: 14,
    t: "Demo admin account",
    fs: 10,
    align: "center",
    color: INK,
  }),
  text({
    x: P(23),
    y: Q(638),
    w: 334,
    h: 13,
    t: "E-mail: admin@redpulse.test",
    fs: 10,
    align: "center",
    color: MUTED,
  }),
  text({
    x: P(23),
    y: Q(651),
    w: 334,
    h: 13,
    t: "Password: StaffArea2026",
    fs: 10,
    align: "center",
    color: MUTED,
  }),
  text({
    x: P(23),
    y: Q(666),
    w: 334,
    h: 12,
    t: PROTO_NOTE,
    fs: 9,
    align: "center",
    color: FAINT,
  }),
  text({
    x: P(23),
    y: Q(710),
    w: 334,
    h: 16,
    t: "Not staff? Donor login",
    fs: 11,
    align: "center",
    color: LINK,
  }),
  text({
    x: P(23),
    y: Q(788),
    w: 334,
    h: 14,
    t: FOOTER,
    fs: 9,
    align: "center",
    color: FOOT,
  }),
);

writeFileSync(PATH, JSON.stringify(doc, null, 2) + "\n");
console.log("elements:", doc.elements.length);
