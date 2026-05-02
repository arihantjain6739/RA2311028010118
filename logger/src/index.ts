import { validateLogEntry } from './validator';
import { logQueue } from './queue';
import type { Stack, Level, Package } from './types';

export type {
  Stack,
  Level,
  Package,
  BackendPackage,
  FrontendPackage,
  LogEntry,
  ValidationResult,
} from './types';
export { BACKEND_PACKAGES, FRONTEND_PACKAGES } from './types';
export { API_CONFIG, AUTH_CREDENTIALS, QUEUE_CONFIG } from './config';
export { logQueue } from './queue';
export { getValidToken, clearTokenCache } from './auth';

export function Log(
  stack: Stack,
  level: Level,
  pkg: Package,
  message: string,
): void {
  const validation = validateLogEntry(stack, level, pkg, message);

  if (!validation.valid) {
    throw new TypeError(
      `[Logger] Invalid log call — ${validation.errors.join('; ')}`,
    );
  }

  logQueue.enqueue({
    stack,
    level,
    package: pkg,
    message,
    retries: 0,
    enqueuedAt: Date.now(),
  });
}
