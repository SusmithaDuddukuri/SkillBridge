/**
 * Add skill assessment attempt history
 *
 * Standalone SkillBridge feature foundation.
 * This module is not automatically connected to the application UI,
 * API, authentication, or database.
 */

export const featureDefinition = Object.freeze({
  name: "skill-assessment-attempts",
  title: "Add skill assessment attempt history"
});

export const requiredFields = Object.freeze([
  'userId', 'skillId', 'score', 'attemptedAt'
]);

export function validateFeatureRecord(value) {
  const errors = [];

  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return {
      valid: false,
      errors: ["A feature record object is required."]
    };
  }

  for (const field of requiredFields) {
    const fieldValue = value[field];

    if (
      typeof fieldValue !== "string" ||
      fieldValue.trim().length === 0
    ) {
      errors.push(field + " is required and must be a non-empty string.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
