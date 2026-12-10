 /**
  * Add vehicle warranty tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface VehicleWarrantyTracking {
  vehicleId: string;
  warrantyProvider: string;
  expiresAt: string;
  coverageType: string;
}

export const VehicleWarrantyTrackingRequiredFields = [
  'vehicleId', 'warrantyProvider', 'expiresAt', 'coverageType'
] as const;

export function validateVehicleWarrantyTracking(
  value: Partial<VehicleWarrantyTracking>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of VehicleWarrantyTrackingRequiredFields) {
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
