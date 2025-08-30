import { describe, it, expect } from 'vitest';
import { generateLogId } from './id-generator';

describe('generateLogId', () => {
  it('should generate unique IDs', () => {
    const id1 = generateLogId();
    const id2 = generateLogId();
    
    expect(id1).not.toBe(id2);
    expect(id1).toMatch(/^log_[a-z0-9]+_[a-z0-9]+$/);
    expect(id2).toMatch(/^log_[a-z0-9]+_[a-z0-9]+$/);
  });

  it('should start with "log_" prefix', () => {
    const id = generateLogId();
    expect(id).toMatch(/^log_/);
  });
});
