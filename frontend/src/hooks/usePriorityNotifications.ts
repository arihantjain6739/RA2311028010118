import useSWR from 'swr';
import { useCallback, useState } from 'react';
import { getPriorityNotifications } from '../lib/notificationsApi';
import { logger } from '../lib/logger';
import type { PriorityResponse } from '../types/notification';

interface UsePriorityReturn {
  data: PriorityResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refresh: () => void;
}

export function usePriorityNotifications(n: number): UsePriorityReturn {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetcher = useCallback(async () => {
    logger.info('hook', `usePriority fetching top-${n} notifications`);
    try {
      const result = await getPriorityNotifications(n);
      setErrorMessage(null);
      logger.debug(
        'hook',
        `usePriority received ${result.data.length} items — strategy: ${result.strategy}`,
      );
      return result;
    } catch (err) {
      const msg = (err as Error).message;
      setErrorMessage(msg);
      logger.error('hook', `usePriority fetch failed — ${msg}`);
      throw err;
    }
  }, [n]);

  const { data, error, isLoading, mutate } = useSWR<PriorityResponse>(
    `priority-${n}`,
    fetcher,
    {
      revalidateOnFocus: false,
      // Poll every 30 s to pick up new notifications
      refreshInterval: 30_000,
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
