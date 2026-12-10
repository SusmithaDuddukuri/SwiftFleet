 /**
  * Add vehicle breakdown recovery tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface BreakdownRecovery {
  vehicleId: string;
  incidentId: string;
  recoveryProvider: string;
  recoveredAt: string;
}

export const BreakdownRecoveryRequiredFields = [
  'vehicleId', 'incidentId', 'recoveryProvider', 'recoveredAt'
] as const;

export function validateBreakdownRecovery(
  value: Partial<BreakdownRecovery>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of BreakdownRecoveryRequiredFields) {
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
