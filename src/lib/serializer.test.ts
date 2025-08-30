import { describe, it, expect } from 'vitest';
import { safeSerialize } from './serializer';

describe('safeSerialize', () => {
  it('should handle null and undefined', () => {
    expect(safeSerialize(null)).toBe(null);
    expect(safeSerialize(undefined)).toBe(undefined);
  });

  it('should handle primitive types', () => {
    expect(safeSerialize(42)).toBe(42);
    expect(safeSerialize('hello')).toBe('hello');
    expect(safeSerialize(true)).toBe(true);
  });

  it('should handle functions', () => {
    const fn = () => 'test';
    expect(safeSerialize(fn)).toBe('[Function]');
  });

  it('should handle arrays', () => {
    const arr = [1, 'hello', true];
    expect(safeSerialize(arr)).toEqual([1, 'hello', true]);
  });

  it('should handle simple objects', () => {
    const obj = { name: 'John', age: 30 };
    expect(safeSerialize(obj)).toEqual({ name: 'John', age: 30 });
  });

  it('should handle Error objects', () => {
    const error = new Error('Test error');
    const serialized = safeSerialize(error);
    
    expect(serialized).toHaveProperty('name', 'Error');
    expect(serialized).toHaveProperty('message', 'Test error');
    expect(serialized).toHaveProperty('stack');
  });

  it('should handle nested objects', () => {
    const obj = {
      user: { name: 'John', age: 30 },
      settings: { theme: 'dark', notifications: true }
    };
    
    const serialized = safeSerialize(obj);
    
    expect(serialized).toEqual({
      user: { name: 'John', age: 30 },
      settings: { theme: 'dark', notifications: true }
    });
  });

  it('should handle circular references', () => {
    const obj: any = { name: 'John' };
    obj.self = obj; // Create circular reference
    
    const serialized = safeSerialize(obj);
    
    expect(serialized.name).toBe('John');
    expect(serialized.self).toBe('[Circular Reference]');
  });

  it('should handle mixed data types', () => {
    const complex = {
      number: 42,
      string: 'hello',
      boolean: true,
      array: [1, 2, 3],
      nested: { key: 'value' },
      fn: () => 'test',
      error: new Error('Test')
    };
    
    const serialized = safeSerialize(complex);
    
    expect(serialized.number).toBe(42);
    expect(serialized.string).toBe('hello');
    expect(serialized.boolean).toBe(true);
    expect(serialized.array).toEqual([1, 2, 3]);
    expect(serialized.nested).toEqual({ key: 'value' });
    expect(serialized.fn).toBe('[Function]');
    expect(serialized.error).toHaveProperty('name', 'Error');
    expect(serialized.error).toHaveProperty('message', 'Test');
  });
});
