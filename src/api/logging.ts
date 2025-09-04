import { getStorage } from '../core';
import { generateLogId, safeSerialize } from '../lib';
import { updatePanelContent } from '../ui/panel';
import type { LogEntry, LogType } from '../types';

const BUBBLE_SELECTOR = '[data-devbubble="true"]';
const DEFAULT_BUBBLE_EMOJI = '🫧';

const SEVERITY_COLORS = {
  error: '#dc2626',   // Red
  warn: '#ea580c',    // Orange  
  log: '#2563eb',     // Blue
  default: '#000000'  // Black
} as const;

function createLogEntry(type: LogType, summary: string, data?: Record<string, any>): LogEntry {
  return {
    id: generateLogId(),
    type,
    summary,
    data: data ? safeSerialize(data) : undefined,
    timestamp: Date.now()
  };
}

function findBubbleElement(): HTMLElement | null {
  return document.querySelector(BUBBLE_SELECTOR) as HTMLElement;
}

function updateBubbleVisualState(): void {
  const bubble = findBubbleElement();
  if (!bubble) return;
  
  const storage = getStorage();
  const { total } = storage.getCount();
  const mostSevereType = storage.getMostSevereType();
  
  if (total === 0) {
    bubble.textContent = DEFAULT_BUBBLE_EMOJI;
    bubble.style.background = SEVERITY_COLORS.default;
  } else {
    bubble.textContent = `${DEFAULT_BUBBLE_EMOJI} ${total}`;
    bubble.style.background = SEVERITY_COLORS[mostSevereType!] || SEVERITY_COLORS.default;
  }
}

function addLogEntry(type: LogType, summary: string, data?: Record<string, any>): void {
  const storage = getStorage();
  const entry = createLogEntry(type, summary, data);
  
  storage.add(entry);
  updateBubbleVisualState();
  
  // Update panel if it's open
  const panel = document.querySelector('[data-devbubble-panel="true"]');
  if (panel) {
    updatePanelContent(storage.getAll());
  }
}

/**
 * Log an error message with optional context data
 */
export function error(summary: string, data?: Record<string, any>): void {
  addLogEntry('error', summary, data);
}

/**
 * Log a warning message with optional context data
 */
export function warn(summary: string, data?: Record<string, any>): void {
  addLogEntry('warn', summary, data);
}

/**
 * Log an info message with optional context data
 */
export function log(summary: string, data?: Record<string, any>): void {
  addLogEntry('log', summary, data);
}

/**
 * Clear all stored logs and reset bubble state
 */
export function clear(): void {
  const storage = getStorage();
  storage.clear();
  updateBubbleVisualState();
  const panel = document.querySelector('[data-devbubble-panel="true"]');
  if (panel) {
    updatePanelContent(storage.getAll());
  }
}

/**
 * Get all current logs (most recent first)
 */
export function getLogs(): LogEntry[] {
  return getStorage().getAll();
}
