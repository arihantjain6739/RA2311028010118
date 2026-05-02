
export type Stack = 'backend' | 'frontend';

export type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal';


export const BACKEND_PACKAGES = [
  'route',
  'controller',
  'service',
  'db',
  'repository',
  'middleware',
] as const;

export const FRONTEND_PACKAGES = [
  'component',
  'page',
  'api',
  'store',
  'hook',
  'util',
] as const;

export type BackendPackage = (typeof BACKEND_PACKAGES)[number];
export type FrontendPackage = (typeof FRONTEND_PACKAGES)[number];
export type Package = BackendPackage | FrontendPackage;


export interface LogEntry {
  stack: Stack;
  level: Level;
  package: Package;
  message: string;
}


export interface LogQueueItem extends LogEntry {
  /** Number of attempted sends so far */
  retries: number;
  /** Unix epoch ms when the item was first enqueued */
  enqueuedAt: number;
}


export interface TokenResponse {
  token_type: string;
  access_token: string;
  /** Absolute UNIX timestamp (seconds) at which the token expires */
  expires_in: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}
