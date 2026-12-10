 /**
  * Add fleet insurance policy records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface InsurancePolicyTracking {
  vehicleId: string;
  policyNumber: string;
  provider: string;
  expiresAt: string;
}

export const InsurancePolicyTrackingRequiredFields = [
  'vehicleId', 'policyNumber', 'provider', 'expiresAt'
] as const;

export function validateInsurancePolicyTracking(
  value: Partial<InsurancePolicyTracking>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of InsurancePolicyTrackingRequiredFields) {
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
