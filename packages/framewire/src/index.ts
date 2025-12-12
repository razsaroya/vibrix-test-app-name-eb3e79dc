/**
 * Framewire - A lightweight iframe-based visual editor
 * Self-triggered script that initializes automatically on DOM content loaded
 */

// Export types
export type { ElementData, FramewireMessage, FramewireState, ElementType, EditableTagName } from './types';

// Import modules
import { initEditor, destroy } from './core';
import { getSelectedElement, getHoveredElement, isInitialized } from './state';
import { setupMessageListener } from './messaging';

// Self-triggered initialization
if (typeof window !== 'undefined') {
  setupMessageListener();
  
  // if (document.readyState === 'loading') {
  //   document.addEventListener('DOMContentLoaded', initEditor);
  // } else {
  //   initEditor();
  // }
}

// Public API exports
export { destroy, getSelectedElement, getHoveredElement, isInitialized };

// Backwards compatibility export
export const initFramewire = initEditor;
export default { destroy, getSelectedElement, getHoveredElement, isInitialized };