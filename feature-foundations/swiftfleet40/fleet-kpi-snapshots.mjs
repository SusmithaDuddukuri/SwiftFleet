 /**
  * Add fleet KPI snapshot records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface FleetKpiSnapshots {
  metricName: string;
  metricValue: string;
  periodStart: string;
  periodEnd: string;
}

export const FleetKpiSnapshotsRequiredFields = [
  'metricName', 'metricValue', 'periodStart', 'periodEnd'
] as const;

export function validateFleetKpiSnapshots(
  value: Partial<FleetKpiSnapshots>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of FleetKpiSnapshotsRequiredFields) {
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
