 /**
  * Add vehicle emissions compliance records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface EmissionsCompliance {
  vehicleId: string;
  standardName: string;
  emissionValue: string;
  checkedAt: string;
}

export const EmissionsComplianceRequiredFields = [
  'vehicleId', 'standardName', 'emissionValue', 'checkedAt'
] as const;

export function validateEmissionsCompliance(
  value: Partial<EmissionsCompliance>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of EmissionsComplianceRequiredFields) {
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
