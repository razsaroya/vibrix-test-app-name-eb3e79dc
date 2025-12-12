/**
 * Framewire development stub for native platforms
 * This file provides no-op implementations for native builds
 */

// No-op implementations for native platforms
export const getFramewire = () => null;

export const enableFramewireHighlighting = (selector?: string) => {
  // No-op on native platforms
};

export const disableFramewireHighlighting = () => {
  // No-op on native platforms
};

// Development helper stub for native platforms
export const framewireDevTools = {
  highlight: enableFramewireHighlighting,
  unhighlight: disableFramewireHighlighting,
  getInstance: getFramewire,
  sendMessage: (message: string, data?: any) => {
    // No-op on native platforms
  }
};