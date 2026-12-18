import { computed, ref } from "vue";
import { format, formatISO } from "date-fns";

// Advisory donor eligibility self-check and donation cooldown tracker,
// grounded in Romanian INTS and WHO blood donation intervals.
// Final eligibility is always confirmed by medical staff at the center.

const ELIGIBILITY_STORAGE_KEY = "redpulse_donor_eligibility";
const DONATION_LOG_STORAGE_KEY = "redpulse_donor_log";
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

// ----- Personal donation log -----

function loadDonationLog() {
  try {
    const saved = window.localStorage.getItem(DONATION_LOG_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not read saved donation log.", error);
    return [];
  }
}

export const donationLog = ref(loadDonationLog());

function saveDonationLog() {
  try {
    window.localStorage.setItem(
      DONATION_LOG_STORAGE_KEY,
      JSON.stringify(donationLog.value),
    );
  } catch (error) {
    console.error("Could not save donation log.", error);
  }
}

let nextLogId =
  donationLog.value.reduce((max, entry) => Math.max(max, entry.id || 0), 0) + 1;

/** Add a personal donation entry (date, center, component). */
export function addDonationLogEntry(date, center, component) {
  const entry = {
    id: nextLogId++,
    date,
    center: center || "",
    component: component || "wholeBlood",
    createdAt: Date.now(),
  };
  donationLog.value.unshift(entry);
  saveDonationLog();
  return entry;
}

/** Remove a personal donation entry by id. */
export function removeDonationLogEntry(id) {
  donationLog.value = donationLog.value.filter((entry) => entry.id !== id);
  saveDonationLog();
}

/** Build .ics calendar content from the donation log + cooldown reminders. */
export function generateIcsContent() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RedPulse//Donation Log//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:RedPulse Donation Log & Cooldown Reminders",
    "X-WR-TIMEZONE:Europe/Bucharest",
  ];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Past donation log entries as events.
  for (const entry of donationLog.value) {
    const d = new Date(`${entry.date}T00:00:00`);
    if (Number.isNaN(d.getTime())) continue;
    const dateStr = formatISO(d, { representation: "date" });
    const summary = `Blood donation · ${entry.component || "wholeBlood"} · ${entry.center || "Center"}`;
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:redpulse-donation-${entry.id}@redpulse.test`);
    lines.push(`DTSTAMP:${formatISO(today)}`);
    lines.push(`DTSTART;VALUE=DATE:${dateStr}`);
    lines.push(`DTEND;VALUE=DATE:${dateStr}`);
    lines.push(`SUMMARY:${summary}`);
    lines.push("DESCRIPTION:Personal donation log entry recorded in RedPulse.");
    lines.push("END:VEVENT");
  }

  // Next eligible date reminder (cooldown).
  const summary = useEligibilitySummary();
  const s = summary.value;
  if (s.nextEligibleDate) {
    const d = new Date(`${s.nextEligibleDate}T00:00:00`);
    if (!Number.isNaN(d.getTime())) {
      const dateStr = formatISO(d, { representation: "date" });
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:redpulse-cooldown@redpulse.test`);
      lines.push(`DTSTAMP:${formatISO(today)}`);
      lines.push(`DTSTART;VALUE=DATE:${dateStr}`);
      lines.push(`DTEND;VALUE=DATE:${dateStr}`);
      lines.push(`SUMMARY:Next eligible donation date (${s.daysRemaining} days remaining)`);
      lines.push("DESCRIPTION:You will be eligible to donate again on this date per INTS/WHO intervals.");
      lines.push("END:VEVENT");
    }
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/** Download the .ics file to the user's machine. */
export function downloadIcs(filename = "redpulse-donation-log.ics") {
  const content = generateIcsContent();
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
