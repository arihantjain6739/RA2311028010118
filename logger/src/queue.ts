import { QUEUE_CONFIG } from './config';
import { sendLog } from './transport';
import type { LogQueueItem } from './types';

class LogQueue {
  private readonly queue: LogQueueItem[] = [];
  private isFlushing = false;
  private flushTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.startFlushLoop();
  }

  enqueue(item: LogQueueItem): void {
    if (this.queue.length >= QUEUE_CONFIG.maxSize) {
      this.queue.shift();
    }
    this.queue.push(item);
  }

  async flush(): Promise<void> {
    if (this.isFlushing || this.queue.length === 0) return;
    this.isFlushing = true;

    const batch = this.queue.splice(0);
    const failed: LogQueueItem[] = [];

    for (const item of batch) {
      try {
        await sendLog({
          stack: item.stack,
          level: item.level,
          package: item.package,
          message: item.message,
        });
      } catch {
        if (item.retries < QUEUE_CONFIG.maxRetries) {
          const delay =
            QUEUE_CONFIG.retryBaseDelayMs * Math.pow(2, item.retries);
          await new Promise<void>((r) => setTimeout(r, delay));
          failed.push({ ...item, retries: item.retries + 1 });
        }
        // After maxRetries: silently discard — logging must never crash the app.
      }
    }

    for (const item of failed) {
      this.enqueue(item);
    }

    this.isFlushing = false;
  }

  private startFlushLoop(): void {
    if (typeof setInterval === 'undefined') return;

    this.flushTimer = setInterval(() => {
      this.flush().catch(() => {
        // Swallow any unexpected errors in the flush loop
      });
    }, QUEUE_CONFIG.flushIntervalMs);

    if (
      this.flushTimer !== null &&
      typeof (this.flushTimer as unknown as { unref?: () => void }).unref ===
        'function'
    ) {
      (this.flushTimer as unknown as { unref: () => void }).unref();
    }
  }

  destroy(): void {
    if (this.flushTimer !== null) {
      clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
  }

  get size(): number {
    return this.queue.length;
  }
}

export const logQueue = new LogQueue();
