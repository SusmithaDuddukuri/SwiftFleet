 /**
  * Add tire inspection records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface TireInspections {
  vehicleId: string;
  tireCode: string;
  treadDepth: string;
  inspectedAt: string;
}

export const TireInspectionsRequiredFields = [
  'vehicleId', 'tireCode', 'treadDepth', 'inspectedAt'
] as const;

export function validateTireInspections(
  value: Partial<TireInspections>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of TireInspectionsRequiredFields) {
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
