import { init, destroy } from './index';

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

export const Disabled = () => {
  init({ enabled: false });
  
  const container = document.createElement('div');
  container.style.height = '100vh';
  container.style.backgroundColor = '#fff5f5';
  container.innerHTML = '<p style="padding: 20px; font-family: sans-serif; color: #666;">DevBubble disabled - no bubble should appear.</p>';
  
  return container;
};
