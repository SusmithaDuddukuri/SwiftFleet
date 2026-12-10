 /**
  * Add driver driving hours compliance checks
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface DrivingHoursCompliance {
  driverId: string;
  drivingMinutes: string;
  maximumMinutes: string;
  periodStart: string;
}

export const DrivingHoursComplianceRequiredFields = [
  'driverId', 'drivingMinutes', 'maximumMinutes', 'periodStart'
] as const;

export function validateDrivingHoursCompliance(
  value: Partial<DrivingHoursCompliance>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of DrivingHoursComplianceRequiredFields) {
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
