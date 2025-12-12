/**
 * Event handlers module for user interactions
 */

import { getState, setState } from './state';
import { isEditableElement, getElementType, extractElementStyles } from './utils';
import { updateHoverOutline, hideHoverOutline, updateSelectedOutline, updateOutlinesThrottled } from './highlight';
import { postMessage } from './messaging';
import type { ElementData } from './types';

/**
 * Handle mouse hover over elements
 */
export const handleHover = (event: MouseEvent): void => {
  const target = event.target as HTMLElement;
  if (!isEditableElement(target)) return;

  setState({ hoveredElement: target });
  updateHoverOutline(target);
};

/**
 * Handle mouse out from elements
 */
export const handleMouseOut = (event: MouseEvent): void => {
  const target = event.target as HTMLElement;
  const state = getState();
  
  if (target === state.hoveredElement) {
    hideHoverOutline();
    setState({ hoveredElement: null });
  }
};

/**
 * Handle element click for selection
 */
export const handleClick = (event: MouseEvent): void => {
  const target = event.target as HTMLElement;
  if (!isEditableElement(target)) return;

  event.preventDefault();
  event.stopPropagation();
  
  selectElement(target);
};

/**
 * Select an element and send selection data to parent
 */
export const selectElement = (element: HTMLElement): void => {
  setState({ selectedElement: element });
  updateSelectedOutline(element);
  hideHoverOutline();
  
  // Get current styles - prioritize inline styles over computed styles
  const computedStyles = window.getComputedStyle(element);
  const styles = extractElementStyles(element, computedStyles);
  
  console.log('Framewire: Selected element styles:', styles);
  
  const elementData: ElementData = {
    id: element.dataset.source || '',
    content: element.textContent || '',
    type: getElementType(element),
    tagName: element.tagName.toLowerCase(),
    classList: Array.from(element.classList),
    position: { x: 0, y: 0 },
    styles: styles
  };
  
  // Send to parent
  postMessage({
    type: 'ELEMENT_SELECTED',
    data: elementData
  });

  // Also send message to open sidebar
  postMessage({
    type: 'OPEN_SIDEBAR',
    data: null
  });
};

/**
 * Set up all event listeners
 */
export const setupEventListeners = (): void => {
  document.addEventListener('mouseover', handleHover, true);
  document.addEventListener('mouseout', handleMouseOut, true);
  document.addEventListener('click', handleClick, true);
  window.addEventListener('scroll', updateOutlinesThrottled, true);
  window.addEventListener('resize', updateOutlinesThrottled, true);
  
  // Also listen for scroll events on any scrollable containers
  document.addEventListener('scroll', updateOutlinesThrottled, true);
};

/**
 * Remove all event listeners
 */
export const removeEventListeners = (): void => {
  document.removeEventListener('mouseover', handleHover, true);
  document.removeEventListener('mouseout', handleMouseOut, true);
  document.removeEventListener('click', handleClick, true);
  window.removeEventListener('scroll', updateOutlinesThrottled, true);
  window.removeEventListener('resize', updateOutlinesThrottled, true);
  document.removeEventListener('scroll', updateOutlinesThrottled, true);
};