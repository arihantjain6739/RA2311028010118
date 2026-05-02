import { type Request, type Response } from 'express';
import { Log } from '@app/logger';
import { notificationsService } from '../services/NotificationsService';

export class NotificationsController {
  /**
   * GET /api/notifications
   * Query params: page (default 1), limit (default 20), type (optional)
   */
  async getAll(req: Request, res: Response): Promise<void> {
    const page = this.parsePositiveInt(req.query.page, 1);
    const limit = this.parsePositiveInt(req.query.limit, 20);
    const type = typeof req.query.type === 'string' ? req.query.type : undefined;

    Log(
      'backend',
      'info',
      'controller',
      `getAll invoked — page=${page} limit=${limit} type=${type ?? 'all'}`,
    );

    try {
      const result = await notificationsService.getPaginated(page, limit, type);
      res.json(result);
    } catch (err) {
      const message = (err as Error).message ?? 'Unknown error';
      Log(
        'backend',
        'error',
        'controller',
        `getAll failed — ${message}`,
      );
      res.status(502).json({ error: 'Failed to fetch notifications', detail: message });
    }
  }

  /**
   * GET /api/notifications/priority
   * Query params: n (default 10)
   */
  async getPriority(req: Request, res: Response): Promise<void> {
    const n = this.parsePositiveInt(req.query.n, 10);

    Log(
      'backend',
      'info',
      'controller',
      `getPriority invoked — n=${n}`,
    );

    try {
      const result = await notificationsService.getTopPriority(n);

      Log(
        'backend',
        'debug',
        'controller',
        `getPriority returning ${result.data.length} items using strategy: ${result.strategy}`,
      );

      res.json(result);
    } catch (err) {
      const message = (err as Error).message ?? 'Unknown error';
      Log(
        'backend',
        'error',
        'controller',
        `getPriority failed — ${message}`,
      );
      res.status(502).json({ error: 'Failed to compute priority inbox', detail: message });
    }
  }

  /**
   * POST /api/notifications/refresh
   * Force-invalidates the cache and re-fetches.
   */
  async refresh(req: Request, res: Response): Promise<void> {
    Log('backend', 'info', 'controller', 'Cache refresh endpoint triggered');

    try {
      const result = await notificationsService.refreshCache();
      res.json(result);
    } catch (err) {
      const message = (err as Error).message ?? 'Unknown error';
      Log('backend', 'error', 'controller', `Refresh failed — ${message}`);
      res.status(502).json({ error: 'Cache refresh failed', detail: message });
    }
  }

  private parsePositiveInt(value: unknown, fallback: number): number {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
  }
}

export const notificationsController = new NotificationsController();
