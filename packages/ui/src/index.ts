export type ButtonTone = 'primary' | 'secondary';

export const buttonToneClassName: Record<ButtonTone, string> = {
  primary: 'bg-ink text-white',
  secondary: 'bg-mint text-ink',
};
