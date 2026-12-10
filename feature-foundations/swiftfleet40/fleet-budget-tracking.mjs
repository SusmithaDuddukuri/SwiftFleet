 /**
  * Add fleet operating budget tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface FleetBudgetTracking {
  budgetName: string;
  allocatedAmount: string;
  spentAmount: string;
  periodStart: string;
}

export const FleetBudgetTrackingRequiredFields = [
  'budgetName', 'allocatedAmount', 'spentAmount', 'periodStart'
] as const;

export function validateFleetBudgetTracking(
  value: Partial<FleetBudgetTracking>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of FleetBudgetTrackingRequiredFields) {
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
