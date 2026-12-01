import type { MouseEventHandler, ReactNode } from 'react';

export interface ActionButtonProps {
  title?: ReactNode;
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  buttonClassName?: string;
  spanClassName?: string;
  spanContent?: ReactNode;
}

function ActionButton({
  title,
  icon,
  loading = false,
  disabled = false,
  onClick = () => {},
  buttonClassName = 'inline-flex items-center justify-center gap-2 h-10 px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:border-sky-500 hover:text-sky-600 hover:bg-sky-50/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer',
  spanClassName = 'hidden sm:inline',
  spanContent,
}: ActionButtonProps) {
  const showTooltip = title !== undefined && title !== null && title !== '';

  return (
    <div className="relative inline-flex group">
      <button
        type="button"
        disabled={loading || disabled}
        onClick={onClick}
        className={buttonClassName}
      >
        {loading ? (
          <svg
            className="h-4 w-4 shrink-0 animate-spin text-current"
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
        ) : (
          icon && (
            <span className="inline-flex shrink-0 items-center">{icon}</span>
          )
        )}

        {spanContent !== undefined && spanContent !== null && (
          <span className={spanClassName}>{spanContent}</span>
        )}
      </button>

      {showTooltip && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          {title}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
        </span>
      )}
    </div>
  );
}

export default ActionButton;
