 /**
  * Add driver incident review records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface DriverIncidentReviews {
  driverId: string;
  incidentId: string;
  reviewStatus: string;
  reviewedAt: string;
}

export const DriverIncidentReviewsRequiredFields = [
  'driverId', 'incidentId', 'reviewStatus', 'reviewedAt'
] as const;

export function validateDriverIncidentReviews(
  value: Partial<DriverIncidentReviews>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of DriverIncidentReviewsRequiredFields) {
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
