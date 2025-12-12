/**
 * Highlight module for managing visual element outlines and effects
 */

import { getState } from './state';

/**
 * CSS styles for hover outline
 */
const HOVER_OUTLINE_STYLES = `
  position: fixed;
  pointer-events: none;
  border: 2px solid rgba(59, 130, 246, 0.5);
  background-color: rgba(59, 130, 246, 0.1);
  z-index: 9998;
  display: none;
  transition: all 0.1s ease;
  box-sizing: border-box;
`;

/**
 * CSS styles for selected outline
 */
const SELECTED_OUTLINE_STYLES = `
  position: fixed;
  pointer-events: none;
  border: 2px solid #3b82f6;
  background-color: rgba(59, 130, 246, 0.15);
  z-index: 9999;
  display: none;
  box-sizing: border-box;
`;

/**
 * Create hover and selection outline elements
 */
export const createOutlineElements = (): void => {
  const state = getState();
  
  // Create hover outline
  state.hoverOutline = document.createElement('div');
  state.hoverOutline.id = 'framewire-hover-outline';
  state.hoverOutline.style.cssText = HOVER_OUTLINE_STYLES;
  document.body.appendChild(state.hoverOutline);

  // Create selection outline
  state.selectedOutline = document.createElement('div');
  state.selectedOutline.id = 'framewire-selected-outline';
  state.selectedOutline.style.cssText = SELECTED_OUTLINE_STYLES;
  document.body.appendChild(state.selectedOutline);
};

/**
 * Calculate element position in viewport coordinates
 */
const getElementPosition = (element: HTMLElement) => {
  const rect = element.getBoundingClientRect();
  
  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    bottom: rect.bottom,
    right: rect.right
  };
};

/**
 * Check if element is visible in viewport
 */
const isElementVisible = (element: HTMLElement) => {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;
  
  return (
    rect.bottom > 0 &&
    rect.right > 0 &&
    rect.top < windowHeight &&
    rect.left < windowWidth &&
    rect.width > 0 &&
    rect.height > 0
  );
};

/**
 * Update hover outline position and visibility
 */
export const updateHoverOutline = (element: HTMLElement): void => {
  const state = getState();
  if (!state.hoverOutline || element === state.selectedElement) return;

  // Check if element is visible in viewport
  if (!isElementVisible(element)) {
    state.hoverOutline.style.display = 'none';
    return;
  }

  const position = getElementPosition(element);

  state.hoverOutline.style.display = 'block';
  state.hoverOutline.style.top = `${position.top}px`;
  state.hoverOutline.style.left = `${position.left}px`;
  state.hoverOutline.style.width = `${position.width}px`;
  state.hoverOutline.style.height = `${position.height}px`;
};

/**
 * Hide hover outline
 */
export const hideHoverOutline = (): void => {
  const state = getState();
  if (state.hoverOutline) {
    state.hoverOutline.style.display = 'none';
  }
};

/**
 * Update selected outline position and visibility
 */
export const updateSelectedOutline = (element: HTMLElement): void => {
  const state = getState();
  if (!state.selectedOutline) return;

  // Check if element is visible in viewport
  if (!isElementVisible(element)) {
    state.selectedOutline.style.display = 'none';
    return;
  }

  const position = getElementPosition(element);

  state.selectedOutline.style.display = 'block';
  state.selectedOutline.style.top = `${position.top}px`;
  state.selectedOutline.style.left = `${position.left}px`;
  state.selectedOutline.style.width = `${position.width}px`;
  state.selectedOutline.style.height = `${position.height}px`;
};

/**
 * Update all outlines (called on scroll or resize)
 */
export const updateOutlines = (): void => {
  const state = getState();
  
  if (state.selectedElement) {
    updateSelectedOutline(state.selectedElement);
  }
  if (state.hoveredElement) {
    updateHoverOutline(state.hoveredElement);
  }
};

/**
 * Throttled version of updateOutlines for performance
 */
let updateOutlinesTimeoutId: number | null = null;
export const updateOutlinesThrottled = (): void => {
  if (updateOutlinesTimeoutId !== null) {
    return; // Already scheduled
  }
  
  updateOutlinesTimeoutId = requestAnimationFrame(() => {
    updateOutlines();
    updateOutlinesTimeoutId = null;
  });
};

/**
 * Remove all outline elements from DOM
 */
export const removeOutlineElements = (): void => {
  const state = getState();
  
  if (state.hoverOutline) {
    state.hoverOutline.remove();
    state.hoverOutline = null;
  }
  
  if (state.selectedOutline) {
    state.selectedOutline.remove();
    state.selectedOutline = null;
  }
};