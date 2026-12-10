 /**
  * Add driver fatigue monitoring records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface DriverFatigueMonitoring {
  driverId: string;
  shiftStart: string;
  breakMinutes: string;
  recordedAt: string;
}

export const DriverFatigueMonitoringRequiredFields = [
  'driverId', 'shiftStart', 'breakMinutes', 'recordedAt'
] as const;

export function validateDriverFatigueMonitoring(
  value: Partial<DriverFatigueMonitoring>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of DriverFatigueMonitoringRequiredFields) {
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
