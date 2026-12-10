 /**
  * Add vehicle registration renewal tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface RegistrationRenewals {
  vehicleId: string;
  registrationNumber: string;
  expiresAt: string;
  renewalStatus: string;
}

export const RegistrationRenewalsRequiredFields = [
  'vehicleId', 'registrationNumber', 'expiresAt', 'renewalStatus'
] as const;

export function validateRegistrationRenewals(
  value: Partial<RegistrationRenewals>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of RegistrationRenewalsRequiredFields) {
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
