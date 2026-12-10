 /**
  * Add vehicle fuel efficiency calculations
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface FuelEfficiency {
  vehicleId: string;
  distanceTravelled: string;
  fuelConsumed: string;
  periodStart: string;
}

export const FuelEfficiencyRequiredFields = [
  'vehicleId', 'distanceTravelled', 'fuelConsumed', 'periodStart'
] as const;

export function validateFuelEfficiency(
  value: Partial<FuelEfficiency>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of FuelEfficiencyRequiredFields) {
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
