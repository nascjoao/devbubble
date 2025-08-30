const TIME_PADDING = 2;
const PADDING_CHAR = '0';

/**
 * Format timestamp as HH:MM:SS for display
 */
export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = padTimeUnit(date.getHours());
  const minutes = padTimeUnit(date.getMinutes());
  const seconds = padTimeUnit(date.getSeconds());
  return `${hours}:${minutes}:${seconds}`;
}

function padTimeUnit(value: number): string {
  return value.toString().padStart(TIME_PADDING, PADDING_CHAR);
}
