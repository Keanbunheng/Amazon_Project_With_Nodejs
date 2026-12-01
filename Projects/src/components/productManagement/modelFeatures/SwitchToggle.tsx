import type { ReactNode } from 'react';

export interface SwitchToggleProps {
  id?: string;
  label?: ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  checkedText?: ReactNode;
  uncheckedText?: ReactNode;
  extra?: ReactNode;
  disabled?: boolean;
  className?: string;
}

function SwitchToggle({
  id,
  label,
  checked = false,
  onChange = () => {},
  checkedText = 'Active',
  uncheckedText = 'Inactive',
  extra,
  disabled = false,
  className = '',
}: SwitchToggleProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label !== undefined && label !== null && label !== '' && (
        <span className="text-sm font-semibold text-slate-800">{label}</span>
      )}

      <div className="flex items-center gap-2.5">
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          disabled={disabled}
          onClick={() => !disabled && onChange(!checked)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${
            checked ? 'bg-emerald-500' : 'bg-slate-300'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
              checked ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>

        {(checkedText || uncheckedText) && (
          <span
            className={`text-xs font-semibold ${
              checked ? 'text-emerald-600' : 'text-slate-500'
            }`}
          >
            {checked ? checkedText : uncheckedText}
          </span>
        )}
      </div>

      {extra !== undefined && extra !== null && extra !== '' && (
        <p className="text-xs text-slate-500 m-0">{extra}</p>
      )}
    </div>
  );
}

export default SwitchToggle;
