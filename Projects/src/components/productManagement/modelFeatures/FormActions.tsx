import type { ReactNode } from 'react';

export type FormSubmitVariant = 'sky' | 'amber' | 'emerald' | 'rose';

const SUBMIT_VARIANTS: Record<FormSubmitVariant, string> = {
  sky: 'bg-sky-600 hover:bg-sky-700 focus-visible:ring-sky-500/40',
  amber: 'bg-amber-600 hover:bg-amber-700 focus-visible:ring-amber-500/40',
  emerald:
    'bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-500/40',
  rose: 'bg-rose-600 hover:bg-rose-700 focus-visible:ring-rose-500/40',
};

export interface FormActionsProps {
  onCancel: () => void;
  cancelLabel?: ReactNode;
  submitLabel?: ReactNode;
  submitVariant?: FormSubmitVariant;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

function FormActions({
  onCancel,
  cancelLabel = 'Cancel',
  submitLabel = 'Submit',
  submitVariant = 'sky',
  loading = false,
  disabled = false,
  className = '',
}: FormActionsProps) {
  const submitClasses =
    SUBMIT_VARIANTS[submitVariant] ?? SUBMIT_VARIANTS.sky;

  return (
    <div
      className={`flex justify-end gap-2.5 pt-4 border-t border-slate-100 ${className}`}
    >
      <button
        type="button"
        onClick={onCancel}
        disabled={loading}
        className="inline-flex h-[38px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        {cancelLabel}
      </button>

      <button
        type="submit"
        disabled={loading || disabled}
        className={`inline-flex h-[38px] items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-white shadow-xs transition-colors focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${submitClasses}`}
      >
        {loading && (
          <svg
            className="h-4 w-4 animate-spin text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
        )}
        <span>{submitLabel}</span>
      </button>
    </div>
  );
}

export default FormActions;
