 /**
  * Add fuel consumption anomaly rules
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface FuelAnomalyDetection {
  vehicleId: string;
  expectedConsumption: string;
  actualConsumption: string;
  observedAt: string;
}

export const FuelAnomalyDetectionRequiredFields = [
  'vehicleId', 'expectedConsumption', 'actualConsumption', 'observedAt'
] as const;

export function validateFuelAnomalyDetection(
  value: Partial<FuelAnomalyDetection>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of FuelAnomalyDetectionRequiredFields) {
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
