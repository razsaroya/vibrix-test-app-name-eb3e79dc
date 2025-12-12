const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/dist/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Add resolver alias configuration
config.resolver.alias = {
  '@/components': path.resolve(__dirname, 'components'),
  '@/store': path.resolve(__dirname, 'store'),
};

// Prioritize local node_modules and nested node_modules over hoisted workspace node_modules
// This prevents web-only packages from the client from being resolved in the React Native app
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
  path.resolve(__dirname, '../node_modules'),
  path.resolve(__dirname, '../../node_modules'),
  path.resolve(__dirname, '../../../node_modules'),
];

// Block web-only packages that have no React Native equivalent
config.resolver.blockList = [
  /\/@supabase\/auth-ui-react\//,
];

// Set up resolveRequest to skip problematic @radix-ui packages from root
const originalResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // If trying to resolve @radix-ui from root node_modules, skip if it's a web-only package
  if (moduleName.startsWith('@radix-ui/')) {
    const webOnlyPackages = [
      'react-dropdown-menu',
      'react-separator',
      'react-tabs',
      'react-tooltip',
      'react-popper',
      'react-portal',
      'react-dismissable-layer',
      'react-visually-hidden',
      'react-roving-focus',
      'react-collection',
      'react-arrow',
      'react-context',
      'react-use-callback-ref',
      'react-use-controllable-state',
      'react-use-escape-keydown',
      'react-use-layout-effect',
    ];

    const isWebOnly = webOnlyPackages.some(pkg => moduleName.includes(pkg));
    if (isWebOnly && context.originModulePath?.includes('node_modules/expo-router') === false) {
      throw new Error(`Blocked resolution of web-only package: ${moduleName}`);
    }
  }

  return originalResolveRequest ? originalResolveRequest(context, moduleName, platform) : context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: './global.css' });
