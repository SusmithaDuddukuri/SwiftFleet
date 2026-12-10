 /**
  * Add vehicle maintenance cost tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface MaintenanceCosts {
  vehicleId: string;
  workOrderId: string;
  costCategory: string;
  amount: string;
}

export const MaintenanceCostsRequiredFields = [
  'vehicleId', 'workOrderId', 'costCategory', 'amount'
] as const;

export function validateMaintenanceCosts(
  value: Partial<MaintenanceCosts>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of MaintenanceCostsRequiredFields) {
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
