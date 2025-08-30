import { init, destroy, error, warn, log, clear, getLogs } from './index';

export default {
  title: 'DevBubble',
};

export const Default = () => {
  init();
  
  const container = document.createElement('div');
  container.style.height = '100vh';
  container.style.backgroundColor = '#f5f5f5';
  container.innerHTML = '<p style="padding: 20px; font-family: sans-serif; color: #666;">DevBubble initialized! Look for the bubble in the bottom-right corner.</p>';
  
  return container;
};

export const WithCustomPosition = () => {
  init({ position: 'top-left' });
  
  const container = document.createElement('div');
  container.style.height = '100vh';
  container.style.backgroundColor = '#f0f8ff';
  container.innerHTML = '<p style="padding: 20px; font-family: sans-serif; color: #666;">DevBubble with custom position (top-left)!</p>';
  
  return container;
};

export const LoggingAPI = () => {
  init({ position: 'bottom-right' });
  
  const container = document.createElement('div');
  container.style.height = '100vh';
  container.style.backgroundColor = '#f9fafb';
  container.style.padding = '20px';
  container.style.fontFamily = 'system-ui, sans-serif';
  
  // Create demo interface
  container.innerHTML = `
    <div style="max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1f2937; margin-bottom: 20px;">DevBubble v0.2.0 - Logging API Demo</h2>
      
      <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); margin-bottom: 20px;">
        <h3 style="margin: 0 0 15px 0; color: #374151;">Try the Logging API:</h3>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 15px;">
          <button id="error-btn" style="padding: 10px; background: #dc2626; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;">
            🔴 Log Error
          </button>
          <button id="warn-btn" style="padding: 10px; background: #ea580c; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;">
            🟠 Log Warning
          </button>
          <button id="log-btn" style="padding: 10px; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;">
            🔵 Log Info
          </button>
          <button id="clear-btn" style="padding: 10px; background: #6b7280; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;">
            🧹 Clear Logs
          </button>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <button id="multiple-btn" style="padding: 10px; background: #7c3aed; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;">
            📊 Add Multiple Logs
          </button>
          <button id="complex-btn" style="padding: 10px; background: #059669; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;">
            🔧 Complex Data Example
          </button>
        </div>
      </div>
      
      <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; font-family: monospace; font-size: 14px;">
        <strong>Instructions:</strong>
        <ol style="margin: 10px 0; padding-left: 20px; line-height: 1.6;">
          <li>Click the buttons above to add different types of logs</li>
          <li>Watch the bubble change color and count in the bottom-right corner</li>
          <li>Click the bubble to see the logged data (future feature)</li>
          <li>Priority: 🔴 Error > 🟠 Warning > 🔵 Info</li>
        </ol>
      </div>
      
      <div id="log-display" style="background: white; padding: 15px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); margin-top: 20px;">
        <h4 style="margin: 0 0 10px 0; color: #374151;">Current Logs: <span id="log-count">0</span></h4>
        <pre id="log-content" style="background: #f9fafb; padding: 10px; border-radius: 4px; overflow: auto; max-height: 300px; margin: 0; font-size: 12px; line-height: 1.4;"></pre>
      </div>
    </div>
  `;
  
  // Add event handlers
  const updateLogDisplay = () => {
    const logs = getLogs();
    const logCount = container.querySelector('#log-count')!;
    const logContent = container.querySelector('#log-content')!;
    
    logCount.textContent = logs.length.toString();
    logContent.textContent = logs.length > 0 
      ? JSON.stringify(logs, null, 2)
      : 'No logs yet. Click buttons above to add some!';
  };
  
  // Initial display
  updateLogDisplay();
  
  // Error button
  container.querySelector('#error-btn')!.addEventListener('click', () => {
    error('Email validation failed', {
      description: 'Email format is invalid',
      field: 'email',
      value: 'invalid@email',
      rule: 'email-format',
      component: 'UserForm'
    });
    updateLogDisplay();
  });
  
  // Warning button
  container.querySelector('#warn-btn')!.addEventListener('click', () => {
    warn('Deprecated API usage', {
      description: 'This method will be removed in v2.0.0',
      method: 'getUserData()',
      useInstead: 'fetchUser()',
      deprecatedIn: 'v1.5.0'
    });
    updateLogDisplay();
  });
  
  // Info button
  container.querySelector('#log-btn')!.addEventListener('click', () => {
    log('User action completed', {
      description: 'User successfully submitted the registration form',
      action: 'form-submit',
      userId: 'user-123',
      formData: { email: 'user@example.com', name: 'John Doe' }
    });
    updateLogDisplay();
  });
  
  // Clear button
  container.querySelector('#clear-btn')!.addEventListener('click', () => {
    clear();
    updateLogDisplay();
  });
  
  // Multiple logs button
  container.querySelector('#multiple-btn')!.addEventListener('click', () => {
    log('Starting data processing');
    warn('Large dataset detected', { rows: 10000 });
    error('Memory limit exceeded', { memoryUsed: '512MB', limit: '256MB' });
    log('Fallback strategy activated');
    updateLogDisplay();
  });
  
  // Complex data button
  container.querySelector('#complex-btn')!.addEventListener('click', () => {
    const testError = new Error('Database connection failed');
    const complexData = {
      timestamp: new Date().toISOString(),
      error: testError,
      database: {
        host: 'localhost',
        port: 5432,
        name: 'users_db'
      },
      retryCount: 3,
      callback: () => 'This will be serialized as [Function]',
      metadata: {
        version: '1.2.3',
        environment: 'development'
      }
    };
    
    error('Complex error with rich context', complexData);
    updateLogDisplay();
  });
  
  return container;
};

export const Disabled = () => {
  init({ enabled: false });
  
  const container = document.createElement('div');
  container.style.height = '100vh';
  container.style.backgroundColor = '#fee2e2';
  container.innerHTML = '<p style="padding: 20px; font-family: sans-serif; color: #666;">DevBubble disabled - no bubble should appear.</p>';
  
  return container;
};
