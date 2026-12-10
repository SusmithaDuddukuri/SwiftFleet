 /**
  * Add fleet vehicle cleaning schedules
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface VehicleCleaningSchedules {
  vehicleId: string;
  cleaningType: string;
  scheduledAt: string;
  assignedTo: string;
}

export const VehicleCleaningSchedulesRequiredFields = [
  'vehicleId', 'cleaningType', 'scheduledAt', 'assignedTo'
] as const;

export function validateVehicleCleaningSchedules(
  value: Partial<VehicleCleaningSchedules>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of VehicleCleaningSchedulesRequiredFields) {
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
