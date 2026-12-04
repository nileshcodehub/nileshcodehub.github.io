export const CAREER_START = {
  year: 2022,
  month: 5, // May 2022
  label: "May 2022",
};

/**
 * Returns total completed years of experience since CAREER_START.
 */
export function getCompletedExperienceYears(referenceDate = new Date()) {
  const currentYear = referenceDate.getFullYear();
  const currentMonth = referenceDate.getMonth() + 1;
  const totalMonths =
    (currentYear - CAREER_START.year) * 12 + (currentMonth - CAREER_START.month);
  return Math.max(1, Math.floor(totalMonths / 12));
}

/**
 * Returns formatted "+" label such as "4+" (auto-increments every May).
 */
export function getExperienceLabel(referenceDate = new Date()) {
  return `${getCompletedExperienceYears(referenceDate)}+`;
}

/**
 * Returns human-readable tenure range with live year count.
 */
export function getExperienceDuration(referenceDate = new Date()) {
  return `Since ${CAREER_START.label} (${getExperienceLabel(referenceDate)} yrs)`;
}
