import React from 'react';
import type { AppProps } from 'next/app';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '../styles/theme';
import { ReadStatusProvider } from '../contexts/ReadStatusContext';
import { logger } from '../lib/logger';

export default function App({ Component, pageProps }: AppProps): React.ReactElement {
  React.useEffect(() => {
    logger.info('page', 'Notification Centre application mounted');
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ReadStatusProvider>
        <Component {...pageProps} />
      </ReadStatusProvider>
    </ThemeProvider>
  );
}
