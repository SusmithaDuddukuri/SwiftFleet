 /**
  * Add fleet fuel card management
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface FuelCardManagement {
  cardId: string;
  vehicleId: string;
  provider: string;
  status: string;
}

export const FuelCardManagementRequiredFields = [
  'cardId', 'vehicleId', 'provider', 'status'
] as const;

export function validateFuelCardManagement(
  value: Partial<FuelCardManagement>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of FuelCardManagementRequiredFields) {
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
