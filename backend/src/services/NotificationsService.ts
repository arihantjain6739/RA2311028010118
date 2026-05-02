import { Log } from '@app/logger';
import { apiClient } from '../db/ApiClient';
import { selectTopN } from './PriorityHeap';
import type {
  RawNotification,
  PaginatedNotifications,
  PriorityNotifications,
} from '../types';

export class NotificationsService {
  async getPaginated(
    page: number,
    limit: number,
    type?: string,
  ): Promise<PaginatedNotifications> {
    const safePage = Math.max(1, page);
    const safeLimit = Math.min(Math.max(1, limit), 100);
    const opId = this.opId();

    Log(
      'backend',
      'info',
      'service',
      `[${opId}] getPaginated called â€” page=${safePage} limit=${safeLimit} type=${type ?? 'all'}`,
    );

    const all = await apiClient.fetchNotifications();

    // â”€â”€ Filter â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const filtered =
      type && ['Placement', 'Result', 'Event'].includes(type)
        ? all.filter((n) => n.Type === type)
        : all;

    if (type && filtered.length === 0) {
      Log(
        'backend',
        'warn',
        'service',
        `[${opId}] Type filter "${type}" returned 0 results out of ${all.length} total`,
      );
    }

    // â”€â”€ Paginate â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const total = filtered.length;
    const totalPages = Math.ceil(total / safeLimit);
    const offset = (safePage - 1) * safeLimit;
    const data = filtered.slice(offset, offset + safeLimit);

    Log(
      'backend',
      'debug',
      'service',
      `[${opId}] Returning page ${safePage}/${totalPages} â€” ${data.length} items (${total} total after filter)`,
    );

    return { data, total, page: safePage, limit: safeLimit, totalPages };
  }

  async getTopPriority(n: number): Promise<PriorityNotifications> {
    const safeN = Math.min(Math.max(1, n), 50);
    const opId = this.opId();

    Log(
      'backend',
      'info',
      'service',
      `[${opId}] getTopPriority called â€” n=${safeN}`,
    );

    const all: RawNotification[] = await apiClient.fetchNotifications();

    Log(
      'backend',
      'debug',
      'service',
      `[${opId}] Running min-heap selection over ${all.length} notifications for top-${safeN}`,
    );

    const ranked = selectTopN(all, safeN);

    const typeBreakdown = ranked.reduce<Record<string, number>>(
      (acc, n) => ({ ...acc, [n.Type]: (acc[n.Type] ?? 0) + 1 }),
      {},
    );

    Log(
      'backend',
      'info',
      'service',
      `[${opId}] Top-${safeN} selected â€” breakdown: ${JSON.stringify(typeBreakdown)}`,
    );

    return {
      data: ranked,
      n: safeN,
      strategy: 'min-heap O(m log n)',
    };
  }

  async refreshCache(): Promise<{ invalidated: true; fetchedCount: number }> {
    const opId = this.opId();
    Log('backend', 'info', 'service', `[${opId}] Cache refresh requested`);

    apiClient.invalidateCache();
    const fresh = await apiClient.fetchNotifications();

    Log(
      'backend',
      'info',
      'service',
      `[${opId}] Cache refreshed â€” ${fresh.length} notifications loaded`,
    );

    return { invalidated: true, fetchedCount: fresh.length };
  }

  private opId(): string {
    return Math.random().toString(36).slice(2, 9).toUpperCase();
  }
}

export const notificationsService = new NotificationsService();
