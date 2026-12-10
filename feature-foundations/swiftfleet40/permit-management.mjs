 /**
  * Add fleet permit management
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface PermitManagement {
  vehicleId: string;
  permitType: string;
  issuedAt: string;
  expiresAt: string;
}

export const PermitManagementRequiredFields = [
  'vehicleId', 'permitType', 'issuedAt', 'expiresAt'
] as const;

export function validatePermitManagement(
  value: Partial<PermitManagement>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of PermitManagementRequiredFields) {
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
