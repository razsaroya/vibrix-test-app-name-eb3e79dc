/**
 * Type definitions for Framewire
 */

export interface ElementData {
  id: string;
  content: string;
  type: string;
  tagName: string;
  classList: string[];
  position: { x: number; y: number };
  styles: Record<string, string>;
}

export interface FramewireMessage {
  type: 'INIT_EDITOR' | 'DISABLE_EDITOR' | 'UPDATE_ELEMENT' | 'UPDATE_ELEMENT_STYLE' | 'ELEMENT_SELECTED' | 'OPEN_SIDEBAR';
  data?: any;
}

export interface FramewireState {
  selectedElement: HTMLElement | null;
  hoveredElement: HTMLElement | null;
  initialized: boolean;
  hoverOutline: HTMLElement | null;
  selectedOutline: HTMLElement | null;
}

export interface OutlineStyles {
  position: string;
  pointerEvents: string;
  border: string;
  backgroundColor: string;
  zIndex: string;
  display: string;
  transition?: string;
}

export type ElementType = 'paragraph' | 'heading' | 'button' | 'list-item' | 'link' | 'text';

export type EditableTagName = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'button' | 'li' | 'span' | 'a' | 'div';