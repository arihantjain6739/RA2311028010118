import { Log } from '@app/logger';
import type { FrontendPackage, Level } from '@app/logger';

export function logFE(level: Level, pkg: FrontendPackage, message: string): void {
  try {
    Log('frontend', level, pkg, message);
  } catch {
    // ignore
  }
}


export const logger = {
  debug: (pkg: FrontendPackage, msg: string) => logFE('debug', pkg, msg),
  info:  (pkg: FrontendPackage, msg: string) => logFE('info',  pkg, msg),
  warn:  (pkg: FrontendPackage, msg: string) => logFE('warn',  pkg, msg),
  error: (pkg: FrontendPackage, msg: string) => logFE('error', pkg, msg),
  fatal: (pkg: FrontendPackage, msg: string) => logFE('fatal', pkg, msg),
};
