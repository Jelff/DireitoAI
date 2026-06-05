import { AccessibilityToolbar } from '../../../shared/accessibility';

export function AssistenteAcessibilidade() {
  return (
    <aside
      className="relative z-50 hidden w-[68px] shrink-0 overflow-visible border-r border-border-soft bg-white lg:block lg:self-stretch"
      data-accessibility-rail
      data-accessibility-toolbar-container
    >
      <div className="sticky top-0 flex h-dvh items-center justify-center overflow-visible">
        <AccessibilityToolbar
          className="rounded-xl bg-white/80 p-1 shadow-[0_14px_32px_rgba(19,81,216,0.14)] backdrop-blur"
          orientation="column"
        />
      </div>
    </aside>
  );
}
