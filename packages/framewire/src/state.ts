/**
 * State management module for Framewire
 */

import type { FramewireState } from './types';

/**
 * Global state object
 */
let state: FramewireState = {
  selectedElement: null,
  hoveredElement: null,
  initialized: false,
  hoverOutline: null,
  selectedOutline: null,
};

/**
 * Get current state
 */
export const getState = (): FramewireState => state;

/**
 * Update state with partial state object
 */
export const setState = (updates: Partial<FramewireState>): void => {
  state = { ...state, ...updates };
};

/**
 * Reset state to initial values
 */
export const resetState = (): void => {
  state = {
    selectedElement: null,
    hoveredElement: null,
    initialized: false,
    hoverOutline: null,
    selectedOutline: null,
  };
};

/**
 * Get selected element
 */
export const getSelectedElement = (): HTMLElement | null => state.selectedElement;

/**
 * Get hovered element
 */
export const getHoveredElement = (): HTMLElement | null => state.hoveredElement;

/**
 * Check if editor is initialized
 */
export const isInitialized = (): boolean => state.initialized;