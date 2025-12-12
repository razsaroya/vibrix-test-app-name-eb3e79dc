import { Platform } from 'react-native';

/**
 * Framewire development-only initialization for web platform
 * This file only loads on web builds and only in development mode
 */

let framewireInstance: any = null;

const initializeFramewire = async () => {
  try {
    // Only initialize in development mode on web platform
    if (__DEV__ && Platform.OS === 'web') {
      console.log('[Framewire] Development mode detected on web platform');
      
      try {
        console.log('[Framewire] Loading framewire from workspace...');

        // Direct import since framewire is now part of the workspace
        const framewireModule = await import('@vibeappbuilder/framewire');
        const framewire = framewireModule.default;

        console.log('[Framewire] Package loaded successfully');
        
        // // Initialize framewire with development configuration
        // framewire.init({
        //   origin: window.location.origin,
        //   debug: true,
        //   enableHighlighting: true,
        //   enableStateSync: true
        // });

        // // Set up development-specific event listeners
        // framewire.on('element-selected', (data: any) => {
        //   console.log('[Framewire] Element selected:', data);
        // });

        // framewire.on('state-updated', (data: any) => {
        //   console.log('[Framewire] State updated:', data);
        // });

        // // Enable element highlighting for development
        // framewire.enableHighlighting({
        //   selector: '.framewire-editable, [data-framewire]',
        //   color: '#007acc',
        //   thickness: 2
        // });

        framewireInstance = framewire;
        console.log('[Framewire] ✅ Successfully initialized for web development');
        
      } catch (importError) {
        console.warn('[Framewire] Failed to load framewire package:', importError);
      }
    }
  } catch (error) {
    console.warn('[Framewire] Initialization error:', error);
  }
};

// Auto-initialize when module loads
initializeFramewire();

// Export framewire instance for manual access if needed
export const getFramewire = () => framewireInstance;

// Export utility functions for development
export const enableFramewireHighlighting = (selector?: string) => {
  if (framewireInstance) {
    framewireInstance.enableHighlighting({
      selector: selector || '.framewire-editable',
      color: '#007acc',
      thickness: 2
    });
  }
};

export const disableFramewireHighlighting = () => {
  if (framewireInstance) {
    framewireInstance.clearHighlights();
  }
};

// Development helper to manually trigger framewire features
export const framewireDevTools = {
  highlight: enableFramewireHighlighting,
  unhighlight: disableFramewireHighlighting,
  getInstance: getFramewire,
  sendMessage: (message: string, data?: any) => {
    if (framewireInstance) {
      framewireInstance.sendToParent(message, data);
    }
  }
};