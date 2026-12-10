 /**
  * Add fleet tire inventory records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface TireInventory {
  tireCode: string;
  tireSize: string;
  quantity: string;
  storageLocation: string;
}

export const TireInventoryRequiredFields = [
  'tireCode', 'tireSize', 'quantity', 'storageLocation'
] as const;

export function validateTireInventory(
  value: Partial<TireInventory>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of TireInventoryRequiredFields) {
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
