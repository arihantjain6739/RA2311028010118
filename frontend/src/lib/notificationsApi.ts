import { logger } from './logger';
import type { PaginatedResponse, PriorityResponse, NotificationType } from '../types/notification';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:4000';


async function apiFetch<T>(path: string, label: string): Promise<T> {
  const url = `${BACKEND_URL}${path}`;

  logger.info('api', `Fetching ${label} — GET ${url}`);

  const response = await fetch(url);

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    logger.error(
      'api',
      `${label} failed — HTTP ${response.status}: ${body.slice(0, 200)}`,
    );
    throw new Error(`API error ${response.status}: ${body}`);
  }

  const data: T = await response.json();
  logger.debug('api', `${label} succeeded — received response from ${path}`);
  return data;
}


export interface GetNotificationsParams {
  page?: number;
  limit?: number;
  type?: NotificationType | '';
}

export async function getNotifications(
  params: GetNotificationsParams = {},
): Promise<PaginatedResponse> {
  const { page = 1, limit = 20, type = '' } = params;
  const qs = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    ...(type ? { type } : {}),
  });
  return apiFetch<PaginatedResponse>(
    `/api/notifications?${qs}`,
    `notifications page=${page} limit=${limit} type=${type || 'all'}`,
  );
}

export async function getPriorityNotifications(
  n = 10,
): Promise<PriorityResponse> {
  return apiFetch<PriorityResponse>(
    `/api/notifications/priority?n=${n}`,
    `priority-inbox n=${n}`,
  );
}

export async function refreshCache(): Promise<void> {
  logger.info('api', 'Triggering backend cache invalidation');
  const response = await fetch(`${BACKEND_URL}/api/notifications/refresh`, {
    method: 'POST',
  });
  if (!response.ok) {
    logger.warn('api', `Cache refresh returned HTTP ${response.status}`);
  } else {
    logger.info('api', 'Backend cache successfully invalidated');
  }
}
