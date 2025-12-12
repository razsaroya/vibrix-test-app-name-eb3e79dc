/**
 * Framewire development utilities
 * Platform-specific implementations are loaded based on the platform
 */

import { Platform } from 'react-native';

// Import platform-specific implementation
let framewireModule;

if (Platform.OS === 'web') {
  framewireModule = require('./framewire.dev.web');
} else {
  framewireModule = require('./framewire.dev.native');
}

export const getFramewire = framewireModule.getFramewire;
export const enableFramewireHighlighting = framewireModule.enableFramewireHighlighting;
export const disableFramewireHighlighting = framewireModule.disableFramewireHighlighting;
export const framewireDevTools = framewireModule.framewireDevTools;
