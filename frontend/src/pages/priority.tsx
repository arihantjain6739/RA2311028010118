import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import SyncIcon from '@mui/icons-material/Sync';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import TuneIcon from '@mui/icons-material/Tune';
import { Layout } from '../components/Layout';
import { TopNToggle } from '../components/FilterBar';
import { NotificationCard } from '../components/NotificationCard';
import { usePriorityNotifications } from '../hooks/usePriorityNotifications';
import { useReadStatus } from '../contexts/ReadStatusContext';
import { logger } from '../lib/logger';

const TYPE_PILL: Record<string, { bg: string; color: string }> = {
  Placement: { bg: 'rgba(4,120,87,0.10)',  color: '#047857' },
  Result:    { bg: 'rgba(30,64,175,0.10)', color: '#1e40af' },
  Event:     { bg: 'rgba(180,83,9,0.10)',  color: '#b45309' },
};

export default function PriorityInboxPage(): React.ReactElement {
  const [topN, setTopN] = useState(10);

  const { data, isLoading, isError, errorMessage, refresh } = usePriorityNotifications(topN);
  const { isRead, markRead, markAllRead } = useReadStatus();

  useEffect(() => { logger.info('page', 'Priority Inbox page loaded'); }, []);
  useEffect(() => { logger.info('page', `Priority Inbox top-N set to ${topN}`); }, [topN]);

  function handleTopNChange(n: number): void {
    setTopN(n);
    logger.info('component', `Top-N changed to ${n}`);
  }

  function handleMarkAllRead(): void {
    if (!data) return;
    const ids = data.data.map((n) => n.ID);
    markAllRead(ids);
    logger.info('component', `Bulk-marked ${ids.length} priority notifications as read`);
  }

  const unreadCount = data ? data.data.filter((n) => !isRead(n.ID)).length : 0;

  const typeCounts = data
    ? (['Placement', 'Result', 'Event'] as const).reduce<Record<string, number>>((acc, t) => {
        const c = data.data.filter((n) => n.Type === t).length;
        if (c > 0) acc[t] = c;
        return acc;
      }, {})
    : {};

  return (
    <>
      <Head>
        <title>Priority Inbox — Notification Centre</title>
      </Head>
      <Layout>
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h4" component="h1" sx={{ mb: 0.5 }}>
                Priority Inbox
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {data
                  ? `${unreadCount} unread \u00b7 top ${data.n} by score \u00b7 ${data.strategy}`
                  : isLoading ? 'Loading\u2026' : 'No data'}
              </Typography>
            </Box>
            <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center">
              <Button variant="outlined" size="small" startIcon={<DoneAllIcon sx={{ fontSize: 16 }} />} onClick={handleMarkAllRead} disabled={unreadCount === 0 || isLoading}>
                Mark all read
              </Button>
              <Button variant="outlined" size="small" startIcon={isLoading ? <CircularProgress size={13} sx={{ color: 'inherit' }} /> : <SyncIcon sx={{ fontSize: 16 }} />} onClick={() => refresh()} disabled={isLoading}>
                Refresh
              </Button>
            </Stack>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 2.5, px: 2, py: 1.5, borderRadius: '8px', background: '#fff', border: '1px solid rgba(0,0,0,0.08)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TuneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <TopNToggle n={topN} onChange={handleTopNChange} />
          </Box>
          <Box sx={{ flex: 1 }} />
          {Object.entries(typeCounts).map(([t, count]) => {
            const style = TYPE_PILL[t] ?? TYPE_PILL.Event;
            return (
              <Chip key={t} label={`${t}: ${count}`} size="small" sx={{ background: style.bg, color: style.color, border: `1px solid ${style.color}26`, fontWeight: 600, fontSize: '0.72rem' }} />
            );
          })}
        </Box>

        {isError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMessage ?? 'Failed to load priority notifications. Is the backend running?'}
          </Alert>
        )}

        {isLoading && (
          <Stack gap={1.5}>
            {Array.from({ length: topN }).map((_, i) => (
              <Skeleton key={i} variant="rounded" height={78} />
            ))}
          </Stack>
        )}

        {!isLoading && data && (
          <>
            {data.data.length === 0 ? (
              <Alert severity="info">No notifications available.</Alert>
            ) : (
              data.data.map((notification, idx) => (
                <NotificationCard
                  key={notification.ID}
                  notification={notification}
                  isRead={isRead(notification.ID)}
                  onRead={markRead}
                  showScore
                  rankLabel={`#${idx + 1}`}
                />
              ))
            )}
          </>
        )}
      </Layout>
    </>
  );
}
