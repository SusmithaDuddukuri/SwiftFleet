 /**
  * Add odometer reading history
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface OdometerReadings {
  vehicleId: string;
  readingValue: string;
  recordedAt: string;
  recordedBy: string;
}

export const OdometerReadingsRequiredFields = [
  'vehicleId', 'readingValue', 'recordedAt', 'recordedBy'
] as const;

export function validateOdometerReadings(
  value: Partial<OdometerReadings>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of OdometerReadingsRequiredFields) {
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
