 /**
  * Add driver safety score records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface DriverSafetyScores {
  driverId: string;
  score: string;
  assessmentPeriod: string;
  assessedAt: string;
}

export const DriverSafetyScoresRequiredFields = [
  'driverId', 'score', 'assessmentPeriod', 'assessedAt'
] as const;

export function validateDriverSafetyScores(
  value: Partial<DriverSafetyScores>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of DriverSafetyScoresRequiredFields) {
    const fieldValue = value[field];

    if (typeof fieldValue !== "string" || fieldValue.trim().length === 0) {
      errors.push(field + " is required.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
