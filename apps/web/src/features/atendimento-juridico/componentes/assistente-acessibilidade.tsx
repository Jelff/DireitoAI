import { AccessibilityToolbar } from '../../../shared/accessibility';

export function AssistenteAcessibilidade() {
  return (
    <div
      className="hidden lg:block"
      data-accessibility-toolbar-container
    >
      <AccessibilityToolbar
        className="right-9 rounded-xl bg-white/80 p-1 shadow-[0_14px_32px_rgba(19,81,216,0.14)] backdrop-blur"
        orientation="column"
      />
    </div>
  );
}
