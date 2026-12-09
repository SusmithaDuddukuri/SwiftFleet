const feature = {
  id: "driver-management",
  title: "Add driver profile and qualification management",
  description: "Defines driver profiles with licence details, contact information, and qualifications.",
  requiredFields: ["driverId","fullName","licenceNumber","licenceExpiry","phone"],
  allowedStatuses: ["active","inactive","suspended"],
  events: ["driver.created","driver.updated","driver.suspended"]
};

export function validateRecord(record) {
  const errors = [];

  if (!record || typeof record !== "object" || Array.isArray(record)) {
    return { valid: false, errors: ["A record object is required."] };
  }

  for (const field of feature.requiredFields) {
    const value = record[field];

    if (value === undefined || value === null || value === "") {
      errors.push(field + " is required.");
    }
  }

  if (
    record.status !== undefined &&
    !feature.allowedStatuses.includes(record.status)
  ) {
    errors.push("status must be one of: " + feature.allowedStatuses.join(", "));
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export function createRecord(input, options = {}) {
  const validation = validateRecord(input);

  if (!validation.valid) {
    throw new Error(validation.errors.join(" "));
  }

  return {
    ...input,
    createdAt: options.createdAt ?? new Date().toISOString()
  };
}

export function isSupportedEvent(eventName) {
  return feature.events.includes(eventName);
}

export function getFeatureDefinition() {
  return {
    ...feature,
    requiredFields: [...feature.requiredFields],
    allowedStatuses: [...feature.allowedStatuses],
    events: [...feature.events]
  };
}
