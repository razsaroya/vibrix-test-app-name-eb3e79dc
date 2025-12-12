/**
 * Utility functions for Framewire
 */

import type { EditableTagName, ElementType } from './types';

/**
 * Check if an element is editable based on its tag name
 */
export const isEditableElement = (element: HTMLElement): boolean => {
  const editableTags: EditableTagName[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'button', 'li', 'span', 'a', 'div'];
  return editableTags.includes(element.localName.toLowerCase() as EditableTagName);
};

/**
 * Get element type based on tag name
 */
export const getElementType = (element: HTMLElement): ElementType => {
  const tag = element.tagName.toLowerCase();
  if (tag === 'p') return 'paragraph';
  if (tag.startsWith('h')) return 'heading';
  if (tag === 'button') return 'button';
  if (tag === 'li') return 'list-item';
  if (tag === 'a') return 'link';
  return 'text';
};

/**
 * Convert RGB color string to hex format
 */
export const rgbToHex = (rgb: string): string => {
  // Handle rgba and rgb formats
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/);
  if (!match) return rgb; // Return original if not RGB format
  
  const r = parseInt(match[1]);
  const g = parseInt(match[2]);
  const b = parseInt(match[3]);
  
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

/**
 * Extract element styles prioritizing inline styles over computed styles
 */
export const extractElementStyles = (element: HTMLElement, computedStyles: CSSStyleDeclaration): Record<string, string> => {
  const styles = {
    color: element.style.color || computedStyles.color,
    fontSize: element.style.fontSize || computedStyles.fontSize,
    fontWeight: element.style.fontWeight || computedStyles.fontWeight,
    fontStyle: element.style.fontStyle || computedStyles.fontStyle,
    fontFamily: element.style.fontFamily || computedStyles.fontFamily,
    textDecoration: element.style.textDecoration || computedStyles.textDecoration,
    textAlign: element.style.textAlign || computedStyles.textAlign,
    textTransform: element.style.textTransform || computedStyles.textTransform,
    textShadow: element.style.textShadow || computedStyles.textShadow,
    backgroundColor: element.style.backgroundColor || computedStyles.backgroundColor,
    padding: element.style.padding || computedStyles.padding,
    borderRadius: element.style.borderRadius || computedStyles.borderRadius,
    border: element.style.border || computedStyles.border,
    cursor: element.style.cursor || computedStyles.cursor
  };
  
  // Convert RGB colors to hex if needed
  if (styles.color && styles.color.startsWith('rgb')) {
    styles.color = rgbToHex(styles.color);
  }
  if (styles.backgroundColor && styles.backgroundColor.startsWith('rgb')) {
    styles.backgroundColor = rgbToHex(styles.backgroundColor);
  }
  
  return styles;
};

/**
 * Assign unique IDs to elements that don't have them
 */
export const assignElementIds = (): void => {
  const elements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, button, li, span, a');
  elements.forEach((el, index) => {
    const element = el as HTMLElement;
    if (!element.id) {
      element.id = `framewire-element-${index}`;
    }
  });
};

/**
 * Update element content
 */
export const updateElement = (dataSourceLocation: string, content: string): void => {
  const element = document.querySelector(`[data-source="${dataSourceLocation}"]`)
  if (element) {
    element.textContent = content;
    console.log('Framewire: Updated element:', dataSourceLocation, content);
  }
};

/**
 * Update element style with proper value formatting
 */
export const updateElementStyle = (dataSourceLocation: string, property: string, value: string): void => {
  const elements: NodeListOf<HTMLElement> = document.querySelectorAll(`[data-source="${dataSourceLocation}"]`)
  if (elements) {
    elements.forEach((element) => {
      try {
        // Handle special cases for CSS properties
        let formattedValue = value;
        if (property === 'fontSize' && !value.includes('px')) {
          formattedValue = value + 'px';
        }
        if (property === 'padding' && !value.includes('px')) {
          formattedValue = value + 'px';
        }
        
        // Apply the style
        (element.style as any)[property] = formattedValue;
        console.log('Framewire: Updated element style:', dataSourceLocation, property, formattedValue);
        
        // Force a repaint to ensure the style is applied
        element.offsetHeight;
        
      } catch (error) {
        console.error('Framewire: Error updating element style:', error);
      }
    })
  }
};