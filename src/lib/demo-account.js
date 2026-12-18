import { computed, ref, unref } from "vue";
import { getAuth, getSavedRole } from "./app-config.js";
import { normalizeBloodGroup } from "./blood-compatibility.js";

// Role-scoped demo profiles persisted in localStorage so Donor, Patient,
// Relative, and Admin each retain their own independent profile details
// instead of leaking edits across role screens.

const PROFILES_STORAGE_KEY = "redpulse_profiles";
const LEGACY_PROFILE_KEY = "redpulse_profile";

const defaultProfiles = {
  donator: {
    name: "Andrei Popescu",
    bloodGroup: "A+",
    city: "Cluj-Napoca",
    phone: "",
  },
  pacient: {
    name: "Andrei Popescu",
    bloodGroup: "A+",
    city: "Cluj-Napoca",
    phone: "",
  },
  apartinator: {
    name: "Andrei Popescu",
    bloodGroup: "A+",
    city: "Cluj-Napoca",
    phone: "",
  },
  admin: {
    name: "Administrator RedPulse",
    bloodGroup: "O-",
    city: "Cluj-Napoca",
    phone: "",
  },
};

function cloneDefaults() {
  return {
    donator: { ...defaultProfiles.donator },
    pacient: { ...defaultProfiles.pacient },
    apartinator: { ...defaultProfiles.apartinator },
    admin: { ...defaultProfiles.admin },
  };
}

function loadProfiles() {
  const base = cloneDefaults();
  try {
    const saved = window.localStorage.getItem(PROFILES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      for (const role of Object.keys(base)) {
        if (parsed && typeof parsed[role] === "object") {
          Object.assign(base[role], parsed[role]);
        }
      }
      return base;
    }

    // Migrate legacy single-profile storage into non-admin defaults if present.
    const legacy = window.localStorage.getItem(LEGACY_PROFILE_KEY);
    if (legacy) {
      const parsedLegacy = JSON.parse(legacy);
      if (parsedLegacy && typeof parsedLegacy === "object") {
        Object.assign(base.donator, parsedLegacy);
        Object.assign(base.pacient, parsedLegacy);
        Object.assign(base.apartinator, parsedLegacy);
      }
    }
    return base;
  } catch (error) {
    console.error("Could not read saved demo profiles.", error);
    return base;
  }
}

export const profilesByRole = ref(loadProfiles());

function saveProfiles() {
  try {
    window.localStorage.setItem(
      PROFILES_STORAGE_KEY,
      JSON.stringify(profilesByRole.value),
    );
  } catch (error) {
    console.error("Could not save demo profiles.", error);
  }
}

function resolveRole(role) {
  if (role && profilesByRole.value[role]) return role;
  const auth = getAuth();
  if (auth && profilesByRole.value[auth]) return auth;
  const saved = getSavedRole();
  if (saved && profilesByRole.value[saved]) return saved;
  return "donator";
}

/**
 * Returns a reactive computed profile strictly scoped to the given role.
 */
export function getProfileForRole(role) {
  return computed(() => {
    const resolved = typeof role === "function" ? role() : unref(role);
    return profilesByRole.value[resolveRole(resolved)];
  });
}

/**
 * Default reactive profile matching the active authenticated role.
 */
export const demoProfile = computed(() => profilesByRole.value[resolveRole()]);

/**
 * Updates the profile for `role` (or the active role if omitted) and saves.
 */
export function updateDemoProfile(changes, role) {
  const targetRole = resolveRole(role);
  const next = { ...changes };
  if (typeof next.bloodGroup === "string") {
    next.bloodGroup = normalizeBloodGroup(next.bloodGroup);
  }
  Object.assign(profilesByRole.value[targetRole], next);
  saveProfiles();
}

/**
 * Demo email address matching the login page's role accounts.
 */
export function demoEmailForRole(role) {
  if (role === "pacient") return "pacient@redpulse.test";
  if (role === "apartinator") return "apartinator@redpulse.test";
  if (role === "admin") return "admin@redpulse.test";
  return "donor@redpulse.test";
}
