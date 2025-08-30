import { describe, it, expect } from 'vitest';
import { formatTimestamp } from './formatter';

describe('formatTimestamp', () => {
  it('should format timestamp as HH:MM:SS', () => {
    // January 1, 2024, 14:30:45
    const timestamp = new Date(2024, 0, 1, 14, 30, 45).getTime();
    const formatted = formatTimestamp(timestamp);
    
    expect(formatted).toBe('14:30:45');
  });

  it('should pad single digits with zeros', () => {
    // January 1, 2024, 09:05:03
    const timestamp = new Date(2024, 0, 1, 9, 5, 3).getTime();
    const formatted = formatTimestamp(timestamp);
    
    expect(formatted).toBe('09:05:03');
  });
});
