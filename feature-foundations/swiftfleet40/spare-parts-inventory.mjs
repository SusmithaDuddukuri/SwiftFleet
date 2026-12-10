 /**
  * Add vehicle spare parts inventory
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface SparePartsInventory {
  partCode: string;
  partName: string;
  quantity: string;
  reorderLevel: string;
}

export const SparePartsInventoryRequiredFields = [
  'partCode', 'partName', 'quantity', 'reorderLevel'
] as const;

export function validateSparePartsInventory(
  value: Partial<SparePartsInventory>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of SparePartsInventoryRequiredFields) {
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
