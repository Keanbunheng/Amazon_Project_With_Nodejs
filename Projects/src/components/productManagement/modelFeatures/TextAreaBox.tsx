import type { ChangeEventHandler, ReactNode } from 'react';

export interface TextAreaBoxProps {
  id?: string;
  name?: string;
  label?: ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: ChangeEventHandler<HTMLTextAreaElement>;
  placeholder?: string;
  rows?: number;
  extra?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  className?: string;
  textareaClassName?: string;
}

function TextAreaBox({
  id,
  name,
  label,
  value,
  defaultValue,
  onChange,
  placeholder,
  rows = 3,
  extra,
  error,
  required = false,
  disabled = false,
  maxLength,
  className = '',
  textareaClassName = '',
}: TextAreaBoxProps) {
  const textareaId = id ?? name;
  const isControlled = defaultValue === undefined;

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label !== undefined && label !== null && label !== '' && (
        <label
          htmlFor={textareaId}
          className="text-sm font-semibold text-slate-800 flex items-center gap-1"
        >
          {required && <span className="text-rose-500">*</span>}
          <span>{label}</span>
        </label>
      )}

      <textarea
        id={textareaId}
        name={name}
        rows={rows}
        value={isControlled ? (value ?? '') : undefined}
        defaultValue={!isControlled ? defaultValue : undefined}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        className={`w-full rounded-lg border bg-white p-2.5 text-sm text-slate-800 placeholder:text-slate-400 shadow-2xs transition-colors focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60 ${
          error
            ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
            : 'border-slate-300 hover:border-sky-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20'
        } ${textareaClassName}`}
      />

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

export default TextAreaBox;
