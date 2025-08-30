import { LogEntry, LogType, LogStorage as ILogStorage } from '../types';

const DEFAULT_MAX_LOGS = 100;
const LOG_TYPE_PRIORITY = { error: 3, warn: 2, log: 1 } as const;

/**
 * In-memory storage for DevBubble logs with FIFO behavior
 */
export class LogStorage implements ILogStorage {
  private logs: LogEntry[] = [];
  private readonly maxLogs: number;

  constructor(maxLogs: number = DEFAULT_MAX_LOGS) {
    this.maxLogs = maxLogs;
  }

  add(entry: LogEntry): void {
    this.logs.unshift(entry);
    
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(0, this.maxLogs);
    }
  }

  getAll(): LogEntry[] {
    return [...this.logs];
  }

  clear(): void {
    this.logs = [];
  }

  getCount(): { total: number; error: number; warn: number; log: number } {
    const counts = { total: 0, error: 0, warn: 0, log: 0 };
    
    this.logs.forEach(log => {
      counts.total++;
      counts[log.type]++;
    });

    return counts;
  }

  getMostSevereType(): LogType | null {
    if (this.logs.length === 0) return null;

    if (this.logs.some(log => log.type === 'error')) return 'error';
    if (this.logs.some(log => log.type === 'warn')) return 'warn';
    return 'log';
  }

  getByType(type: LogType): LogEntry[] {
    return this.logs.filter(log => log.type === type);
  }

  getRecent(count: number): LogEntry[] {
    return this.logs.slice(0, count);
  }
}

let storageInstance: LogStorage | null = null;

export function getStorage(): LogStorage {
  if (!storageInstance) {
    storageInstance = new LogStorage();
  }
  return storageInstance;
}

export function initStorage(maxLogs: number = DEFAULT_MAX_LOGS): LogStorage {
  storageInstance = new LogStorage(maxLogs);
  return storageInstance;
}

export function resetStorage(): void {
  storageInstance = null;
}
