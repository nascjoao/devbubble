import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { createBubbleElement, cleanupAllBubbles } from './bubble';
import type { DevBubbleConfig } from '../types';

// Mock DOM for testing
Object.defineProperty(global, 'document', {
  value: {
    createElement: (tag: string) => ({
      tagName: tag.toUpperCase(),
      textContent: '',
      style: { cssText: '' },
      ariaLabel: '',
      onclick: null,
      setAttribute: function(name: string, value: string) {
        (this as any)[name] = value;
      }
    }),
    querySelectorAll: () => [],
    body: {
      appendChild: () => {}
    }
  },
  configurable: true
});

describe('createBubbleElement', () => {
  const defaultConfig: Required<DevBubbleConfig> = {
    position: 'bottom-right',
    enabled: true,
    maxLogs: 100
  };

  it('should create a bubble element with correct properties', () => {
    const bubble = createBubbleElement(defaultConfig);
    
    expect(bubble.textContent).toBe('🫧');
    expect((bubble as any)['data-devbubble']).toBe('true');
    expect(bubble.ariaLabel).toBe('DevBubble - Development debugging overlay widget');
  });

  it('should set correct position styles for bottom-right', () => {
    const config = { ...defaultConfig, position: 'bottom-right' as const };
    const bubble = createBubbleElement(config);
    
    expect(bubble.style.cssText).toContain('bottom: 20px; right: 20px;');
  });

  it('should set correct position styles for top-left', () => {
    const config = { ...defaultConfig, position: 'top-left' as const };
    const bubble = createBubbleElement(config);
    
    expect(bubble.style.cssText).toContain('top: 20px; left: 20px;');
  });

  it('should set correct position styles for top-right', () => {
    const config = { ...defaultConfig, position: 'top-right' as const };
    const bubble = createBubbleElement(config);
    
    expect(bubble.style.cssText).toContain('top: 20px; right: 20px;');
  });

  it('should set correct position styles for bottom-left', () => {
    const config = { ...defaultConfig, position: 'bottom-left' as const };
    const bubble = createBubbleElement(config);
    
    expect(bubble.style.cssText).toContain('bottom: 20px; left: 20px;');
  });

  it('should have basic styling properties', () => {
    const bubble = createBubbleElement(defaultConfig);
    const styles = bubble.style.cssText;
    
    expect(styles).toContain('position: fixed');
    expect(styles).toContain('background: #000000');
    expect(styles).toContain('border: 2px solid #FFFFFF');
    expect(styles).toContain('border-radius: 9999px');
    expect(styles).toContain('cursor: pointer');
    expect(styles).toContain('z-index: 9999');
  });

  it('should have click handler', () => {
    const bubble = createBubbleElement(defaultConfig);
    expect(bubble.onclick).toBeDefined();
  });
});

describe('cleanupAllBubbles', () => {
  it('should call querySelectorAll with correct selector', () => {
    let selectorUsed = '';
    
    // Mock document with tracking
    Object.defineProperty(global, 'document', {
      value: {
        ...global.document,
        querySelectorAll: (selector: string) => {
          selectorUsed = selector;
          return [];
        }
      },
      configurable: true
    });

    cleanupAllBubbles();
    expect(selectorUsed).toBe('[data-devbubble="true"]');
  });
});
