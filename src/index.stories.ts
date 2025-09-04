import { init, error, warn, log, clear } from './index';

export default {
  title: 'DevBubble',
  parameters: {
    layout: 'fullscreen',
  },
};

const createContainer = (bgColor = '#f8fafc') => {
  const container = document.createElement('div');
  container.style.cssText = `
    height: 100vh;
    background: ${bgColor};
    padding: 20px;
    font-family: system-ui, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  return container;
};

const buttonStyle = (color: string) => `
  padding: 12px 20px;
  background: ${color};
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: transform 0.1s;
`;

export const BubbleDemo = () => {
  init();
  
  const container = createContainer('#f1f5f9');
  container.innerHTML = `
    <div style="text-align: center; max-width: 500px;">
      <h2 style="color: #334155; margin-bottom: 16px;">🫧 DevBubble</h2>
      <p style="color: #64748b; margin-bottom: 24px; line-height: 1.6;">
        DevBubble is initialized! Look for the floating bubble in the bottom-right corner.
        In a real app, it would appear automatically when you log errors, warnings, or info.
      </p>
      <div style="background: #e2e8f0; padding: 16px; border-radius: 8px; font-size: 14px; color: #475569;">
        <strong>💡 Tip:</strong> This is what users see with zero setup - just a clean interface with the bubble ready to show logs.
      </div>
    </div>
  `;
  
  return container;
};

export const InteractiveDemo = () => {
  init({ position: 'bottom-right' });
  
  const container = createContainer('#fefefe');
  container.innerHTML = `
    <div style="text-align: center; max-width: 700px;">
      <h2 style="color: #1e293b; margin-bottom: 16px;">🎮 Interactive DevBubble Demo</h2>
      <p style="color: #64748b; margin-bottom: 32px;">
        Try the logging API and panel interface. Watch the bubble update in real-time!
      </p>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin-bottom: 32px;">
        <button id="error" style="${buttonStyle('#dc2626')}">🔴 Error</button>
        <button id="warn" style="${buttonStyle('#ea580c')}">🟡 Warning</button>  
        <button id="info" style="${buttonStyle('#2563eb')}">🔵 Info</button>
        <button id="multiple" style="${buttonStyle('#7c3aed')}">📊 Multiple</button>
        <button id="clear" style="${buttonStyle('#6b7280')}">🗑️ Clear</button>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; text-align: left; margin-bottom: 20px;">
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6;">
          <h3 style="margin: 0 0 12px 0; color: #374151; font-size: 16px;">🫧 Bubble Behavior</h3>
          <ul style="color: #6b7280; line-height: 1.6; margin: 0; padding-left: 16px; font-size: 14px;">
            <li>Appears with first log</li>
            <li>Shows count badge</li>
            <li>Color by severity level</li>
            <li>Click to open panel</li>
          </ul>
        </div>
        
        <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #16a34a;">
          <h3 style="margin: 0 0 12px 0; color: #374151; font-size: 16px;">📋 Panel Features</h3>
          <ul style="color: #6b7280; line-height: 1.6; margin: 0; padding-left: 16px; font-size: 14px;">
            <li>Real-time updates</li>
            <li>Expandable data objects</li>
            <li>Timestamp display</li>
            <li>Click outside to close</li>
          </ul>
        </div>
      </div>
      
      <div style="background: #fffbeb; padding: 16px; border-radius: 8px; border-left: 4px solid #f59e0b;">
        <p style="margin: 0; color: #92400e; font-size: 14px; line-height: 1.6;">
          <strong>💡 Try this:</strong> Click some log buttons, then click the bubble to see the panel with detailed logs!
        </p>
      </div>
    </div>
  `;
  
  container.querySelector('#error')!.addEventListener('click', () => {
    error('Database connection failed', { 
      host: 'localhost', 
      port: 5432, 
      error: 'ECONNREFUSED',
      timestamp: new Date().toISOString()
    });
  });
  
  container.querySelector('#warn')!.addEventListener('click', () => {
    warn('API rate limit approaching', { 
      current: 180,
      limit: 200,
      resetTime: new Date(Date.now() + 60000).toISOString()
    });
  });
  
  container.querySelector('#info')!.addEventListener('click', () => {
    log('User action completed', { 
      userId: `user-${Math.floor(Math.random() * 1000)}`,
      action: 'form-submit',
      duration: `${Math.floor(Math.random() * 500) + 100}ms`
    });
  });
  
  container.querySelector('#multiple')!.addEventListener('click', () => {
    error('Payment failed', { orderId: 'ord-123', reason: 'CARD_DECLINED' });
    warn('Slow query detected', { duration: '2.3s', table: 'users' });
    log('Cache refreshed', { entries: 142, time: '45ms' });
  });
  
  container.querySelector('#clear')!.addEventListener('click', () => {
    clear();
  });
  
  return container;
};

export const DifferentPositions = () => {
  const container = createContainer('#fff7ed');
  
  container.innerHTML = `
    <div style="text-align: center; max-width: 600px;">
      <h2 style="color: #9a3412; margin-bottom: 16px;">📍 Bubble Positions</h2>
      <p style="color: #a16207; margin-bottom: 32px;">
        Choose different positions for the DevBubble. Click buttons to test each corner.
      </p>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 32px;">
        <button id="top-left" style="${buttonStyle('#059669')}">Top Left</button>
        <button id="top-right" style="${buttonStyle('#0d9488')}">Top Right</button>
        <button id="bottom-left" style="${buttonStyle('#0891b2')}">Bottom Left</button>
        <button id="bottom-right" style="${buttonStyle('#0284c7')}">Bottom Right</button>
      </div>
      
      <div style="background: #fef3c7; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b;">
        <p style="margin: 0; color: #92400e; line-height: 1.6;">
          <strong>🎨 Position Strategy:</strong><br>
          Choose a corner that doesn't interfere with your app's UI. 
        </p>
      </div>
    </div>
  `;
  
  container.querySelector('#top-left')!.addEventListener('click', () => {
    init({ position: 'top-left' });
    error('Positioned at top-left', { corner: 'top-left' });
  });
  
  container.querySelector('#top-right')!.addEventListener('click', () => {
    init({ position: 'top-right' });
    warn('Positioned at top-right', { corner: 'top-right' });
  });
  
  container.querySelector('#bottom-left')!.addEventListener('click', () => {
    init({ position: 'bottom-left' });
    log('Positioned at bottom-left', { corner: 'bottom-left' });
  });
  
  container.querySelector('#bottom-right')!.addEventListener('click', () => {
    init({ position: 'bottom-right' });
    log('Positioned at bottom-right (default)', { corner: 'bottom-right' });
  });
  
  return container;
};
