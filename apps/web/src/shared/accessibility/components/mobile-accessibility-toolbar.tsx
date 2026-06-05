import { AccessibilityToolbar } from './accessibility-toolbar';

type MobileAccessibilityToolbarProps = {
  className?: string;
};

export function MobileAccessibilityToolbar({
  className = '',
}: MobileAccessibilityToolbarProps) {
  return (
    <div
      className={`flex w-full items-center justify-center bg-[#F2F5F9] py-2 lg:hidden ${className}`}
      data-accessibility-toolbar-container
      data-accessibility-toolbar-inline
    >
      <AccessibilityToolbar className="justify-center" orientation="row" />
    </div>
  );
}
