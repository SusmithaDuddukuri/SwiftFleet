 /**
  * Add vehicle geofence event tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface VehicleGeofenceEvents {
  vehicleId: string;
  geofenceId: string;
  eventType: string;
  occurredAt: string;
}

export const VehicleGeofenceEventsRequiredFields = [
  'vehicleId', 'geofenceId', 'eventType', 'occurredAt'
] as const;

export function validateVehicleGeofenceEvents(
  value: Partial<VehicleGeofenceEvents>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of VehicleGeofenceEventsRequiredFields) {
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
