 /**
  * Add preventive maintenance schedules
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface PreventiveMaintenance {
  vehicleId: string;
  maintenanceType: string;
  dueAt: string;
  intervalDays: string;
}

export const PreventiveMaintenanceRequiredFields = [
  'vehicleId', 'maintenanceType', 'dueAt', 'intervalDays'
] as const;

export function validatePreventiveMaintenance(
  value: Partial<PreventiveMaintenance>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of PreventiveMaintenanceRequiredFields) {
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
