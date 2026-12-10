 /**
  * Add fleet parking expense records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface ParkingExpenseTracking {
  vehicleId: string;
  location: string;
  amount: string;
  occurredAt: string;
}

export const ParkingExpenseTrackingRequiredFields = [
  'vehicleId', 'location', 'amount', 'occurredAt'
] as const;

export function validateParkingExpenseTracking(
  value: Partial<ParkingExpenseTracking>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of ParkingExpenseTrackingRequiredFields) {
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
