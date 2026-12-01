import type { ChangeEventHandler, ReactNode } from 'react';

export interface TextBoxProps {
  id?: string;
  name?: string;
  label?: ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  extra?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  maxLength?: number;
  type?: 'text' | 'email' | 'password' | 'number' | 'url' | 'search';
  className?: string;
  inputClassName?: string;
}

function TextBox({
  id,
  name,
  label,
  value,
  defaultValue,
  onChange,
  placeholder,
  prefix,
  suffix,
  extra,
  error,
  required = false,
  disabled = false,
  readOnly = false,
  maxLength,
  type = 'text',
  className = '',
  inputClassName = '',
}: TextBoxProps) {
  const inputId = id ?? name;
  const isControlled = defaultValue === undefined;

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label !== undefined && label !== null && label !== '' && (
        <label
          htmlFor={inputId}
          className="text-sm font-semibold text-slate-800 flex items-center gap-1"
        >
          {required && <span className="text-rose-500">*</span>}
          <span>{label}</span>
        </label>
      )}

      <div
        className={`flex items-center gap-2 h-[38px] w-full rounded-lg border px-3 shadow-2xs transition-colors ${
          disabled
            ? 'cursor-not-allowed bg-slate-50 border-slate-200 opacity-60'
            : readOnly
              ? 'bg-slate-50 border-slate-200 focus-within:border-slate-300'
              : error
                ? 'bg-white border-rose-400 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-500/20'
                : 'bg-white border-slate-300 hover:border-sky-500 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20'
        }`}
      >
        {prefix !== undefined && prefix !== null && (
          <span className="shrink-0 text-slate-400 text-sm select-none">
            {prefix}
          </span>
        )}

        <input
          id={inputId}
          name={name}
          type={type}
          value={isControlled ? (value ?? '') : undefined}
          defaultValue={!isControlled ? defaultValue : undefined}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          aria-readonly={readOnly || undefined}
          maxLength={maxLength}
          className={`w-full bg-transparent text-sm placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed ${
            readOnly ? 'text-slate-500 cursor-default' : 'text-slate-800'
          } ${inputClassName}`}
        />

        {suffix !== undefined && suffix !== null && (
          <span className="shrink-0 text-slate-400 text-sm">{suffix}</span>
        )}
      </div>

      {error ? (
        <p className="text-xs text-rose-500 m-0">{error}</p>
      ) : (
        extra !== undefined &&
        extra !== null &&
        extra !== '' && <p className="text-xs text-slate-500 m-0">{extra}</p>
      )}
    </div>
  );
}

export default TextBox;
