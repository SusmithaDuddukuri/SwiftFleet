 /**
  * Add fleet roadside assistance records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface RoadsideAssistance {
  vehicleId: string;
  provider: string;
  requestType: string;
  requestedAt: string;
}

export const RoadsideAssistanceRequiredFields = [
  'vehicleId', 'provider', 'requestType', 'requestedAt'
] as const;

export function validateRoadsideAssistance(
  value: Partial<RoadsideAssistance>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of RoadsideAssistanceRequiredFields) {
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
