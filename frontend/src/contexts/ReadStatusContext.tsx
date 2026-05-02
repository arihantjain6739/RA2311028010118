import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { logger } from '../lib/logger';

const STORAGE_KEY = 'notification_read_ids';

interface ReadStatusContextValue {
  isRead: (id: string) => boolean;
  markRead: (id: string) => void;
  markAllRead: (ids: string[]) => void;
  readCount: number;
}

const ReadStatusContext = createContext<ReadStatusContextValue | null>(null);

function loadFromStorage(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return new Set<string>(JSON.parse(raw) as string[]);
  } catch {
    // ignore
  }
  return new Set<string>();
}

function saveToStorage(ids: Set<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // ignore
  }
}

export function ReadStatusProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const stored = loadFromStorage();
    setReadIds(stored);
    logger.debug('store', `ReadStatus hydrated — ${stored.size} read notifications loaded`);
  }, []);

  const markRead = useCallback((id: string) => {
    setReadIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      saveToStorage(next);
      logger.debug('store', `Notification ${id} marked as read`);
      return next;
    });
  }, []);

  const markAllRead = useCallback((ids: string[]) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.add(id));
      saveToStorage(next);
      logger.info('store', `Marked ${ids.length} notifications as read (bulk)`);
      return next;
    });
  }, []);

  const isRead = useCallback(
    (id: string) => readIds.has(id),
    [readIds],
  );

  return (
    <ReadStatusContext.Provider
      value={{ isRead, markRead, markAllRead, readCount: readIds.size }}
    >
      {children}
    </ReadStatusContext.Provider>
  );
}

export function useReadStatus(): ReadStatusContextValue {
  const ctx = useContext(ReadStatusContext);
  if (!ctx) throw new Error('useReadStatus must be used within ReadStatusProvider');
  return ctx;
}
