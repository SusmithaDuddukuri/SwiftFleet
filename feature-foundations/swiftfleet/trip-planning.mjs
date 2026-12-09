const feature = {
  id: "trip-planning",
  title: "Add trip planning and scheduling",
  description: "Defines trip plans with origin, destination, planned distance, and schedule.",
  requiredFields: ["tripId","origin","destination","plannedStart","plannedEnd"],
  allowedStatuses: ["planned","approved","cancelled"],
  events: ["trip.created","trip.updated","trip.approved"]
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
