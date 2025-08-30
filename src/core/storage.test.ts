import { describe, it, expect, beforeEach } from 'vitest';
import { LogStorage, getStorage, initStorage, resetStorage } from './storage';
import { generateLogId } from '../lib';
import type { LogEntry } from '../types';

describe('LogStorage', () => {
  beforeEach(() => {
    resetStorage();
  });

  describe('Basic functionality', () => {
    it('should create an empty storage', () => {
      const storage = new LogStorage();
      expect(storage.getAll()).toEqual([]);
      expect(storage.getCount().total).toBe(0);
    });

    it('should add and retrieve logs', () => {
      const storage = new LogStorage();
      const log: LogEntry = {
        id: generateLogId(),
        type: 'error',
        summary: 'Test error',
        data: { field: 'email' },
        timestamp: Date.now()
      };

      storage.add(log);
      const logs = storage.getAll();

      expect(logs).toHaveLength(1);
      expect(logs[0]).toEqual(log);
    });

    it('should maintain most recent first order', () => {
      const storage = new LogStorage();
      
      const log1: LogEntry = {
        id: generateLogId(),
        type: 'log',
        summary: 'First log',
        timestamp: 1000
      };
      
      const log2: LogEntry = {
        id: generateLogId(),
        type: 'log',
        summary: 'Second log',
        timestamp: 2000
      };

      storage.add(log1);
      storage.add(log2);

      const logs = storage.getAll();
      expect(logs[0]).toEqual(log2); // Most recent first
      expect(logs[1]).toEqual(log1);
    });
  });

  describe('Count functionality', () => {
    it('should count logs by type', () => {
      const storage = new LogStorage();
      
      storage.add({
        id: generateLogId(),
        type: 'error',
        summary: 'Error 1',
        timestamp: Date.now()
      });
      
      storage.add({
        id: generateLogId(),
        type: 'error',
        summary: 'Error 2',
        timestamp: Date.now()
      });
      
      storage.add({
        id: generateLogId(),
        type: 'warn',
        summary: 'Warning 1',
        timestamp: Date.now()
      });
      
      storage.add({
        id: generateLogId(),
        type: 'log',
        summary: 'Log 1',
        timestamp: Date.now()
      });

      const counts = storage.getCount();
      expect(counts).toEqual({
        total: 4,
        error: 2,
        warn: 1,
        log: 1
      });
    });
  });

  describe('Most severe type detection', () => {
    it('should return null for empty storage', () => {
      const storage = new LogStorage();
      expect(storage.getMostSevereType()).toBeNull();
    });

    it('should return "error" when errors exist', () => {
      const storage = new LogStorage();
      
      storage.add({
        id: generateLogId(),
        type: 'log',
        summary: 'Log',
        timestamp: Date.now()
      });
      
      storage.add({
        id: generateLogId(),
        type: 'warn',
        summary: 'Warning',
        timestamp: Date.now()
      });
      
      storage.add({
        id: generateLogId(),
        type: 'error',
        summary: 'Error',
        timestamp: Date.now()
      });

      expect(storage.getMostSevereType()).toBe('error');
    });

    it('should return "warn" when only warnings and logs exist', () => {
      const storage = new LogStorage();
      
      storage.add({
        id: generateLogId(),
        type: 'log',
        summary: 'Log',
        timestamp: Date.now()
      });
      
      storage.add({
        id: generateLogId(),
        type: 'warn',
        summary: 'Warning',
        timestamp: Date.now()
      });

      expect(storage.getMostSevereType()).toBe('warn');
    });

    it('should return "log" when only logs exist', () => {
      const storage = new LogStorage();
      
      storage.add({
        id: generateLogId(),
        type: 'log',
        summary: 'Log',
        timestamp: Date.now()
      });

      expect(storage.getMostSevereType()).toBe('log');
    });
  });

  describe('FIFO behavior with maxLogs', () => {
    it('should respect maxLogs limit', () => {
      const storage = new LogStorage(3);
      
      // Add 5 logs
      for (let i = 1; i <= 5; i++) {
        storage.add({
          id: generateLogId(),
          type: 'log',
          summary: `Log ${i}`,
          timestamp: Date.now() + i
        });
      }

      const logs = storage.getAll();
      expect(logs).toHaveLength(3);
      
      // Should keep the 3 most recent (3, 4, 5)
      expect(logs[0].summary).toBe('Log 5');
      expect(logs[1].summary).toBe('Log 4');
      expect(logs[2].summary).toBe('Log 3');
    });
  });

  describe('Clear functionality', () => {
    it('should clear all logs', () => {
      const storage = new LogStorage();
      
      storage.add({
        id: generateLogId(),
        type: 'error',
        summary: 'Error',
        timestamp: Date.now()
      });

      expect(storage.getAll()).toHaveLength(1);
      
      storage.clear();
      
      expect(storage.getAll()).toHaveLength(0);
      expect(storage.getCount().total).toBe(0);
      expect(storage.getMostSevereType()).toBeNull();
    });
  });

  describe('Additional methods', () => {
    it('should filter logs by type', () => {
      const storage = new LogStorage();
      
      storage.add({
        id: generateLogId(),
        type: 'error',
        summary: 'Error',
        timestamp: Date.now()
      });
      
      storage.add({
        id: generateLogId(),
        type: 'warn',
        summary: 'Warning',
        timestamp: Date.now()
      });
      
      storage.add({
        id: generateLogId(),
        type: 'error',
        summary: 'Another Error',
        timestamp: Date.now()
      });

      const errors = storage.getByType('error');
      expect(errors).toHaveLength(2);
      expect(errors.every(log => log.type === 'error')).toBe(true);
    });

    it('should get recent logs', () => {
      const storage = new LogStorage();
      
      for (let i = 1; i <= 5; i++) {
        storage.add({
          id: generateLogId(),
          type: 'log',
          summary: `Log ${i}`,
          timestamp: Date.now() + i
        });
      }

      const recent = storage.getRecent(3);
      expect(recent).toHaveLength(3);
      expect(recent[0].summary).toBe('Log 5');
      expect(recent[2].summary).toBe('Log 3');
    });
  });
});

describe('Global storage functions', () => {
  beforeEach(() => {
    resetStorage();
  });

  it('should return singleton instance', () => {
    const storage1 = getStorage();
    const storage2 = getStorage();
    expect(storage1).toBe(storage2);
  });

  it('should initialize storage with custom maxLogs', () => {
    const storage = initStorage(50);
    expect(storage).toBeDefined();
    
    // Add more than default but less than custom limit
    for (let i = 1; i <= 50; i++) {
      storage.add({
        id: generateLogId(),
        type: 'log',
        summary: `Log ${i}`,
        timestamp: Date.now() + i
      });
    }
    
    expect(storage.getAll()).toHaveLength(50);
  });

  it('should reset storage instance', () => {
    const storage1 = getStorage();
    storage1.add({
      id: generateLogId(),
      type: 'log',
      summary: 'Test',
      timestamp: Date.now()
    });
    
    resetStorage();
    
    const storage2 = getStorage();
    expect(storage2).not.toBe(storage1);
    expect(storage2.getAll()).toHaveLength(0);
  });
});
