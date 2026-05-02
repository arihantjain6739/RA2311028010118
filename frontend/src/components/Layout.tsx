import React from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import {
  AppBar,
  Box,
  Container,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from '@mui/material';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import ViewListOutlinedIcon from '@mui/icons-material/ViewListOutlined';
import FilterListIcon from '@mui/icons-material/FilterList';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps): React.ReactElement {
  const router   = useRouter();
  const activeTab = router.pathname === '/priority' ? 1 : 0;

  return (
    <Box sx={{ minHeight: '100vh' }}>

      <AppBar position="sticky" component="header">
        <Toolbar disableGutters sx={{ px: { xs: 2, sm: 3 } }}>

          {/* Brand mark */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mr: 4 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '9px',
                background: '#1e40af',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <NotificationsNoneOutlinedIcon sx={{ fontSize: 18, color: '#fff' }} />
            </Box>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontSize: '0.9375rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#0f172a',
                whiteSpace: 'nowrap',
              }}
            >
              Notification Centre
            </Typography>
          </Box>

          {/* Spacer */}
          <Box sx={{ flex: 1 }} />

          {/* Navigation tabs */}
          <Tabs
            value={activeTab}
            aria-label="primary navigation"
            sx={{ minHeight: 60 }}
          >
            <Tab
              label="All Notifications"
              icon={<ViewListOutlinedIcon sx={{ fontSize: 17 }} />}
              iconPosition="start"
              component={NextLink}
              href="/"
              sx={{ gap: 0.75 }}
            />
            <Tab
              label="Priority Inbox"
              icon={<FilterListIcon sx={{ fontSize: 17 }} />}
              iconPosition="start"
              component={NextLink}
              href="/priority"
              sx={{ gap: 0.75 }}
            />
          </Tabs>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="lg"
        component="main"
        sx={{ pt: 4, pb: 8 }}
      >
        {children}
      </Container>
    </Box>
  );
}

