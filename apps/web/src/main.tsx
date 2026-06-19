import { StrictMode } from 'react';
import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './app';
import { AccessibilityProvider } from './shared/accessibility';
import './styles.css';

export function Root() {
  useEffect(() => {
    const root = document.documentElement;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') {
        root.classList.add('keyboard-focus');
      }
    };

    const handlePointerInput = () => {
      root.classList.remove('keyboard-focus');
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handlePointerInput);
    window.addEventListener('pointerdown', handlePointerInput);
    window.addEventListener('touchstart', handlePointerInput);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handlePointerInput);
      window.removeEventListener('pointerdown', handlePointerInput);
      window.removeEventListener('touchstart', handlePointerInput);
    };
  }, []);

  return (
    <AccessibilityProvider>
      <App />
    </AccessibilityProvider>
  );
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
