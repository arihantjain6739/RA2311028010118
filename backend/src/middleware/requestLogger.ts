import { type Request, type Response, type NextFunction } from 'express';
import { Log } from '@app/logger';

export function requestLoggerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const startedAt = Date.now();

  Log(
    'backend',
    'info',
    'middleware',
    `→ ${req.method} ${req.path} | query=${JSON.stringify(req.query)} | ip=${req.ip}`,
  );

  res.on('finish', () => {
    const durationMs = Date.now() - startedAt;
    const level = res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info';

    Log(
      'backend',
      level,
      'middleware',
      `← ${req.method} ${req.path} | status=${res.statusCode} | duration=${durationMs}ms`,
    );
  });

  next();
}
