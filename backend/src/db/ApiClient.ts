import { Log } from '@app/logger';
import { API_CONFIG } from '@app/logger';
import { getValidToken } from '@app/logger';
import type { RawNotification } from '../types';
import { ENV } from '../config/env';

interface CacheEntry {
  data: RawNotification[];
  fetchedAt: number;
}

export class ApiClient {
  private cache: CacheEntry | null = null;

  async fetchNotifications(): Promise<RawNotification[]> {
    const operationId = this.generateOperationId();
    const nowMs = Date.now();

    if (
      this.cache !== null &&
      nowMs - this.cache.fetchedAt < ENV.CACHE_TTL_MS
    ) {
      const ageMs = nowMs - this.cache.fetchedAt;
      Log(
        'backend',
        'debug',
        'db',
        `[${operationId}] Cache hit \u2014 returning ${this.cache.data.length} notifications (age=${ageMs}ms)`,
      );
      return this.cache.data;
    }

    Log(
      'backend',
      'info',
      'db',
      `[${operationId}] Cache miss \u2014 fetching fresh notifications from evaluation API`,
    );

    let token: string;
    try {
      token = await getValidToken();
    } catch (err) {
      Log(
        'backend',
        'error',
        'db',
        `[${operationId}] Token acquisition failed: ${(err as Error).message}`,
      );
      throw err;
    }

    let response: Response;
    try {
      response = await fetch(API_CONFIG.notificationsEndpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (networkErr) {
      Log(
        'backend',
        'error',
        'db',
        `[${operationId}] Network failure reaching evaluation API: ${(networkErr as Error).message}`,
      );
      throw networkErr;
    }

    if (!response.ok) {
      const body = await response.text().catch(() => '');
      Log(
        'backend',
        'error',
        'db',
        `[${operationId}] Evaluation API returned HTTP ${response.status}: ${body}`,
      );
      throw new Error(`Upstream API error \u2014 HTTP ${response.status}: ${body}`);
    }

    const payload = await response.json() as { notifications: RawNotification[] };
    const notifications = payload.notifications ?? [];

    Log(
      'backend',
      'info',
      'db',
      `[${operationId}] Fetched ${notifications.length} notifications; updating in-memory cache`,
    );

    this.cache = { data: notifications, fetchedAt: nowMs };
    return notifications;
  }

  invalidateCache(): void {
    this.cache = null;
    Log('backend', 'debug', 'db', 'In-memory cache invalidated');
  }

  private generateOperationId(): string {
    return Math.random().toString(36).slice(2, 10).toUpperCase();
  }
}

export const apiClient = new ApiClient();
