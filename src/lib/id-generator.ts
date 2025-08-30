const TIMESTAMP_BASE = 36;
const RANDOM_BASE = 36;
const RANDOM_DIGITS = 5;
const RANDOM_START_INDEX = 2;

/**
 * Generate a unique ID for log entries using timestamp + random suffix
 */
export function generateLogId(): string {
  const timestamp = Date.now().toString(TIMESTAMP_BASE);
  const random = Math.random().toString(RANDOM_BASE).substr(RANDOM_START_INDEX, RANDOM_DIGITS);
  return `log_${timestamp}_${random}`;
}
