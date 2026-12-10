 /**
  * Add fleet vehicle utilization metrics
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface VehicleUtilization {
  vehicleId: string;
  availableMinutes: string;
  usedMinutes: string;
  periodStart: string;
}

export const VehicleUtilizationRequiredFields = [
  'vehicleId', 'availableMinutes', 'usedMinutes', 'periodStart'
] as const;

export function validateVehicleUtilization(
  value: Partial<VehicleUtilization>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of VehicleUtilizationRequiredFields) {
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
