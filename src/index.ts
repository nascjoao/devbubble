/**
 * Cleanup all existing DevBubble instances
 */
function cleanupAllInstances(): void {
  const existingBubbles = document.querySelectorAll('[data-devbubble="true"]');
  existingBubbles.forEach(bubble => {
    if (bubble.parentNode) {
      bubble.parentNode.removeChild(bubble);
    }
  });
}

/**
 * Configuration options for DevBubble
 */
export interface DevBubbleConfig {
  /** Position of the bubble */
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  /** Whether DevBubble is enabled */
  enabled?: boolean;
}

/**
 * Default configuration
 */
const defaultConfig: Required<DevBubbleConfig> = {
  position: 'bottom-right',
  enabled: true,
};

/**
 * Creates a floating bubble element for development debugging
 * @param config Configuration options
 * @returns HTMLElement The bubble element
 */
function createBubbleElement(config: Required<DevBubbleConfig>): HTMLElement {
  const bubble = document.createElement('div');
  bubble.textContent = '🫧';
  bubble.setAttribute('data-devbubble', 'true');
  
  const positions = {
    'top-left': 'top: 20px; left: 20px;',
    'top-right': 'top: 20px; right: 20px;',
    'bottom-left': 'bottom: 20px; left: 20px;',
    'bottom-right': 'bottom: 20px; right: 20px;',
  };
  
  bubble.style.cssText = `
    position: fixed;
    ${positions[config.position]}
    background: #000000;
    border: 2px solid #FFFFFF;
    box-shadow: 0 7px 20px -10px rgba(0, 0, 0, 0.2);
    color: white;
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
  bubble.ariaLabel = 'DevBubble - Development debugging overlay widget';
  
  bubble.onclick = () => {
    alert('DevBubble clicked!');
  };
  
  return bubble;
}

/**
 * Initialize DevBubble
 * @param config Optional configuration
 */
export function init(config: DevBubbleConfig = {}): void {
  cleanupAllInstances();

  const finalConfig = { ...defaultConfig, ...config };

  if (!finalConfig.enabled) {
    return;
  }

  if (typeof document === 'undefined') {
    console.warn('[DevBubble] Document not available');
    return;
  }

  const bubbleElement = createBubbleElement(finalConfig);
  document.body.appendChild(bubbleElement);
}

/**
 * Destroy DevBubble (alias for cleanup - mainly for Storybook)
 */
export function destroy(): void {
  cleanupAllInstances();
}

/**
 * Export createBubble for Storybook compatibility
 */
export function createBubble(): HTMLElement {
  return createBubbleElement(defaultConfig);
}
