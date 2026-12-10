 /**
  * Add vehicle defect reporting
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface VehicleDefectReports {
  vehicleId: string;
  reportedBy: string;
  defectDescription: string;
  reportedAt: string;
}

export const VehicleDefectReportsRequiredFields = [
  'vehicleId', 'reportedBy', 'defectDescription', 'reportedAt'
] as const;

export function validateVehicleDefectReports(
  value: Partial<VehicleDefectReports>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of VehicleDefectReportsRequiredFields) {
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
