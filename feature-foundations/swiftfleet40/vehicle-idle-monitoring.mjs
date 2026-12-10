 /**
  * Add vehicle idle time monitoring
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface VehicleIdleMonitoring {
  vehicleId: string;
  idleStartedAt: string;
  idleEndedAt: string;
  location: string;
}

export const VehicleIdleMonitoringRequiredFields = [
  'vehicleId', 'idleStartedAt', 'idleEndedAt', 'location'
] as const;

export function validateVehicleIdleMonitoring(
  value: Partial<VehicleIdleMonitoring>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of VehicleIdleMonitoringRequiredFields) {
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
