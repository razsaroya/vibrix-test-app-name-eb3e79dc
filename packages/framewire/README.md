# Framewire

A lightweight iframe-based visual editor for web pages. Framewire allows you to make any webpage editable by adding click-to-edit functionality for text elements, buttons, and other HTML elements.

## Features

- 🎯 **Click-to-edit**: Click on any text element to edit it
- 🎨 **Style editing**: Modify text color, font size, padding, and more
- 🔄 **Real-time updates**: Changes are applied instantly
- 📱 **Cross-frame communication**: Works seamlessly with iframe-based editors
- 🪶 **Lightweight**: Minimal dependencies, small bundle size
- 🔧 **TypeScript support**: Full TypeScript definitions included

## Installation

```bash
npm install framewire
```

## Usage

### Basic Usage

Simply import Framewire and it will automatically initialize when the page loads:

```javascript
import 'framewire';
```

Or use the class directly for more control:

```javascript
import { Framewire } from 'framewire';

const editor = new Framewire();
```

### Advanced Usage

```javascript
import { Framewire } from 'framewire';

const editor = new Framewire();

// Check if initialized
if (editor.isInitialized()) {
  console.log('Editor is ready');
}

// Get currently selected element
const selectedElement = editor.getSelectedElement();

// Destroy the editor and clean up
editor.destroy();
```

### Message Communication

Framewire communicates through `postMessage` API. Here are the message types:

#### Outgoing Messages (from Framewire)

```javascript
// Element selected
{
  type: 'ELEMENT_SELECTED',
  data: {
    id: 'element-id',
    content: 'Element text content',
    type: 'paragraph', // 'paragraph', 'heading', 'button', 'list-item', 'link', 'text'
    tagName: 'p',
    classList: ['class1', 'class2'],
    position: { x: 0, y: 0 },
    styles: {
      color: '#000000',
      fontSize: '16px',
      fontWeight: 'normal',
      // ... other CSS properties
    }
  }
}

// Request to open sidebar
{
  type: 'OPEN_SIDEBAR',
  data: null
}
```

#### Incoming Messages (to Framewire)

```javascript
// Initialize the editor
window.postMessage({
  type: 'INIT_EDITOR'
}, '*');

// Update element content
window.postMessage({
  type: 'UPDATE_ELEMENT',
  data: { id: 'element-id', content: 'New content' }
}, '*');

// Update element style
window.postMessage({
  type: 'UPDATE_ELEMENT_STYLE',
  data: { id: 'element-id', property: 'color', value: '#ff0000' }
}, '*');
```

### React Native Integration

For React Native applications using WebView:

```javascript
import { WebView } from 'react-native-webview';

const EditorWebView = () => {
  const handleMessage = (event) => {
    const message = JSON.parse(event.nativeEvent.data);
    
    if (message.type === 'ELEMENT_SELECTED') {
      // Handle element selection
      console.log('Selected element:', message.data);
    }
    
    if (message.type === 'OPEN_SIDEBAR') {
      // Open your editing sidebar
      setSidebarOpen(true);
    }
  };

  const sendMessage = (message) => {
    webViewRef.current?.postMessage(JSON.stringify(message));
  };

  return (
    <WebView
      ref={webViewRef}
      source={{ html: htmlWithFramewire }}
      onMessage={handleMessage}
      javaScriptEnabled={true}
    />
  );
};
```

## API Reference

### Classes

#### `Framewire`

The main editor class.

**Methods:**

- `initEditor()`: Initialize the editor (called automatically)
- `destroy()`: Clean up and remove all editor functionality
- `getSelectedElement()`: Get the currently selected HTML element
- `isInitialized()`: Check if the editor is initialized

### Interfaces

#### `ElementData`

```typescript
interface ElementData {
  id: string;
  content: string;
  type: string;
  tagName: string;
  classList: string[];
  position: { x: number; y: number };
  styles: Record<string, string>;
}
```

#### `FramewireMessage`

```typescript
interface FramewireMessage {
  type: 'INIT_EDITOR' | 'DISABLE_EDITOR' | 'UPDATE_ELEMENT' | 'UPDATE_ELEMENT_STYLE' | 'ELEMENT_SELECTED' | 'OPEN_SIDEBAR';
  data?: any;
}
```

## Supported Elements

Framewire makes the following HTML elements editable by default:

- Headings (`h1`, `h2`, `h3`, `h4`, `h5`, `h6`)
- Paragraphs (`p`)
- Buttons (`button`)
- List items (`li`)
- Spans (`span`)
- Links (`a`)

## Styling

Framewire adds CSS classes for styling:

- `.framewire-edit-mode`: Added to `body` when editor is active
- `.framewire-editable-element`: Added to all editable elements
- `.framewire-selected`: Added to the currently selected element

You can customize the appearance by overriding these styles in your CSS.

## Browser Support

Framewire works in all modern browsers that support:

- ES2020 features
- `postMessage` API
- CSS custom properties
- `addEventListener`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Credits

Extracted and adapted from the VibeAppBuilder project's iframe-test.html implementation.