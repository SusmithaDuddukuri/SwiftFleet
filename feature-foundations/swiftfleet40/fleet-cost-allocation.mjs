 /**
  * Add fleet cost allocation records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface FleetCostAllocation {
  vehicleId: string;
  costCategory: string;
  allocatedAmount: string;
  periodStart: string;
}

export const FleetCostAllocationRequiredFields = [
  'vehicleId', 'costCategory', 'allocatedAmount', 'periodStart'
] as const;

export function validateFleetCostAllocation(
  value: Partial<FleetCostAllocation>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of FleetCostAllocationRequiredFields) {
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
