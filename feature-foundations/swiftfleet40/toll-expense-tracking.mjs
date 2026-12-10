 /**
  * Add vehicle toll expense tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface TollExpenseTracking {
  vehicleId: string;
  tollLocation: string;
  amount: string;
  occurredAt: string;
}

export const TollExpenseTrackingRequiredFields = [
  'vehicleId', 'tollLocation', 'amount', 'occurredAt'
] as const;

export function validateTollExpenseTracking(
  value: Partial<TollExpenseTracking>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of TollExpenseTrackingRequiredFields) {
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
