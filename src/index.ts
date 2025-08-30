import { createBubbleElement, cleanupAllBubbles } from './ui';
import { initStorage } from './core';
import type { DevBubbleConfig } from './types';

/**
 * Default configuration
 */
const defaultConfig: Required<DevBubbleConfig> = {
  position: 'bottom-right',
  enabled: true,
  maxLogs: 100,
};

/**
 * Initialize DevBubble
 * @param config Optional configuration
 */
export function init(config: DevBubbleConfig = {}): void {
  cleanupAllBubbles();

  const finalConfig = { ...defaultConfig, ...config };

  if (!finalConfig.enabled) {
    return;
  }

  if (typeof document === 'undefined') {
    console.warn('[DevBubble] Document not available');
    return;
  }

  // Initialize storage with custom maxLogs
  initStorage(finalConfig.maxLogs);

  const bubbleElement = createBubbleElement(finalConfig);
  document.body.appendChild(bubbleElement);
}

/**
 * Destroy DevBubble (alias for cleanup - mainly for Storybook)
 */
export function destroy(): void {
  cleanupAllBubbles();
}

/**
 * Export createBubble for Storybook compatibility
 */
export function createBubble(): HTMLElement {
  return createBubbleElement(defaultConfig);
}

// Export logging API
export { error, warn, log, clear, getLogs } from './api';

// Re-export types
export type { DevBubbleConfig, LogEntry, LogType } from './types';
