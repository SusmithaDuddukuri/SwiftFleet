 /**
  * Add vehicle telematics snapshots
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface VehicleTelematics {
  vehicleId: string;
  latitude: string;
  longitude: string;
  recordedAt: string;
}

export const VehicleTelematicsRequiredFields = [
  'vehicleId', 'latitude', 'longitude', 'recordedAt'
] as const;

export function validateVehicleTelematics(
  value: Partial<VehicleTelematics>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of VehicleTelematicsRequiredFields) {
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
