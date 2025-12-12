/**
 * Core initialization and management functions
 */

import { getState, setState, resetState } from './state';
import { assignElementIds } from './utils';
import { createOutlineElements, removeOutlineElements } from './highlight';
import { setupEventListeners, removeEventListeners } from './events';
import { setInitEditor } from './messaging';

/**
 * Initialize the Framewire editor
 */
export const initEditor = (): void => {
  const state = getState();
  if (state.initialized) return;
  
  console.log('Framewire: Initializing editor...');
  
  // Create hover and selection outline elements
  createOutlineElements();
  
  // Set up event listeners
  setupEventListeners();
  
  // Assign IDs to elements if they don't have them
  assignElementIds();
  
  setState({ initialized: true });
};

// Set the function in messaging to avoid circular imports
setInitEditor(initEditor);

/**
 * Destroy the Framewire editor and clean up
 */
export const destroy = (): void => {
  // Remove event listeners
  removeEventListeners();
  
  // Remove outline elements
  removeOutlineElements();
  
  // Reset state
  resetState();
};