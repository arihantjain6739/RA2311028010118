import useSWR from 'swr';
import { useCallback, useState } from 'react';
import { getNotifications } from '../lib/notificationsApi';
import { logger } from '../lib/logger';
import type { NotificationType, PaginatedResponse } from '../types/notification';

interface UseNotificationsParams {
  page?: number;
  limit?: number;
  type?: NotificationType | '';
}

interface UseNotificationsReturn {
  data: PaginatedResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refresh: () => void;
}

export function useNotifications(
  params: UseNotificationsParams = {},
): UseNotificationsReturn {
  const { page = 1, limit = 20, type = '' } = params;
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const key = `notifications-${page}-${limit}-${type}`;

  const fetcher = useCallback(async () => {
    logger.info('hook', `useNotifications fetching — page=${page} limit=${limit} type=${type || 'all'}`);
    try {
      const result = await getNotifications({ page, limit, type: type as NotificationType | '' });
      setErrorMessage(null);
      logger.debug('hook', `useNotifications received ${result.data.length}/${result.total} items`);
      return result;
    } catch (err) {
      const msg = (err as Error).message;
      setErrorMessage(msg);
      logger.error('hook', `useNotifications fetch failed — ${msg}`);
      throw err;
    }
  }, [page, limit, type]);

  const { data, error, isLoading, mutate } = useSWR<PaginatedResponse>(
    key,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 10_000,
    },
  );

  return {
    data,
    isLoading,
    isError: !!error,
    errorMessage,
    refresh: () => { void mutate(); },
  };
}
