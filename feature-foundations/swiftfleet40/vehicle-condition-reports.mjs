 /**
  * Add vehicle condition reports
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface VehicleConditionReports {
  vehicleId: string;
  conditionRating: string;
  reportedBy: string;
  reportedAt: string;
}

export const VehicleConditionReportsRequiredFields = [
  'vehicleId', 'conditionRating', 'reportedBy', 'reportedAt'
] as const;

export function validateVehicleConditionReports(
  value: Partial<VehicleConditionReports>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of VehicleConditionReportsRequiredFields) {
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
