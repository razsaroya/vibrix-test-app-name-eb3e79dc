# babel-plugin-data-source

A Babel plugin that automatically adds `data-source` attributes to JSX elements during development, enabling precise source code tracking for debugging and development tools.

## Features

- ✅ Adds `data-source="path/to/file.tsx;L{line};C{column}"` to every JSX element
- ✅ Only runs in development mode (production builds unaffected)
- ✅ Skips `node_modules` files for performance
- ✅ Handles relative path calculation correctly
- ✅ Compatible with React Native Web, Expo, and standard React projects

## Installation

```bash
yarn add babel-plugin-data-source --dev
```

## Usage

Add the plugin to your `babel.config.js`:

```javascript
module.exports = {
  plugins: [
    // Only in development
    process.env.NODE_ENV !== 'production' && 'babel-plugin-data-source'
  ].filter(Boolean)
};
```

## Example

**Input:**
```jsx
function Component() {
  return (
    <div className="container">
      <span>Hello World</span>
    </div>
  );
}
```

**Output (development only):**
```jsx
function Component() {
  return (
    <div className="container" data-source="components/Component.tsx;L3;C5">
      <span data-source="components/Component.tsx;L4;C7">Hello World</span>
    </div>
  );
}
```

## Options

The plugin currently has no configurable options. It automatically:
- Runs only in development mode (`NODE_ENV !== 'production'`)
- Excludes `node_modules` files
- Uses 1-based line and column numbering
- Calculates relative paths from the project root

## License

MIT