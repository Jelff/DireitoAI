import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { MutableRefObject, ReactNode } from 'react';

import { AccessibilityContext } from './accessibility-context-value';
import type {
  AccessibilityContextValue,
  AccessibilityPreferences,
} from './accessibility-context-value';

const STORAGE_KEY = 'direito-ai-accessibility-preferences';
const ZOOM_LEVELS = [0.9, 1, 1.1, 1.2, 1.3] as const;
const DEFAULT_ZOOM_INDEX = 1;
const ACCESSIBILITY_CONTROL_SELECTOR =
  '[data-accessibility-toolbar], [data-vlibras-host], [vw]';
const HIDDEN_FROM_READER_SELECTOR = `${ACCESSIBILITY_CONTROL_SELECTOR}, [aria-hidden='true'], .material-symbols-outlined, script, style, noscript, svg`;
const ACTIONABLE_SELECTOR =
  "button, a[href], input[type='button'], input[type='submit'], input[type='reset'], [role='button'], [role='link']";
const EDITABLE_FIELD_SELECTOR =
  "input:not([type='button']):not([type='submit']):not([type='reset']), textarea, select, [contenteditable='true']";

const defaultPreferences = (): AccessibilityPreferences => ({
  highContrast: false,
  readingEnabled: false,
  underlineText: false,
  zoomIndex: DEFAULT_ZOOM_INDEX,
});

const readStoredPreferences = (): AccessibilityPreferences => {
  if (typeof window === 'undefined') {
    return defaultPreferences();
  }

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return defaultPreferences();
    }

    const parsedValue = JSON.parse(
      storedValue,
    ) as Partial<AccessibilityPreferences>;
    const zoomIndex =
      typeof parsedValue.zoomIndex === 'number' &&
      parsedValue.zoomIndex >= 0 &&
      parsedValue.zoomIndex < ZOOM_LEVELS.length
        ? parsedValue.zoomIndex
        : DEFAULT_ZOOM_INDEX;

    return {
      highContrast: Boolean(parsedValue.highContrast),
      readingEnabled: Boolean(parsedValue.readingEnabled),
      underlineText: Boolean(parsedValue.underlineText),
      zoomIndex,
    };
  } catch {
    return defaultPreferences();
  }
};

const normalizeReadableText = (text: string | null | undefined): string =>
  text?.replace(/\s+/g, ' ').trim() ?? '';

const isElementVisible = (element: Element): boolean => {
  if (element.closest(HIDDEN_FROM_READER_SELECTOR)) {
    return false;
  }

  const htmlElement = element as HTMLElement;

  if (htmlElement.hidden) {
    return false;
  }

  const styles = window.getComputedStyle(element);

  return (
    styles.display !== 'none' &&
    styles.visibility !== 'hidden' &&
    styles.opacity !== '0'
  );
};

const speakText = (
  text: string,
  utteranceRef: MutableRefObject<SpeechSynthesisUtterance | null>,
  onEnd?: () => void,
): void => {
  if (!('speechSynthesis' in window) || !text) {
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  utterance.rate = 1;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  utteranceRef.current = utterance;
  window.speechSynthesis.speak(utterance);
};

const getLabelledByText = (element: Element): string => {
  const labelledBy = element.getAttribute('aria-labelledby');

  if (!labelledBy) {
    return '';
  }

  return labelledBy
    .split(/\s+/)
    .map((id) => document.getElementById(id)?.textContent)
    .map(normalizeReadableText)
    .filter(Boolean)
    .join(' ');
};

const getDescribedByText = (element: Element): string => {
  const describedBy = element.getAttribute('aria-describedby');

  if (!describedBy) {
    return '';
  }

  return describedBy
    .split(/\s+/)
    .map((id) => document.getElementById(id)?.textContent)
    .map(normalizeReadableText)
    .filter(Boolean)
    .join(' ');
};

const getControlTypeText = (element: Element): string => {
  if (element instanceof HTMLInputElement) {
    if (element.type === 'password') {
      return 'campo de senha';
    }

    if (element.type === 'email') {
      return 'campo de e-mail';
    }

    if (element.type === 'checkbox') {
      return element.checked ? 'caixa de seleção marcada' : 'caixa de seleção';
    }

    if (element.type === 'radio') {
      return element.checked ? 'opção selecionada' : 'opção';
    }

    return 'campo de texto';
  }

  if (element instanceof HTMLTextAreaElement) {
    return 'campo de texto';
  }

  if (element instanceof HTMLSelectElement) {
    return 'lista de seleção';
  }

  if (
    element instanceof HTMLButtonElement ||
    element.getAttribute('role') === 'button'
  ) {
    return 'botão';
  }

  if (
    element instanceof HTMLAnchorElement ||
    element.getAttribute('role') === 'link'
  ) {
    return 'link';
  }

  return '';
};

const getAssociatedLabelText = (element: Element): string => {
  if (
    !(
      element instanceof HTMLInputElement ||
      element instanceof HTMLTextAreaElement ||
      element instanceof HTMLSelectElement
    )
  ) {
    return '';
  }

  const labels = Array.from(element.labels ?? []);
  const labelText = labels
    .map((label) => label.textContent)
    .map(normalizeReadableText)
    .filter(Boolean)
    .join(' ');

  if (labelText) {
    return labelText;
  }

  if (!element.id) {
    return '';
  }

  const fallbackLabel = document.querySelector<HTMLLabelElement>(
    `label[for="${CSS.escape(element.id)}"]`,
  );

  return normalizeReadableText(fallbackLabel?.textContent);
};

const getVisibleTextContent = (element: Element): string => {
  const chunks: string[] = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const text = normalizeReadableText(node.textContent);
      const parentElement = node.parentElement;

      if (!text || !parentElement || !isElementVisible(parentElement)) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let currentNode = walker.nextNode();

  while (currentNode) {
    const text = normalizeReadableText(currentNode.textContent);

    if (text) {
      chunks.push(text);
    }

    currentNode = walker.nextNode();
  }

  return chunks.join(' ');
};

const getElementAccessibleText = (element: Element): string => {
  if (!isElementVisible(element)) {
    return '';
  }

  const ariaLabel = normalizeReadableText(element.getAttribute('aria-label'));

  if (ariaLabel) {
    return ariaLabel;
  }

  const labelledByText = getLabelledByText(element);

  if (labelledByText) {
    return labelledByText;
  }

  if (element instanceof HTMLImageElement) {
    return normalizeReadableText(element.alt);
  }

  if (
    element instanceof HTMLInputElement ||
    element instanceof HTMLTextAreaElement
  ) {
    return (
      getAssociatedLabelText(element) ||
      normalizeReadableText(element.placeholder) ||
      normalizeReadableText(element.getAttribute('title'))
    );
  }

  if (element instanceof HTMLSelectElement) {
    return (
      getAssociatedLabelText(element) ||
      normalizeReadableText(element.getAttribute('title'))
    );
  }

  return (
    getVisibleTextContent(element) ||
    normalizeReadableText(element.getAttribute('title'))
  );
};

const getFocusedElementText = (element: Element): string => {
  const accessibleText =
    normalizeReadableText(element.getAttribute('aria-label')) ||
    getLabelledByText(element) ||
    getElementAccessibleText(element);
  const controlTypeText = getControlTypeText(element);
  const describedByText = getDescribedByText(element);
  const requiredText =
    element instanceof HTMLInputElement ||
    element instanceof HTMLTextAreaElement ||
    element instanceof HTMLSelectElement
      ? element.required
        ? 'obrigatório'
        : ''
      : '';
  const invalidText =
    element.getAttribute('aria-invalid') === 'true' ? 'inválido' : '';

  return [
    accessibleText,
    controlTypeText,
    requiredText,
    invalidText,
    describedByText,
  ]
    .filter(Boolean)
    .join('. ');
};

const findReadableElement = (element: Element): Element | null => {
  let currentElement: Element | null = element;

  while (currentElement && currentElement !== document.body) {
    if (getFocusedElementText(currentElement)) {
      return currentElement;
    }

    currentElement = currentElement.parentElement;
  }

  return null;
};

const findActionableElement = (element: Element): Element | null => {
  const actionableElement = element.closest(ACTIONABLE_SELECTOR);

  if (
    actionableElement instanceof Element &&
    !actionableElement.closest(ACCESSIBILITY_CONTROL_SELECTOR)
  ) {
    return actionableElement;
  }

  return null;
};

const findEditableField = (element: Element): Element | null => {
  const editableField = element.closest(EDITABLE_FIELD_SELECTOR);

  if (
    editableField instanceof Element &&
    !editableField.closest(ACCESSIBILITY_CONTROL_SELECTOR)
  ) {
    return editableField;
  }

  return null;
};

const stopActivation = (event: Event): void => {
  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation();
};

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(readStoredPreferences);
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const lastSpokenElementRef = useRef<{
    element: Element;
    timestamp: number;
  } | null>(null);
  const isReading = preferences.readingEnabled && isSpeechSupported;

  useEffect(() => {
    setIsSpeechSupported('speechSynthesis' in window);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const zoomLevel = ZOOM_LEVELS[preferences.zoomIndex] ?? 1;

    root.classList.toggle('a11y-high-contrast', preferences.highContrast);
    root.classList.toggle('a11y-underline-text', preferences.underlineText);
    root.style.setProperty('--a11y-zoom', String(zoomLevel));

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    if (!isReading || !isSpeechSupported) {
      return;
    }

    const speakReadableElement = (element: Element) => {
      const text = getFocusedElementText(element);

      if (text) {
        speakText(text, utteranceRef);
        lastSpokenElementRef.current = {
          element,
          timestamp: Date.now(),
        };
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      speakReadableElement(target);
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target;

      if (
        !(target instanceof Element) ||
        target.closest(ACCESSIBILITY_CONTROL_SELECTOR)
      ) {
        return;
      }

      const editableField = findEditableField(target);
      const actionableElement = editableField
        ? null
        : findActionableElement(target);
      const readableElement = actionableElement ?? findReadableElement(target);

      if (readableElement) {
        const lastSpokenElement = lastSpokenElementRef.current;
        const wasJustSpoken =
          lastSpokenElement?.element === readableElement &&
          Date.now() - lastSpokenElement.timestamp < 300;

        if (!wasJustSpoken) {
          speakReadableElement(readableElement);
        }
      }

      if (actionableElement) {
        stopActivation(event);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }

      const target = event.target;

      if (
        !(target instanceof Element) ||
        target.closest(ACCESSIBILITY_CONTROL_SELECTOR)
      ) {
        return;
      }

      if (findEditableField(target)) {
        return;
      }

      const actionableElement = findActionableElement(target);

      if (!actionableElement) {
        return;
      }

      speakReadableElement(actionableElement);
      stopActivation(event);
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('click', handleClick, true);
    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isReading, isSpeechSupported]);

  const toggleHighContrast = useCallback(() => {
    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      highContrast: !currentPreferences.highContrast,
    }));
  }, []);

  const toggleUnderlineText = useCallback(() => {
    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      underlineText: !currentPreferences.underlineText,
    }));
  }, []);

  const increaseZoom = useCallback(() => {
    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      zoomIndex: Math.min(
        currentPreferences.zoomIndex + 1,
        ZOOM_LEVELS.length - 1,
      ),
    }));
  }, []);

  const decreaseZoom = useCallback(() => {
    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      zoomIndex: Math.max(currentPreferences.zoomIndex - 1, 0),
    }));
  }, []);

  const toggleReading = useCallback(() => {
    if (!('speechSynthesis' in window)) {
      return;
    }

    if (isReading) {
      window.speechSynthesis.cancel();
      setPreferences((currentPreferences) => ({
        ...currentPreferences,
        readingEnabled: false,
      }));
      return;
    }

    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      readingEnabled: true,
    }));

    const focusedElement = document.activeElement;
    const focusedText =
      focusedElement instanceof Element
        ? getFocusedElementText(focusedElement)
        : '';

    speakText(
      focusedText ||
        'Leitura por foco ativada. Use a tecla Tab para navegar pelos campos e botões.',
      utteranceRef,
    );
  }, [isReading]);

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      ...preferences,
      canDecreaseZoom: preferences.zoomIndex > 0,
      canIncreaseZoom: preferences.zoomIndex < ZOOM_LEVELS.length - 1,
      decreaseZoom,
      increaseZoom,
      isReading,
      isSpeechSupported,
      toggleHighContrast,
      toggleReading,
      toggleUnderlineText,
    }),
    [
      decreaseZoom,
      increaseZoom,
      isReading,
      isSpeechSupported,
      preferences,
      toggleHighContrast,
      toggleReading,
      toggleUnderlineText,
    ],
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}
