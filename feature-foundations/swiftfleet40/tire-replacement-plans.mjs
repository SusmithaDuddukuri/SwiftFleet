 /**
  * Add tire replacement planning
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface TireReplacementPlans {
  vehicleId: string;
  tireCode: string;
  replacementDueAt: string;
  priority: string;
}

export const TireReplacementPlansRequiredFields = [
  'vehicleId', 'tireCode', 'replacementDueAt', 'priority'
] as const;

export function validateTireReplacementPlans(
  value: Partial<TireReplacementPlans>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of TireReplacementPlansRequiredFields) {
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
