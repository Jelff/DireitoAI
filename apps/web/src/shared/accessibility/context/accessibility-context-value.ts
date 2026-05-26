import { createContext } from 'react';

export type AccessibilityPreferences = {
  highContrast: boolean;
  readingEnabled: boolean;
  underlineText: boolean;
  zoomIndex: number;
};

export type AccessibilityContextValue = AccessibilityPreferences & {
  canDecreaseZoom: boolean;
  canIncreaseZoom: boolean;
  decreaseZoom: () => void;
  increaseZoom: () => void;
  isReading: boolean;
  isSpeechSupported: boolean;
  toggleHighContrast: () => void;
  toggleReading: () => void;
  toggleUnderlineText: () => void;
};

export const AccessibilityContext =
  createContext<AccessibilityContextValue | null>(null);
