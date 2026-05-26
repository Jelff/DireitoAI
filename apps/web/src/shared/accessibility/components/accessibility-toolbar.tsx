import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

import { useAccessibility } from '../hooks/use-accessibility';

type AccessibilityToolbarProps = {
  className?: string;
  orientation?: 'column' | 'row';
};

type ToolbarButtonProps = {
  ariaLabel: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  groupedOrientation?: 'column' | 'row';
  groupedPosition?: 'first' | 'middle' | 'last';
  isActive?: boolean;
  onClick: () => void;
  title: string;
};

function ToolbarButton({
  ariaLabel,
  children,
  className = '',
  disabled = false,
  groupedOrientation = 'column',
  groupedPosition,
  isActive = false,
  onClick,
  title,
}: ToolbarButtonProps) {
  const isRowGroup = groupedOrientation === 'row';
  const groupedClassName =
    groupedPosition === 'first'
      ? isRowGroup
        ? 'rounded-r-none border-r-0 shadow-none'
        : 'rounded-b-none border-b-0 shadow-none'
      : groupedPosition === 'middle'
        ? isRowGroup
          ? 'rounded-none border-r-0 shadow-none'
          : 'rounded-none border-b-0 shadow-none'
        : groupedPosition === 'last'
          ? isRowGroup
            ? 'rounded-l-none shadow-none'
            : 'rounded-t-none shadow-none'
          : 'shadow-sm';

  return (
    <button
      aria-disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={isActive}
      className={`flex h-[42px] w-[42px] items-center justify-center rounded-lg border p-0 text-sm font-bold leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
        isActive
          ? 'border-action bg-action text-white'
          : 'border-border-soft bg-white text-text-primary hover:border-action hover:text-action'
      } ${groupedClassName} ${className}`}
      data-accessibility-control
      disabled={disabled}
      onClick={onClick}
      title={title}
      type="button"
    >
      {children}
    </button>
  );
}

function VoiceIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M8.5 11a3.5 3.5 0 1 1 7 0v1.5a3.5 3.5 0 1 1-7 0V11Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M5.5 12.2c0 3.3 2.6 5.8 6.5 5.8s6.5-2.5 6.5-5.8M12 18v3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function ContrastIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 4a8 8 0 0 1 0 16V4Z" fill="currentColor" />
    </svg>
  );
}

export function AccessibilityToolbar({
  className = '',
  orientation = 'column',
}: AccessibilityToolbarProps) {
  const vlibrasSlotRef = useRef<HTMLDivElement>(null);
  const vlibrasHostRef = useRef<HTMLElement | null>(null);
  const originalVlibrasParentRef = useRef<HTMLElement | null>(null);
  const {
    canDecreaseZoom,
    canIncreaseZoom,
    decreaseZoom,
    highContrast,
    increaseZoom,
    isReading,
    isSpeechSupported,
    toggleHighContrast,
    toggleReading,
    toggleUnderlineText,
    underlineText,
  } = useAccessibility();

  useEffect(() => {
    const vlibrasSlot = vlibrasSlotRef.current;

    if (!vlibrasSlot) {
      return;
    }

    const mediaQuery = globalThis.matchMedia('(max-width: 1023px)');

    const isElementVisible = (element: HTMLElement) => {
      let current: HTMLElement | null = element;

      while (current) {
        const style = globalThis.getComputedStyle(current);

        if (style.display === 'none' || style.visibility === 'hidden') {
          return false;
        }

        current = current.parentElement;
      }

      return true;
    };

    const shouldOwnVlibrasButton = () => {
      if (!isElementVisible(vlibrasSlot)) {
        return false;
      }

      return orientation === 'row' ? mediaQuery.matches : !mediaQuery.matches;
    };

    const moveVlibrasButton = () => {
      if (!shouldOwnVlibrasButton()) {
        return false;
      }

      const host = document.querySelector<HTMLElement>('[vw].enabled, [vw]');
      const accessButton =
        document.querySelector<HTMLElement>('[vw-access-button]');

      if (!host || !accessButton) {
        return false;
      }

      if (!originalVlibrasParentRef.current && accessButton.parentElement) {
        originalVlibrasParentRef.current = accessButton.parentElement;
      }

      host.setAttribute('data-vlibras-host', 'true');
      accessButton.setAttribute('role', 'button');
      accessButton.setAttribute('tabindex', '0');
      accessButton.setAttribute('aria-label', 'Abrir VLibras');

      if (!vlibrasSlot.contains(accessButton)) {
        vlibrasSlot.appendChild(accessButton);
      }

      vlibrasHostRef.current = host;
      return true;
    };

    const releaseVlibrasButton = () => {
      const accessButton =
        vlibrasSlot.querySelector<HTMLElement>('[vw-access-button]');
      const originalParent = originalVlibrasParentRef.current;

      if (accessButton && originalParent) {
        originalParent.insertBefore(accessButton, originalParent.firstChild);
      }
    };

    const handleBreakpointChange = () => {
      if (shouldOwnVlibrasButton()) {
        moveVlibrasButton();
        return;
      }

      releaseVlibrasButton();
    };

    const observer = new MutationObserver(() => {
      if (moveVlibrasButton()) {
        observer.disconnect();
      }
    });

    moveVlibrasButton();
    observer.observe(document.body, { childList: true, subtree: true });
    mediaQuery.addEventListener('change', handleBreakpointChange);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleBreakpointChange);
      releaseVlibrasButton();
      vlibrasHostRef.current?.removeAttribute('data-vlibras-host');
      vlibrasHostRef.current = null;
    };
  }, [orientation]);

  const isRow = orientation === 'row';

  return (
    <nav
      aria-label="Ferramentas de acessibilidade"
      className={`flex ${isRow ? 'flex-row' : 'flex-col'} gap-2 ${className}`}
      data-accessibility-orientation={orientation}
      data-accessibility-toolbar
    >
      <ToolbarButton
        ariaLabel={
          isReading ? 'Desativar leitura por foco' : 'Ativar leitura por foco'
        }
        disabled={!isSpeechSupported}
        isActive={isReading}
        onClick={toggleReading}
        title={
          isSpeechSupported
            ? 'Leitura por foco'
            : 'Leitura em áudio indisponível neste navegador'
        }
      >
        <VoiceIcon />
      </ToolbarButton>

      <ToolbarButton
        ariaLabel="Alternar alto contraste"
        isActive={highContrast}
        onClick={toggleHighContrast}
        title="Alto contraste"
      >
        <ContrastIcon />
      </ToolbarButton>

      <div
        ref={vlibrasSlotRef}
        className="flex h-[42px] w-[42px] items-center justify-center"
        data-vlibras-toolbar-slot
      />

      <div
        className={`flex ${isRow ? 'flex-row' : 'flex-col'}`}
        data-accessibility-zoom-group
      >
        <ToolbarButton
          ariaLabel="Aumentar zoom da interface"
          disabled={!canIncreaseZoom}
          groupedOrientation={orientation}
          groupedPosition="first"
          onClick={increaseZoom}
          title="Aumentar zoom"
        >
          A+
        </ToolbarButton>

        <ToolbarButton
          ariaLabel="Alternar sublinhado de textos"
          groupedOrientation={orientation}
          groupedPosition="middle"
          isActive={underlineText}
          onClick={toggleUnderlineText}
          title="Sublinhar textos"
        >
          <span className="underline decoration-2 underline-offset-4">A</span>
        </ToolbarButton>

        <ToolbarButton
          ariaLabel="Diminuir zoom da interface"
          disabled={!canDecreaseZoom}
          groupedOrientation={orientation}
          groupedPosition="last"
          onClick={decreaseZoom}
          title="Diminuir zoom"
        >
          A-
        </ToolbarButton>
      </div>
    </nav>
  );
}
