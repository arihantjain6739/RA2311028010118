import { API_CONFIG } from './config';
import { getValidToken } from './auth';
import type { LogEntry } from './types';

export async function sendLog(entry: LogEntry): Promise<void> {
  const token = await getValidToken();

  const response = await fetch(API_CONFIG.logsEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      stack: entry.stack,
      level: entry.level,
      package: entry.package,
      message: entry.message,
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(
      `[Logger/Transport] POST ${API_CONFIG.logsEndpoint} → HTTP ${response.status}: ${body}`,
    );
  }
}
