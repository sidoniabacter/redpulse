// Shared ABO + Rh blood-group compatibility logic and notation normalization.
// Romania commonly uses "0+"/"0-" while international tables use "O+"/"O-";
// normalizing internally ensures filters, profiles, and compatibility checks
// match consistently regardless of notation.

export const BLOOD_GROUPS = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

// Standard RBC / whole-blood / platelet compatibility matrix:
// donor group -> compatible recipient groups.
export const CAN_DONATE_TO = {
  "O-": BLOOD_GROUPS,
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};

// Standard plasma ABO compatibility matrix (inverse of RBC compatibility):
// AB is the universal plasma donor; O is the universal plasma recipient.
export const PLASMA_CAN_DONATE_TO = {
  "AB-": BLOOD_GROUPS,
  "AB+": BLOOD_GROUPS,
  "A-": ["A-", "A+", "O-", "O+"],
  "A+": ["A-", "A+", "O-", "O+"],
  "B-": ["B-", "B+", "O-", "O+"],
  "B+": ["B-", "B+", "O-", "O+"],
  "O-": ["O-", "O+"],
  "O+": ["O-", "O+"],
};

function matrixForComponent(component) {
  return component === "plasma" ? PLASMA_CAN_DONATE_TO : CAN_DONATE_TO;
}

/**
 * Normalizes a blood group string so "0+"/"0-" and "O+"/"O-" map identically.
 */
export function normalizeBloodGroup(group) {
  if (typeof group !== "string") return "";
  const cleaned = group.trim().toUpperCase().replace(/^0/, "O");
  return BLOOD_GROUPS.includes(cleaned) ? cleaned : cleaned;
}

/**
 * Returns true if two blood group strings represent the same ABO/Rh group.
 */
export function isSameBloodGroup(a, b) {
  const normA = normalizeBloodGroup(a);
  const normB = normalizeBloodGroup(b);
  return Boolean(normA) && normA === normB;
}

/**
 * Returns true if a donor with `donorGroup` can donate the given `component`
 * ("wholeBlood", "platelets", or "plasma") to `recipientGroup`.
 */
export function canDonateTo(donorGroup, recipientGroup, component = "wholeBlood") {
  const donor = normalizeBloodGroup(donorGroup);
  const recipient = normalizeBloodGroup(recipientGroup);
  const table = matrixForComponent(component);
  if (!donor || !recipient || !table[donor]) return false;
  return table[donor].includes(recipient);
}

/**
 * Lists all recipient blood groups that `donorGroup` can donate to.
 */
export function getCompatibleRecipients(donorGroup, component = "wholeBlood") {
  const donor = normalizeBloodGroup(donorGroup);
  const table = matrixForComponent(component);
  return table[donor] ? [...table[donor]] : [];
}

/**
 * Lists all donor blood groups from which `recipientGroup` can receive.
 */
export function getCompatibleDonors(recipientGroup, component = "wholeBlood") {
  const recipient = normalizeBloodGroup(recipientGroup);
  if (!recipient) return [];
  return BLOOD_GROUPS.filter((donor) =>
    canDonateTo(donor, recipient, component),
  );
}
