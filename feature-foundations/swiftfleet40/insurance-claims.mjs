 /**
  * Add fleet insurance claim tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface InsuranceClaims {
  vehicleId: string;
  claimNumber: string;
  incidentDate: string;
  claimStatus: string;
}

export const InsuranceClaimsRequiredFields = [
  'vehicleId', 'claimNumber', 'incidentDate', 'claimStatus'
] as const;

export function validateInsuranceClaims(
  value: Partial<InsuranceClaims>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of InsuranceClaimsRequiredFields) {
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
