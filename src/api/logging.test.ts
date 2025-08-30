import { describe, it, expect, beforeEach } from 'vitest';
import { error, warn, log, clear, getLogs } from './logging';
import { resetStorage } from '../core';

// Mock DOM
const mockBubble = {
  textContent: '🫧',
  style: { background: '#000000' },
  setAttribute: () => {},
  querySelector: () => mockBubble
};

Object.defineProperty(global, 'document', {
  value: {
    querySelector: () => mockBubble,
  },
  configurable: true
});

describe('Logging API', () => {
  beforeEach(() => {
    resetStorage();
    mockBubble.textContent = '🫧';
    mockBubble.style.background = '#000000';
  });

  describe('error()', () => {
    it('should add error log with summary only', () => {
      error('Test error message');
      
      const logs = getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0].type).toBe('error');
      expect(logs[0].summary).toBe('Test error message');
      expect(logs[0].data).toBeUndefined();
      expect(logs[0].id).toMatch(/^log_/);
      expect(logs[0].timestamp).toBeTypeOf('number');
    });

    it('should add error log with data', () => {
      const testData = { field: 'email', value: 'invalid@' };
      error('Validation failed', testData);
      
      const logs = getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0].type).toBe('error');
      expect(logs[0].summary).toBe('Validation failed');
      expect(logs[0].data).toEqual(testData);
    });

    it('should update bubble to red background', () => {
      error('Test error');
      
      expect(mockBubble.style.background).toBe('#dc2626');
      expect(mockBubble.textContent).toBe('🫧 1');
    });
  });

  describe('warn()', () => {
    it('should add warning log', () => {
      warn('Test warning');
      
      const logs = getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0].type).toBe('warn');
      expect(logs[0].summary).toBe('Test warning');
    });

    it('should update bubble to orange background', () => {
      warn('Test warning');
      
      expect(mockBubble.style.background).toBe('#ea580c');
      expect(mockBubble.textContent).toBe('🫧 1');
    });
  });

  describe('log()', () => {
    it('should add info log', () => {
      log('Test info');
      
      const logs = getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0].type).toBe('log');
      expect(logs[0].summary).toBe('Test info');
    });

    it('should update bubble to blue background', () => {
      log('Test info');
      
      expect(mockBubble.style.background).toBe('#2563eb');
      expect(mockBubble.textContent).toBe('🫧 1');
    });
  });

  describe('Priority system', () => {
    it('should prioritize error over warn and log', () => {
      log('Info message');
      warn('Warning message');
      error('Error message');
      
      // Should show error color (red) even with other types
      expect(mockBubble.style.background).toBe('#dc2626');
      expect(mockBubble.textContent).toBe('🫧 3');
    });

    it('should prioritize warn over log', () => {
      log('Info message');
      warn('Warning message');
      
      // Should show warning color (orange)
      expect(mockBubble.style.background).toBe('#ea580c');
      expect(mockBubble.textContent).toBe('🫧 2');
    });
  });

  describe('clear()', () => {
    it('should clear all logs', () => {
      error('Error 1');
      warn('Warning 1');
      log('Info 1');
      
      expect(getLogs()).toHaveLength(3);
      
      clear();
      
      expect(getLogs()).toHaveLength(0);
    });

    it('should reset bubble to default state', () => {
      error('Test error');
      expect(mockBubble.style.background).toBe('#dc2626');
      
      clear();
      
      expect(mockBubble.style.background).toBe('#000000');
      expect(mockBubble.textContent).toBe('🫧');
    });
  });

  describe('Data serialization', () => {
    it('should safely serialize complex data', () => {
      const complexData = {
        user: { name: 'John', age: 30 },
        error: new Error('Test error'),
        callback: () => 'test'
      };
      
      error('Complex data test', complexData);
      
      const logs = getLogs();
      expect(logs[0].data).toEqual({
        user: { name: 'John', age: 30 },
        error: { name: 'Error', message: 'Test error', stack: expect.any(String) },
        callback: '[Function]'
      });
    });

    it('should handle circular references', () => {
      const circular: any = { name: 'Test' };
      circular.self = circular;
      
      error('Circular reference test', circular);
      
      const logs = getLogs();
      expect(logs[0].data).toEqual({
        name: 'Test',
        self: '[Circular Reference]'
      });
    });
  });

  describe('getLogs()', () => {
    it('should return logs in most recent first order', () => {
      log('First log');
      warn('Second log');
      error('Third log');
      
      const logs = getLogs();
      expect(logs).toHaveLength(3);
      expect(logs[0].summary).toBe('Third log');
      expect(logs[1].summary).toBe('Second log');
      expect(logs[2].summary).toBe('First log');
    });
  });
});
