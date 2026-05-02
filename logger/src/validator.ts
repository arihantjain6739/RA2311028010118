import {
  type Stack,
  type Level,
  BACKEND_PACKAGES,
  FRONTEND_PACKAGES,
  type ValidationResult,
} from './types';

const VALID_STACKS = new Set<string>(['backend', 'frontend']);
const VALID_LEVELS = new Set<string>(['debug', 'info', 'warn', 'error', 'fatal']);
const VALID_BACKEND_PACKAGES = new Set<string>(BACKEND_PACKAGES);
const VALID_FRONTEND_PACKAGES = new Set<string>(FRONTEND_PACKAGES);

/**
 * Validates all four log entry fields.
 * Returns a result object rather than throwing so callers can decide
 * how to surface errors (throw, warn, discard, etc.).
 */
export function validateLogEntry(
  stack: unknown,
  level: unknown,
  pkg: unknown,
  message: unknown,
): ValidationResult {
  const errors: string[] = [];

  if (typeof stack !== 'string' || !VALID_STACKS.has(stack)) {
    errors.push(
      `Invalid stack "${String(stack)}". Must be one of: ${[...VALID_STACKS].join(', ')}`,
    );
  }

  if (typeof level !== 'string' || !VALID_LEVELS.has(level)) {
    errors.push(
      `Invalid level "${String(level)}". Must be one of: ${[...VALID_LEVELS].join(', ')}`,
    );
  }

  if (typeof message !== 'string' || message.trim().length < 5) {
    errors.push(`message must be a string with at least 5 non-whitespace characters`);
  }

  // Package validation is stack-dependent; only check when stack is valid
  if (errors.length === 0) {
    const validPackages =
      (stack as Stack) === 'backend'
        ? VALID_BACKEND_PACKAGES
        : VALID_FRONTEND_PACKAGES;

    if (typeof pkg !== 'string' || !validPackages.has(pkg)) {
      const allowed =
        (stack as Stack) === 'backend'
          ? [...VALID_BACKEND_PACKAGES]
          : [...VALID_FRONTEND_PACKAGES];
      errors.push(
        `Invalid package "${String(pkg)}" for stack "${String(stack)}". ` +
          `Must be one of: ${allowed.join(', ')}`,
      );
    }
  }

  return { valid: errors.length === 0, errors };
}
