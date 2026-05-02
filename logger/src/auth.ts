import { API_CONFIG, AUTH_CREDENTIALS, QUEUE_CONFIG } from './config';
import type { TokenResponse } from './types';

interface TokenState {
  accessToken: string;
  /** Absolute UNIX timestamp (seconds) at which the token expires. */
  expiresAt: number;
}

let cached: TokenState | null = null;

export async function getValidToken(): Promise<string> {
  const nowSecs = Math.floor(Date.now() / 1000);

  if (
    cached !== null &&
    cached.expiresAt > nowSecs + QUEUE_CONFIG.tokenRefreshBufferSecs
  ) {
    return cached.accessToken;
  }

  const response = await fetch(API_CONFIG.authEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(AUTH_CREDENTIALS),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(
      `[Logger/Auth] Token refresh failed — HTTP ${response.status}: ${body}`,
    );
  }

  const data: TokenResponse = await response.json();

  cached = {
    accessToken: data.access_token,
    // The service returns an absolute UNIX timestamp as `expires_in`
    expiresAt: data.expires_in,
  };

  return cached.accessToken;
}

export function clearTokenCache(): void {
  cached = null;
}
