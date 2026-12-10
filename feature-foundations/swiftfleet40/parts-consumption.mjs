 /**
  * Add maintenance parts consumption records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface PartsConsumption {
  workOrderId: string;
  partCode: string;
  quantityUsed: string;
  usedAt: string;
}

export const PartsConsumptionRequiredFields = [
  'workOrderId', 'partCode', 'quantityUsed', 'usedAt'
] as const;

export function validatePartsConsumption(
  value: Partial<PartsConsumption>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of PartsConsumptionRequiredFields) {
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
