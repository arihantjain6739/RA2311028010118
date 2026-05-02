export const API_CONFIG = {
  baseUrl: 'http://20.207.122.201/evaluation-service',
  get logsEndpoint() {
    return `${this.baseUrl}/logs`;
  },
  get authEndpoint() {
    return `${this.baseUrl}/auth`;
  },
  get notificationsEndpoint() {
    return `${this.baseUrl}/notifications`;
  },
} as const;

/** Credentials for the evaluation service. */
export const AUTH_CREDENTIALS = {
  email: 'aj6628@srmist.edu.in',
  name: 'arihant jain',
  rollNo: 'ra2311028010118',
  accessCode: 'QkbpxH',
  clientID: '7be93978-887a-431d-9c40-1b29dcb0522d',
  clientSecret: 'wHeNWRJkYzWsZDrj',
} as const;

/** Queue / retry behaviour. */
export const QUEUE_CONFIG = {
  maxSize: 500,
  flushIntervalMs: 2_000,
  maxRetries: 3,
  retryBaseDelayMs: 500,
  tokenRefreshBufferSecs: 60,
} as const;
