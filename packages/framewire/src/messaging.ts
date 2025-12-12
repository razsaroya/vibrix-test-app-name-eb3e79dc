/**
 * Message communication module for iframe communication
 */

import { updateElement, updateElementStyle } from './utils';
import type { FramewireMessage } from './types';
import { destroy } from './core';

// Forward declaration to avoid circular imports
let initEditor: () => void;

/**
 * Set the init editor function to avoid circular imports
 */
export const setInitEditor = (fn: () => void): void => {
  initEditor = fn;
};

/**
 * Send message to parent window
 */
export const postMessage = (message: FramewireMessage): void => {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage(message, '*');
  }
};

/**
 * Handle incoming messages from parent window
 */
export const handleMessage = (event: MessageEvent): void => {
  console.log('Framewire received message:', event.data);
  
  const message = event.data as FramewireMessage;
  
  switch (message.type) {
    case 'INIT_EDITOR':
      initEditor();
      break;
    case 'DISABLE_EDITOR':
      destroy();
      break;
    case 'UPDATE_ELEMENT':
      updateElement(message.data.id, message.data.content);
      break;
    case 'UPDATE_ELEMENT_STYLE':
      updateElementStyle(message.data.id, message.data.property, message.data.value);
      break;
  }
};

/**
 * Set up message listener for parent window communication
 */
export const setupMessageListener = (): void => {
  window.addEventListener('message', handleMessage);
};

/**
 * Remove message listener
 */
export const removeMessageListener = (): void => {
  window.removeEventListener('message', handleMessage);
};