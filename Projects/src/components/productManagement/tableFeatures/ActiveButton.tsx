import type { MouseEventHandler, ReactNode } from 'react';
import type { ActiveButtonStyleType } from '@/Utils/styleTypeVariants';

const STYLE_VARIANTS: Record<ActiveButtonStyleType, string> = {
  emerald:
    'text-emerald-600 border-emerald-300 hover:bg-emerald-50 focus-visible:ring-emerald-500/40',
  amber:
    'text-amber-600 border-amber-300 hover:bg-amber-50 focus-visible:ring-amber-500/40',
  rose: 'text-rose-600 border-rose-300 hover:bg-rose-50 focus-visible:ring-rose-500/40',
};

export interface ActiveButtonProps {
  onClick?: MouseEventHandler<HTMLButtonElement>;
  styleType?: ActiveButtonStyleType;
  content: ReactNode;
  disabled?: boolean;
  className?: string;
}

function ActiveButton({
  onClick,
  styleType = 'emerald',
  content,
  disabled = false,
  className = '',
}: ActiveButtonProps) {
  const variantClasses = STYLE_VARIANTS[styleType] ?? STYLE_VARIANTS.slate;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-8 items-center justify-center rounded-lg border bg-white px-3 text-xs font-semibold shadow-2xs transition-colors focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}

export default ActiveButton;
