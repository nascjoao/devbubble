import type { DevBubbleConfig } from '../types';
import { togglePanelContainer, updatePanelContent } from './panel';
import { getLogs } from '../api';

const BUBBLE_POSITIONS = {
  'top-left': 'top: 20px; left: 20px;',
  'top-right': 'top: 20px; right: 20px;',
  'bottom-left': 'bottom: 20px; left: 20px;',
  'bottom-right': 'bottom: 20px; right: 20px;',
} as const;

const BUBBLE_STYLES = `
  position: fixed;
  background: #000000;
  border: 2px solid #FFFFFF;
  box-shadow: 0 7px 20px -10px rgba(0, 0, 0, 0.2);
  color: white;
  width: fit-content;
  min-width: 48px;
  min-height: 48px;
  border-radius: 9999px;
  cursor: pointer;
  font-family: sans-serif;
  font-size: 0.875rem;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Creates a floating bubble element for development debugging
 */
export function createBubbleElement(config: Required<DevBubbleConfig>): HTMLElement {
  const bubble = document.createElement('div');
  bubble.textContent = '🫧';
  bubble.setAttribute('data-devbubble', 'true');
  bubble.ariaLabel = 'DevBubble - Development debugging overlay widget';
  
  bubble.style.cssText = `
    ${BUBBLE_STYLES}
    ${BUBBLE_POSITIONS[config.position]}
  `;
  
  bubble.onclick = () => {
    togglePanelContainer();
    updatePanelContent(getLogs());
  };
  
  return bubble;
}

/**
 * Cleanup all existing DevBubble instances
 */
export function cleanupAllBubbles(): void {
  const existingBubbles = document.querySelectorAll('[data-devbubble="true"]');
  existingBubbles.forEach(bubble => {
    bubble.parentNode?.removeChild(bubble);
  });
}
