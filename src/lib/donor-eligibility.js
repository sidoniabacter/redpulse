import { computed, ref } from "vue";

// Advisory donor eligibility self-check and donation cooldown tracker,
// grounded in Romanian INTS and WHO blood donation intervals.
// Final eligibility is always confirmed by medical staff at the center.

const ELIGIBILITY_STORAGE_KEY = "redpulse_donor_eligibility";
const DAY_MS = 24 * 60 * 60 * 1000;

export const DONATION_INTERVAL_DAYS = {
  wholeBlood: 56, // 8 weeks per INTS Romania
  platelets: 28,
  plasma: 14,
};

const defaultEligibility = {
  ageOk: true,
  weightOk: true,
  healthyToday: true,
  noRecentProcedure: true,
  donationType: "wholeBlood",
  lastDonationDate: "",
};

function loadEligibility() {
  try {
    const saved = window.localStorage.getItem(ELIGIBILITY_STORAGE_KEY);
    if (!saved) return { ...defaultEligibility };
    return { ...defaultEligibility, ...JSON.parse(saved) };
  } catch (error) {
    console.error("Could not read saved donor eligibility.", error);
    return { ...defaultEligibility };
  }
}

export const donorEligibility = ref(loadEligibility());

function saveEligibility() {
  try {
    window.localStorage.setItem(
      ELIGIBILITY_STORAGE_KEY,
      JSON.stringify(donorEligibility.value),
    );
  } catch (error) {
    console.error("Could not save donor eligibility.", error);
  }
}

export function updateDonorEligibility(changes) {
  Object.assign(donorEligibility.value, changes);
  saveEligibility();
}

export function resetDonorEligibility() {
  donorEligibility.value = { ...defaultEligibility };
  saveEligibility();
}

/**
 * Computes advisory eligibility status and remaining cooldown days.
 */
export function useEligibilitySummary() {
  return computed(() => {
    const state = donorEligibility.value;
    const checksPassed =
      Boolean(state.ageOk) &&
      Boolean(state.weightOk) &&
      Boolean(state.healthyToday) &&
      Boolean(state.noRecentProcedure);

    const intervalDays =
      DONATION_INTERVAL_DAYS[state.donationType] ??
      DONATION_INTERVAL_DAYS.wholeBlood;

    let daysRemaining = 0;
    let nextEligibleDate = "";

    if (state.lastDonationDate) {
      const lastDate = new Date(`${state.lastDonationDate}T00:00:00`);
      if (!Number.isNaN(lastDate.getTime())) {
        const nextDate = new Date(lastDate.getTime() + intervalDays * DAY_MS);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffMs = nextDate.getTime() - today.getTime();
        daysRemaining = Math.max(0, Math.ceil(diffMs / DAY_MS));
        nextEligibleDate = nextDate.toISOString().slice(0, 10);
      }
    }

    let status = "eligible";
    if (!checksPassed) {
      status = "deferred";
    } else if (daysRemaining > 0) {
      status = "cooldown";
    }

    return {
      status,
      checksPassed,
      intervalDays,
      daysRemaining,
      nextEligibleDate,
    };
  });
}
