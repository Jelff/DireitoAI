import type { ReactNode } from 'react';

type IconButtonProps = {
  ariaLabel: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function IconButton({
  ariaLabel,
  children,
  className = '',
  onClick,
}: IconButtonProps) {
  return (
    <button
      aria-label={ariaLabel}
      className={`grid place-items-center rounded-lg text-text-secondary transition hover:text-action focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2 ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
