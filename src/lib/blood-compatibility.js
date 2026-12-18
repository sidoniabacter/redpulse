// Shared ABO + Rh blood-group compatibility logic and notation normalization.
// Romania commonly uses "0+"/"0-" while international tables use "O+"/"O-";
// normalizing internally ensures filters, profiles, and compatibility checks
// match consistently regardless of notation.

export const BLOOD_GROUPS = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

// Standard RBC compatibility matrix: donor group -> compatible recipient groups.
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
 * Returns true if a donor with `donorGroup` can donate RBCs to `recipientGroup`.
 */
export function canDonateTo(donorGroup, recipientGroup) {
  const donor = normalizeBloodGroup(donorGroup);
  const recipient = normalizeBloodGroup(recipientGroup);
  if (!donor || !recipient || !CAN_DONATE_TO[donor]) return false;
  return CAN_DONATE_TO[donor].includes(recipient);
}

/**
 * Lists all recipient blood groups that `donorGroup` can donate to.
 */
export function getCompatibleRecipients(donorGroup) {
  const donor = normalizeBloodGroup(donorGroup);
  return CAN_DONATE_TO[donor] ? [...CAN_DONATE_TO[donor]] : [];
}

/**
 * Lists all donor blood groups from which `recipientGroup` can receive RBCs.
 */
export function getCompatibleDonors(recipientGroup) {
  const recipient = normalizeBloodGroup(recipientGroup);
  if (!recipient) return [];
  return BLOOD_GROUPS.filter((donor) => canDonateTo(donor, recipient));
}
