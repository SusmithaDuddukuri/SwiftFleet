 /**
  * Add fuel transaction records
  *
  * Standalone fleet operations feature foundation.
  * This module does not configure UI, API, or database integration.
  */

export interface FuelTransactions {
  vehicleId: string;
  transactionDate: string;
  quantity: string;
  unitPrice: string;
}

export const FuelTransactionsRequiredFields = [
  'vehicleId', 'transactionDate', 'quantity', 'unitPrice'
] as const;

export function validateFuelTransactions(
  value: Partial<FuelTransactions>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of FuelTransactionsRequiredFields) {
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
