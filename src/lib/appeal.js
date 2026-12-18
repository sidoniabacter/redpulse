// Builds a ready-to-paste RO/EN "Call for Blood" appeal for directed donations.
// Lists compatible donor groups via getCompatibleDonors() and reminds donors
// to mention the patient's name/initials at the CTS reception.
import {
  getCompatibleDonors,
  normalizeBloodGroup,
} from "./blood-compatibility.js";
import { useLanguage } from "./language.js";

const { t } = useLanguage();

const COMPONENT_LABELS = {
  wholeBlood: { en: "Whole blood", ro: "Sânge total" },
  platelets: { en: "Platelets", ro: "Trombocite" },
  plasma: { en: "Plasma", ro: "Plasmă" },
};

function formatDate(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function buildAppealMessage(request, language = "en") {
  const group = normalizeBloodGroup(request.bloodGroup);
  const component = request.component || "wholeBlood";
  const compatibleDonors = getCompatibleDonors(group, component);
  const componentLabel =
    COMPONENT_LABELS[component]?.[language] ?? component;
  const patient = request.patient || "Pacient";
  const hospital = request.hospital || "-";
  const city = request.city || "";
  const ward = request.ward ? `, ${request.ward}` : "";
  const units = request.units || 1;
  const neededBy = request.neededBy ? formatDate(request.neededBy) : "";
  const ctsNote = request.ctsNote || "";

  const lines = [];

  if (language === "ro") {
    lines.push("APEL URGENT: SANGE NECESAR / CALL FOR BLOOD");
    lines.push("");
    lines.push(`Pacient: ${patient}`);
    lines.push(`Grupa de sange necesara: ${group}`);
    lines.push(`Componenta: ${componentLabel}`);
    lines.push(`Unitati necesare: ${units}`);
    lines.push(`Spital: ${hospital}${ward}`);
    lines.push(`Oras: ${city}`);
    if (neededBy) lines.push(`Necesar pana la: ${neededBy}`);
    if (ctsNote) lines.push(`Notita CTS: ${ctsNote}`);
    lines.push("");
    lines.push("Grupuri de sange compatibile pentru donatori:");
    compatibleDonors.forEach((g) => lines.push(`- ${g}`));
    lines.push("");
    lines.push(
      "Donatorii sunt rugati sa mentioneze numele/initialele pacientului la receptia CTS.",
    );
    lines.push(
      "Compatibilitatea finala se confirma la centru de transfuzie (sangele este mereu screening-uit inainte de transfuzie).",
    );
  } else {
    lines.push("URGENT: BLOOD NEEDED / CALL FOR BLOOD");
    lines.push("");
    lines.push(`Patient: ${patient}`);
    lines.push(`Blood group needed: ${group}`);
    lines.push(`Component: ${componentLabel}`);
    lines.push(`Units needed: ${units}`);
    lines.push(`Hospital: ${hospital}${ward}`);
    lines.push(`City: ${city}`);
    if (neededBy) lines.push(`Needed by: ${neededBy}`);
    if (ctsNote) lines.push(`CTS note: ${ctsNote}`);
    lines.push("");
    lines.push("Compatible donor blood groups:");
    compatibleDonors.forEach((g) => lines.push(`- ${g}`));
    lines.push("");
    lines.push(
      "Donors are asked to mention the patient's name/initials at the CTS reception.",
    );
    lines.push(
      "Final compatibility is confirmed at the transfusion center (blood is always screened before transfusion).",
    );
  }

  return lines.join("\n");
}

export function copyAppealToClipboard(text) {
  return navigator.clipboard.writeText(text);
}