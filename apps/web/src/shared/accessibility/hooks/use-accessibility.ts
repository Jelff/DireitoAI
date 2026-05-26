import { useContext } from 'react';

import { AccessibilityContext } from '../context/accessibility-context-value';

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);

  if (!context) {
    throw new Error(
      'useAccessibility deve ser usado dentro de AccessibilityProvider.',
    );
  }

  return context;
};
