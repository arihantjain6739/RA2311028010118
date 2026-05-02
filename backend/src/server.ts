import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import { Log } from '@app/logger';
import { notificationsRouter } from './routes/notifications';
import { requestLoggerMiddleware } from './middleware/requestLogger';
import { ENV } from './config/env';

const app = express();


app.use(
  cors({
    origin: ENV.CORS_ORIGIN,
    methods: ['GET', 'POST'],
  }),
);
app.use(express.json());
app.use(requestLoggerMiddleware);


app.use('/api/notifications', notificationsRouter);

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', env: ENV.NODE_ENV, timestamp: new Date().toISOString() });
});


app.use((req: Request, res: Response) => {
  Log(
    'backend',
    'warn',
    'route',
    `Unmatched route — ${req.method} ${req.path}`,
  );
  res.status(404).json({ error: 'Not found' });
});


// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  Log(
    'backend',
    'fatal',
    'middleware',
    `Unhandled exception reached error boundary: ${err.message} — stack: ${err.stack?.split('\n')[1]?.trim() ?? 'unknown'}`,
  );
  res.status(500).json({ error: 'Internal server error' });
});


app.listen(ENV.PORT, () => {
  Log(
    'backend',
    'info',
    'service',
    `Notification service listening on http://localhost:${ENV.PORT} [${ENV.NODE_ENV}]`,
  );
});

// Graceful shutdown
process.on('SIGTERM', () => {
  Log('backend', 'info', 'service', 'SIGTERM received — initiating graceful shutdown');
  process.exit(0);
});

process.on('SIGINT', () => {
  Log('backend', 'info', 'service', 'SIGINT received — shutting down');
  process.exit(0);
});

export default app;
