# Framewire Package - CLAUDE.md

This file provides guidance to Claude Code when working with the framewire package - frontend framework utilities for cross-frame communication and state management.

## Overview

The framewire package is a lightweight framework utility library that provides core functionality for cross-frame communication, event handling, state management, and UI highlighting. It's designed to work with embedded iframes and complex frontend architectures.

## Technology Stack

- **Language**: TypeScript
- **Build**: Rollup bundler
- **Module Format**: UMD, CommonJS, and ESM
- **Browser Compatibility**: Modern browsers with postMessage support

## Architecture

### Directory Structure

```
src/
├── index.ts       # Main exports and public API
├── core.ts        # Core framewire functionality
├── events.ts      # Event system and handling
├── highlight.ts   # UI highlighting utilities
├── messaging.ts   # Cross-frame messaging
├── state.ts       # State management utilities
├── types.ts       # TypeScript type definitions
└── utils.ts       # General utility functions
```

## Core Components

### Core (`src/core.ts`)
**Main framewire initialization and orchestration**

#### Key Features:
- **Framework Initialization**: Sets up the framewire system
- **Configuration Management**: Handles framework configuration
- **Lifecycle Management**: Controls initialization and cleanup
- **Integration Points**: Provides hooks for other components

### Events (`src/events.ts`)
**Event system for component communication**

#### Key Features:
- **Event Bus**: Central event dispatching and listening
- **Custom Events**: Support for application-specific events
- **Event Filtering**: Selective event handling and propagation
- **Memory Management**: Automatic cleanup of event listeners

#### Usage Patterns:
```typescript
// Event emission
framewire.emit('user-action', { type: 'click', element: 'button' });

// Event listening
framewire.on('user-action', (data) => {
  console.log('User action:', data);
});

// One-time event listening
framewire.once('initialization-complete', () => {
  // Handle initialization
});
```

### Messaging (`src/messaging.ts`)
**Cross-frame communication utilities**

#### Key Features:
- **postMessage Wrapper**: Simplified iframe communication
- **Message Routing**: Route messages between frames and components
- **Security**: Origin validation and message filtering
- **Bidirectional**: Support for request-response patterns

#### Usage Patterns:
```typescript
// Send message to parent frame
framewire.sendToParent('update-content', { content: 'new content' });

// Send message to child frame
framewire.sendToFrame(frameId, 'execute-action', { action: 'refresh' });

// Listen for messages
framewire.onMessage('content-update', (data, source) => {
  // Handle message from specific source
});
```

### State Management (`src/state.ts`)
**Lightweight state management utilities**

#### Key Features:
- **State Store**: Simple state container
- **Reactive Updates**: Automatic UI updates on state changes
- **State Persistence**: Optional state persistence across sessions
- **State Synchronization**: Sync state across multiple frames

#### Usage Patterns:
```typescript
// Create state store
const store = framewire.createStore({
  user: null,
  theme: 'light',
  settings: {}
});

// Subscribe to changes
store.subscribe('user', (newUser, oldUser) => {
  // Handle user state change
});

// Update state
store.setState({ user: { name: 'John', id: 123 } });
```

### Highlighting (`src/highlight.ts`)
**UI element highlighting and selection utilities**

#### Key Features:
- **Element Highlighting**: Visual highlighting of DOM elements
- **Selection Management**: Track and manage selected elements
- **Overlay System**: Non-intrusive highlight overlays
- **Interaction Handling**: Click and hover highlighting

#### Usage Patterns:
```typescript
// Highlight element
framewire.highlight(element, { color: 'blue', thickness: 2 });

// Remove highlighting
framewire.unhighlight(element);

// Highlight with callback
framewire.highlightOnHover('.selectable', (element) => {
  // Handle element hover
});
```

### Utils (`src/utils.ts`)
**General utility functions**

#### Key Features:
- **DOM Utilities**: Element selection and manipulation helpers
- **Type Checking**: Runtime type validation utilities
- **Debouncing**: Function debouncing and throttling
- **Data Transformation**: Common data transformation functions

### Types (`src/types.ts`)
**TypeScript type definitions**

#### Key Features:
- **Interface Definitions**: Core framework interfaces
- **Event Types**: Type-safe event definitions
- **Configuration Types**: Framework configuration types
- **Utility Types**: Helper types for type safety

## Public API

### Main Exports (`src/index.ts`)
```typescript
// Core functionality
export { framewire } from './core';

// Utilities
export { createStore, StateStore } from './state';
export { EventBus } from './events';
export { MessageBus } from './messaging';
export { HighlightManager } from './highlight';

// Types
export * from './types';
```

## Usage Examples

### Basic Integration
```typescript
import { framewire } from '@vibeappbuilder/framewire';

// Initialize framewire
framewire.init({
  origin: 'https://example.com',
  debug: process.env.NODE_ENV === 'development'
});

// Set up cross-frame messaging
framewire.onMessage('editor-update', (data) => {
  // Handle editor updates from iframe
  updatePreview(data.content);
});
```

### State Management
```typescript
import { createStore } from '@vibeappbuilder/framewire';

// Create application store
const appStore = createStore({
  currentFile: null,
  isEditing: false,
  settings: {
    theme: 'dark',
    fontSize: 14
  }
});

// Subscribe to changes
appStore.subscribe('currentFile', (file) => {
  // Handle file change
  loadFileInEditor(file);
});

// Update state
appStore.setState({
  currentFile: { name: 'app.tsx', content: '...' },
  isEditing: true
});
```

### Element Highlighting
```typescript
import { framewire } from '@vibeappbuilder/framewire';

// Enable element highlighting on hover
framewire.enableHighlighting({
  selector: '.editable-component',
  color: '#007acc',
  thickness: 2
});

// Handle element selection
framewire.onElementSelect((element, event) => {
  // Handle selected element
  openElementEditor(element);
});
```

## Configuration

### Build Configuration (`rollup.config.js`)
- **Multiple Formats**: UMD, CommonJS, and ESM builds
- **TypeScript**: Full TypeScript compilation
- **Tree Shaking**: Optimized bundle size
- **Browser Compatibility**: Transpilation for older browsers

### Package Configuration
```json
{
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "browser": "dist/index.umd.js",
  "types": "dist/index.d.ts"
}
```

## Development Commands

```bash
# Build
yarn build          # Build all formats (UMD, CJS, ESM)
yarn dev            # Build in watch mode
yarn clean          # Clean build artifacts

# Quality
yarn lint           # Run ESLint
yarn type-check     # TypeScript type checking
```

## Integration Points

### Client Package Integration
- **Sidebar Communication**: Powers the sidebar iframe messaging
- **Element Selection**: Handles visual element selection in preview
- **State Synchronization**: Syncs editor state across components

### Preview System Integration
- **Frame Management**: Manages preview iframe communication
- **Live Updates**: Enables real-time preview updates
- **User Interaction**: Handles user interactions within previews

## Best Practices

### Cross-Frame Communication
- **Origin Validation**: Always validate message origins for security
- **Message Structure**: Use consistent message structure across frames
- **Error Handling**: Handle communication errors gracefully
- **Cleanup**: Remove event listeners on component unmount

### State Management
- **Immutability**: Treat state as immutable for predictable updates
- **Subscription Cleanup**: Unsubscribe from state changes when appropriate
- **State Structure**: Keep state structure flat and normalized
- **Performance**: Use selective subscriptions to avoid unnecessary updates

### Element Highlighting
- **Non-Intrusive**: Ensure highlighting doesn't interfere with functionality
- **Performance**: Use efficient DOM queries and caching
- **Accessibility**: Consider accessibility when adding visual highlights
- **Cleanup**: Remove highlights and event listeners properly

## Common Patterns

### Message Handler Setup
```typescript
// Set up bidirectional communication
framewire.init({
  origin: window.location.origin,
  onReady: () => {
    framewire.sendToParent('frame-ready', { frameId: 'editor' });
  }
});

framewire.onMessage('execute-command', (data) => {
  executeEditorCommand(data.command, data.args);
});
```

### State-Driven UI Updates
```typescript
const store = createStore({ selectedElement: null });

store.subscribe('selectedElement', (element) => {
  if (element) {
    framewire.highlight(element);
    showElementProperties(element);
  } else {
    framewire.clearHighlights();
    hideElementProperties();
  }
});
```

### Event-Driven Architecture
```typescript
// Set up event-driven communication
framewire.on('element-selected', ({ element, position }) => {
  store.setState({ selectedElement: element });
  framewire.emit('show-properties', { element, position });
});

framewire.on('properties-updated', ({ element, properties }) => {
  applyPropertiesToElement(element, properties);
  framewire.emit('preview-updated');
});
```

This framewire package provides a robust foundation for complex frontend architectures with iframe integration, enabling seamless communication and state management across frame boundaries.