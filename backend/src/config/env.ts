/** Runtime environment configuration with safe defaults. */

export const ENV = {
  PORT: Number(process.env.PORT ?? 4000),
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  /** How long to serve a cached notifications response before re-fetching (ms). */
  CACHE_TTL_MS: Number(process.env.CACHE_TTL_MS ?? 30_000),
  /** CORS origin allowed for frontend dev server. */
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
} as const;
