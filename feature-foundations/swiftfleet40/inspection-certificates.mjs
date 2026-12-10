 /**
  * Add vehicle inspection certificate tracking
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface InspectionCertificates {
  vehicleId: string;
  certificateType: string;
  issuedAt: string;
  expiresAt: string;
}

export const InspectionCertificatesRequiredFields = [
  'vehicleId', 'certificateType', 'issuedAt', 'expiresAt'
] as const;

export function validateInspectionCertificates(
  value: Partial<InspectionCertificates>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of InspectionCertificatesRequiredFields) {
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
