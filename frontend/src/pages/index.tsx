import React, { useCallback, useEffect, useState } from "react";
import Head from "next/head";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import SyncIcon from "@mui/icons-material/Sync";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { Layout } from "../components/Layout";
import { FilterBar } from "../components/FilterBar";
import { NotificationCard } from "../components/NotificationCard";
import { PaginationControls } from "../components/PaginationControls";
import { useNotifications } from "../hooks/useNotifications";
import { useReadStatus } from "../contexts/ReadStatusContext";
import { refreshCache } from "../lib/notificationsApi";
import { logger } from "../lib/logger";
import type { NotificationType } from "../types/notification";

export default function AllNotificationsPage(): React.ReactElement {
  const [page,         setPage]         = useState(1);
  const [limit,        setLimit]        = useState(20);
  const [type,         setType]         = useState<NotificationType | "">("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { data, isLoading, isError, errorMessage, refresh } = useNotifications({ page, limit, type });
  const { isRead, markRead, markAllRead } = useReadStatus();

  useEffect(() => { logger.info("page", "All Notifications page loaded"); }, []);
  useEffect(() => {
    logger.debug("page", `Filter: type=${type || "all"} limit=${limit} page=${page}`);
  }, [type, limit, page]);

  function handleTypeChange(v: NotificationType | ""): void {
    setType(v);
    setPage(1);
    logger.info("component", `Type filter set to "${v || "all"}"`);
  }

  function handleLimitChange(v: number): void {
    setLimit(v);
    setPage(1);
    logger.info("component", `Limit changed to ${v}`);
  }

  function handlePageChange(v: number): void {
    setPage(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
    logger.debug("component", `Page changed to ${v}`);
  }

  const handleMarkAllRead = useCallback(() => {
    if (!data) return;
    const ids = data.data.map((n) => n.ID);
    markAllRead(ids);
    logger.info("component", `Marked ${ids.length} notifications as read`);
  }, [data, markAllRead]);

  async function handleRefresh(): Promise<void> {
    setIsRefreshing(true);
    logger.info("component", "Manual refresh triggered");
    try { await refreshCache(); refresh(); }
    finally { setIsRefreshing(false); }
  }

  const unreadCount = data ? data.data.filter((n) => !isRead(n.ID)).length : 0;

  return (
    <>
      <Head>
        <title>All Notifications — Notification Centre</title>
      </Head>
      <Layout>
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
            <Box>
              <Typography variant="h4" component="h1" sx={{ mb: 0.5 }}>
                All Notifications
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {data
                  ? `${unreadCount} unread \u00b7 ${data.total} total`
                  : isLoading ? "Loading\u2026" : "No data"}
              </Typography>
            </Box>
            <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center">
              <Button variant="outlined" size="small" startIcon={<DoneAllIcon sx={{ fontSize: 16 }} />} onClick={handleMarkAllRead} disabled={unreadCount === 0 || isLoading}>
                Mark page read
              </Button>
              <Button variant="outlined" size="small" startIcon={isRefreshing ? <CircularProgress size={13} sx={{ color: "inherit" }} /> : <SyncIcon sx={{ fontSize: 16 }} />} onClick={() => void handleRefresh()} disabled={isRefreshing}>
                Refresh
              </Button>
            </Stack>
          </Box>
        </Box>

        <FilterBar type={type} onTypeChange={handleTypeChange} limit={limit} onLimitChange={handleLimitChange} />

        {isError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMessage ?? "Failed to load notifications. Is the backend running?"}
          </Alert>
        )}

        {isLoading && (
          <Stack gap={1.5}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} variant="rounded" height={78} />
            ))}
          </Stack>
        )}

        {!isLoading && data && (
          <>
            {data.data.length === 0 ? (
              <Alert severity="info">No notifications match the current filter.</Alert>
            ) : (
              data.data.map((notification) => (
                <NotificationCard
                  key={notification.ID}
                  notification={notification}
                  isRead={isRead(notification.ID)}
                  onRead={markRead}
                />
              ))
            )}
            <PaginationControls
              page={data.page}
              totalPages={data.totalPages}
              total={data.total}
              limit={data.limit}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </Layout>
    </>
  );
}
