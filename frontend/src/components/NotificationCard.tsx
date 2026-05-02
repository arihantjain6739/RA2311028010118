import React from 'react';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Tooltip,
  Typography,
} from '@mui/material';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import type { Notification, ScoredNotification } from '../types/notification';

const TYPE_CONFIG = {
  Placement: { color: '#047857', label: 'Placement', Icon: WorkOutlineIcon },
  Result:    { color: '#1e40af', label: 'Result',    Icon: AssignmentTurnedInOutlinedIcon },
  Event:     { color: '#b45309', label: 'Event',     Icon: EventOutlinedIcon },
} as const;

function formatTs(raw: string): string {
  try {
    const d = new Date(raw.replace(' ', 'T'));
    return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return raw;
  }
}

interface NotificationCardProps {
  notification: Notification | ScoredNotification;
  isRead:       boolean;
  onRead:       (id: string) => void;
  showScore?:   boolean;
  rankLabel?:   string;
}

export function NotificationCard({
  notification,
  isRead,
  onRead,
  showScore = false,
  rankLabel,
}: NotificationCardProps): React.ReactElement {
  const cfg   = TYPE_CONFIG[notification.Type as keyof typeof TYPE_CONFIG] ?? TYPE_CONFIG.Event;
  const score = 'priorityScore' in notification ? (notification as ScoredNotification).priorityScore : null;

  return (
    <Card
      sx={{
        mb: 1,
        background: '#fff',
        border: '1px solid',
        borderColor: isRead ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.10)',
        borderLeft: `3px solid ${isRead ? 'rgba(0,0,0,0.08)' : cfg.color}`,
        borderRadius: '8px',
        boxShadow: 'none',
        opacity: isRead ? 0.65 : 1,
        transition: 'background 0.15s, border-color 0.15s',
        backdropFilter: 'none',
        '&:hover': {
          background: '#fafafa',
          borderColor: isRead ? 'rgba(0,0,0,0.08)' : 'rgba(0,0,0,0.14)',
          boxShadow: 'none',
          transform: 'none',
        },
      }}
    >
      <CardActionArea
        onClick={() => onRead(notification.ID)}
        disableRipple
        sx={{
          '& .MuiCardActionArea-focusHighlight': { display: 'none' },
          '&:hover .MuiCardActionArea-focusHighlight': { display: 'none' },
        }}
        aria-label={`Notification: ${notification.Message}`}
      >
        <CardContent sx={{ p: '12px 16px !important' }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>

            <cfg.Icon
              sx={{
                fontSize: 17,
                color: isRead ? 'text.disabled' : cfg.color,
                mt: '3px',
                flexShrink: 0,
              }}
            />

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: isRead ? 400 : 500,
                  color: isRead ? 'text.secondary' : 'text.primary',
                  lineHeight: 1.5,
                  mb: 0.5,
                }}
              >
                {notification.Message}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Typography
                  variant="caption"
                  sx={{ color: cfg.color, fontWeight: 500, opacity: isRead ? 0.6 : 1 }}
                >
                  {cfg.label}
                </Typography>

                <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                  {formatTs(notification.Timestamp)}
                </Typography>

                {showScore && score !== null && (
                  <Tooltip title="Priority score">
                    <Typography
                      variant="caption"
                      sx={{ color: 'text.disabled', cursor: 'help' }}
                    >
                      {score.toExponential(2)}
                    </Typography>
                  </Tooltip>
                )}

                {rankLabel && (
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.disabled', ml: 'auto' }}
                  >
                    {rankLabel}
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

