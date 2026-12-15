// Redă regiunile machetei Excalidraw în previzualizări SVG și PNG.
import {
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
} from "node:fs";
import { chromium } from "playwright";

// Încarcă datele machetei și pregătește dosarul pentru previzualizările generate.
const doc = JSON.parse(
  readFileSync("docs/mockups/redpulse.excalidraw", "utf8"),
);
mkdirSync("preview", { recursive: true });

// Fiecare intrare dă marginile sursă și dimensiunea de ieșire pentru o
// previzualizare.
const regions = {
  "donor-desktop": [0, 0, 1440, 900],
  "donor-phone": [40, 1130, 440, 880],
  "admin-desktop": [-2775, -57, 1480, 980],
  "admin-phone": [-2285, 1035, 420, 880],
};

const screenLabels = doc.elements.filter(
  (element) =>
    element.type === "text" &&
    (element.text.startsWith("LARGE ·") ||
      element.text.startsWith("SMALL ·")),
);
const largeLabels = screenLabels.filter((element) =>
  element.text.startsWith("LARGE ·"),
);
const smallLabels = screenLabels.filter((element) =>
  element.text.startsWith("SMALL ·"),
);

if (largeLabels.length !== 13 || smallLabels.length !== 13) {
  throw new Error(
    `Expected 13 large and 13 small app screens; found ${largeLabels.length} and ${smallLabels.length}.`,
  );
}

for (const label of screenLabels) {
  const isLarge = label.text.startsWith("LARGE ·");
  const width = isLarge ? 1440 : 390;
  const height = isLarge ? 900 : 844;
  const labelRight = label.x + label.width;
  const matchingFrames = doc.elements.filter(
    (element) =>
      element.type === "rectangle" &&
      element.width === width &&
      element.height === height &&
      element.y >= label.y &&
      element.y - label.y <= 80 &&
      element.x <= labelRight &&
      element.x + element.width >= label.x,
  );
  if (matchingFrames.length !== 1) {
    throw new Error(
      `Expected one screen frame for "${label.text}", found ` +
        `${matchingFrames.length}.`,
    );
  }
  const [frame] = matchingFrames;

  const screenName = label.text
    .replace(/^(LARGE|SMALL) · /, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const device = isLarge ? "desktop" : "phone";
  const name = `app-${screenName}-${device}`;
  if (regions[name]) {
    throw new Error(`Duplicate preview name "${name}".`);
  }
  regions[name] = [frame.x, frame.y, frame.width, frame.height];
}

// Escaphează textul înainte de a-l introduce în marcajul SVG.
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Convertește elementele vizibile ale machetei dintr-o regiune în marcaj SVG.
function svgFor([x0, y0, w, h]) {
  const parts = [];
  for (const e of doc.elements) {
    if (e.isDeleted) continue;
    if (
      e.x + e.width < x0 ||
      e.x > x0 + w ||
      e.y + e.height < y0 ||
      e.y > y0 + h
    )
      continue;
    const x = e.x - x0,
      y = e.y - y0;
    if (e.type === "rectangle") {
      parts.push(
        `<rect x="${x}" y="${y}" width="${e.width}" height="${e.height}" rx="8" fill="${e.backgroundColor}" stroke="${e.strokeColor}" stroke-width="${e.strokeWidth}"/>`,
      );
    } else if (e.type === "ellipse") {
      parts.push(
        `<ellipse cx="${x + e.width / 2}" cy="${y + e.height / 2}" rx="${e.width / 2}" ry="${e.height / 2}" fill="${e.backgroundColor}" stroke="${e.strokeColor}" stroke-width="${e.strokeWidth}"/>`,
      );
    } else if (e.type === "text") {
      const anchor =
        e.textAlign === "center"
          ? "middle"
          : e.textAlign === "right"
            ? "end"
            : "start";
      const tx =
        e.textAlign === "center"
          ? x + e.width / 2
          : e.textAlign === "right"
            ? x + e.width
            : x;
      const fam =
        e.fontFamily === 1
          ? "Georgia, 'Times New Roman', serif"
          : "Helvetica, Arial, sans-serif";
      const lines = e.text.split("\n");
      const spans = lines
        .map(
          (ln, i) =>
            `<tspan x="${tx}" dy="${i === 0 ? e.fontSize : e.fontSize * e.lineHeight}">${esc(ln)}</tspan>`,
        )
        .join("");
      parts.push(
        `<text x="${tx}" y="${y + e.fontSize * 0.85}" font-family="${fam}" font-size="${e.fontSize}" fill="${e.strokeColor}" text-anchor="${anchor}">${spans}</text>`,
      );
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${parts.join("")}</svg>`;
}

// Redă fiecare regiune în Chromium și salvează previzualizările SVG și PNG.
const browser = await chromium.launch();
const page = await browser.newPage();
const legacyPreviews = new Set([
  "donor-desktop",
  "donor-phone",
  "admin-desktop",
  "admin-phone",
]);
for (const [name, region] of Object.entries(regions)) {
  const svg = svgFor(region);
  const svgPath = `preview/${name}.svg`;
  const pngPath = `preview/${name}.png`;
  const preserveExisting = legacyPreviews.has(name);
  const writeSvg = !preserveExisting || !existsSync(svgPath);
  const writePng = !preserveExisting || !existsSync(pngPath);
  if (writeSvg) writeFileSync(svgPath, svg);
  if (writePng) {
    await page.setViewportSize({ width: region[2], height: region[3] });
    await page.goto(
      "file:///" + process.cwd().replace(/\\/g, "/") + `/preview/${name}.svg`,
    );
    await page.screenshot({ path: pngPath });
  }
  console.log(
    preserveExisting && !writeSvg && !writePng ? "kept" : "rendered",
    name,
  );
}
await browser.close();
