import type { LogEntry } from '../types';

const PANEL_STYLES = `
  position: fixed;
  top: 20px;
  right: 20px;
  width: 400px;
  max-height: 600px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const PANEL_HEADER_STYLES = `
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
  background: #f9fafb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const PANEL_CONTENT_STYLES = `
  flex: 1;
  overflow-y: auto;
  max-height: 500px;
`;

/**
 * Creates the main panel container
 */
export function createPanelContainer(): HTMLElement {
  const panel = document.createElement('div');
  panel.setAttribute('data-devbubble-panel', 'true');
  panel.style.cssText = PANEL_STYLES;
  
  const header = createPanelHeader();
  panel.appendChild(header);
  
  const content = document.createElement('div');
  content.style.cssText = PANEL_CONTENT_STYLES;
  content.setAttribute('data-panel-content', 'true');
  panel.appendChild(content);
  
  return panel;
}

function createPanelHeader(): HTMLElement {
  const header = document.createElement('div');
  header.style.cssText = PANEL_HEADER_STYLES;
  
  const title = document.createElement('h3');
  title.textContent = 'DevBubble Logs';
  title.style.cssText = 'margin: 0; font-size: 14px; font-weight: 600; color: #374151;';
  
  const closeButton = document.createElement('button');
  closeButton.textContent = '×';
  closeButton.style.cssText = `
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: #6b7280;
    padding: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  
  closeButton.onclick = () => {
    hidePanelContainer();
  };
  
  header.appendChild(title);
  header.appendChild(closeButton);
  
  return header;
}

/**
 * Show the panel container
 */
export function showPanelContainer(): void {
  hidePanelContainer(); // Remove existing first
  
  const panel = createPanelContainer();
  document.body.appendChild(panel);
}

/**
 * Hide the panel container  
 */
export function hidePanelContainer(): void {
  const existingPanel = document.querySelector('[data-devbubble-panel="true"]');
  if (existingPanel) {
    existingPanel.remove();
  }
}

/**
 * Toggle panel visibility
 */
export function togglePanelContainer(): void {
  const existingPanel = document.querySelector('[data-devbubble-panel="true"]');
  if (existingPanel) {
    hidePanelContainer();
  } else {
    showPanelContainer();
  }
}

/**
 * Update panel content with logs
 */
export function updatePanelContent(logs: LogEntry[]): void {
  const content = document.querySelector('[data-panel-content="true"]');
  if (!content) return;
  
  if (logs.length === 0) {
    content.innerHTML = `
      <div style="padding: 32px; text-align: center; color: #6b7280; font-size: 14px;">
        No logs yet. Start logging to see them here!
      </div>
    `;
    return;
  }
  
  content.innerHTML = logs.map(log => createLogItemHTML(log)).join('');
}

function createLogItemHTML(log: LogEntry): string {
  const colorMap = {
    error: '#dc2626',
    warn: '#ea580c', 
    log: '#2563eb'
  };
  
  const timestamp = new Date(log.timestamp).toLocaleTimeString();
  
  return `
    <div style="
      padding: 12px 16px;
      border-bottom: 1px solid #f3f4f6;
      font-size: 12px;
    ">
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
        <span style="
          color: ${colorMap[log.type]};
          font-weight: 600;
          text-transform: uppercase;
          font-size: 10px;
        ">${log.type}</span>
        <span style="color: #6b7280; font-size: 10px;">${timestamp}</span>
      </div>
      <div style="color: #374151; margin-bottom: 4px;">${log.summary}</div>
      ${log.data ? `
        <details style="margin-top: 8px;">
          <summary style="cursor: pointer; color: #6b7280; font-size: 10px;">Show data</summary>
          <pre style="
            margin: 8px 0 0 0;
            padding: 8px;
            background: #f9fafb;
            border-radius: 4px;
            font-size: 10px;
            color: #374151;
            overflow-x: auto;
          ">${JSON.stringify(log.data, null, 2)}</pre>
        </details>
      ` : ''}
    </div>
  `;
}
