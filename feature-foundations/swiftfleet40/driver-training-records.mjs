 /**
  * Add driver training records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface DriverTrainingRecords {
  driverId: string;
  trainingName: string;
  completedAt: string;
  validUntil: string;
}

export const DriverTrainingRecordsRequiredFields = [
  'driverId', 'trainingName', 'completedAt', 'validUntil'
] as const;

export function validateDriverTrainingRecords(
  value: Partial<DriverTrainingRecords>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of DriverTrainingRecordsRequiredFields) {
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
