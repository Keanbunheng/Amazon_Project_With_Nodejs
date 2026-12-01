import { useEffect } from 'react';
import type { ReactNode } from 'react';

export type ModalIconVariant = 'sky' | 'amber' | 'rose' | 'emerald';

const ICON_VARIANTS: Record<ModalIconVariant, string> = {
  sky: 'bg-sky-50 text-sky-600',
  amber: 'bg-amber-50 text-amber-600',
  rose: 'bg-rose-50 text-rose-600',
  emerald: 'bg-emerald-50 text-emerald-600',
};

export interface ModalBoxProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  icon?: ReactNode;
  iconVariant?: ModalIconVariant;
  maxWidthClass?: string;
  closeOnBackdrop?: boolean;
  children: ReactNode;
}

function ModalBox({
  open,
  onClose,
  title,
  icon,
  iconVariant = 'sky',
  maxWidthClass = 'max-w-[560px]',
  closeOnBackdrop = true,
  children,
}: ModalBoxProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => closeOnBackdrop && onClose()}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${maxWidthClass} rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden`}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5 min-w-0">
            {icon && (
              <div
                className={`p-2 rounded-lg text-base shrink-0 flex items-center justify-center ${
                  ICON_VARIANTS[iconVariant] ?? ICON_VARIANTS.sky
                }`}
              >
                {icon}
              </div>
            )}
            <h2 className="font-bold text-slate-900 text-lg m-0 truncate">
              {title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 max-h-[80vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export default ModalBox;
