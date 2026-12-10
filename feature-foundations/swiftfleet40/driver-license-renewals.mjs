 /**
  * Add driver license renewal tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface DriverLicenseRenewals {
  driverId: string;
  licenseNumber: string;
  expiresAt: string;
  renewalStatus: string;
}

export const DriverLicenseRenewalsRequiredFields = [
  'driverId', 'licenseNumber', 'expiresAt', 'renewalStatus'
] as const;

export function validateDriverLicenseRenewals(
  value: Partial<DriverLicenseRenewals>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of DriverLicenseRenewalsRequiredFields) {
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
