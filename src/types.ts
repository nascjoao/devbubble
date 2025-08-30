/**
 * Type definitions for DevBubble
 */

/**
 * Log entry types
 */
export type LogType = 'error' | 'warn' | 'log';

/**
 * Individual log entry structure
 */
export interface LogEntry {
  /** Unique identifier for the log entry */
  id: string;
  /** Type of log (error, warn, log) */
  type: LogType;
  /** Main summary/title of the log */
  summary: string;
  /** Additional context data */
  data?: Record<string, any>;
  /** When the log was created (timestamp) */
  timestamp: number;
}

/**
 * Configuration options for DevBubble
 */
export interface DevBubbleConfig {
  /** Position of the bubble */
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  /** Whether DevBubble is enabled */
  enabled?: boolean;
  /** Maximum number of logs to keep in memory */
  maxLogs?: number;
}

/**
 * Internal storage interface
 */
export interface LogStorage {
  /** Add a new log entry */
  add(entry: LogEntry): void;
  /** Get all log entries */
  getAll(): LogEntry[];
  /** Clear all log entries */
  clear(): void;
  /** Get count of logs by type */
  getCount(): { total: number; error: number; warn: number; log: number };
  /** Get the most severe log type currently stored */
  getMostSevereType(): LogType | null;
}
