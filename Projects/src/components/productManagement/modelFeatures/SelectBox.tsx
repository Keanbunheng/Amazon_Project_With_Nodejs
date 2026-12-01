import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface SelectBoxOption<T extends string | number = string | number> {
  value: T;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectBoxProps<T extends string | number = string | number> {
  id?: string;
  label?: ReactNode;
  value?: T | null;
  onChange?: (val: T | null) => void;
  options: SelectBoxOption<T>[];
  placeholder?: string;
  allowClear?: boolean;
  extra?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

function SelectBox<T extends string | number = string | number>({
  id,
  label,
  value = null,
  onChange = () => {},
  options = [],
  placeholder = 'Select an option',
  allowClear = false,
  extra,
  error,
  required = false,
  disabled = false,
  className = '',
}: SelectBoxProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);
  const hasValue = value !== null && value !== undefined && value !== '';

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (option: SelectBoxOption<T>) => {
    if (option.disabled) return;
    onChange(option.value);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label !== undefined && label !== null && label !== '' && (
        <label
          htmlFor={id}
          className="text-sm font-semibold text-slate-800 flex items-center gap-1"
        >
          {required && <span className="text-rose-500">*</span>}
          <span>{label}</span>
        </label>
      )}

      <div className="relative w-full">
        <button
          id={id}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          className={`flex h-[38px] w-full items-center justify-between gap-2 rounded-lg border bg-white px-3 text-sm shadow-2xs transition-colors focus:outline-none cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60 ${
            error
              ? 'border-rose-400 focus-visible:ring-2 focus-visible:ring-rose-500/20'
              : isOpen
                ? 'border-sky-500 ring-2 ring-sky-500/20'
                : 'border-slate-300 hover:border-sky-500'
          }`}
        >
          <span className="truncate text-left">
            {selectedOption ? (
              <span className="text-slate-800 font-medium">
                {selectedOption.label}
              </span>
            ) : (
              <span className="text-slate-400">{placeholder}</span>
            )}
          </span>

          <span className="flex items-center gap-1.5 shrink-0">
            {allowClear && hasValue && !disabled && (
              <span
                role="button"
                aria-label="Clear selection"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(null);
                  setIsOpen(false);
                }}
                className="inline-flex h-4 w-4 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
              >
                <svg
                  className="h-3 w-3"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                </svg>
              </span>
            )}

            <svg
              className={`h-4 w-4 text-slate-400 transition-transform duration-150 ${
                isOpen ? 'rotate-180 text-sky-600' : ''
              }`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </button>

        {isOpen && (
          <ul
            role="listbox"
            className="absolute left-0 z-50 mt-1.5 max-h-60 w-full overflow-auto rounded-xl border border-slate-200 bg-white p-1 text-sm shadow-lg ring-1 ring-black/5"
          >
            {options.length === 0 ? (
              <li className="px-3 py-2 text-slate-400 text-center text-xs">
                No options available
              </li>
            ) : (
              options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <li
                    key={String(option.value)}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(option)}
                    className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 transition-colors ${
                      option.disabled
                        ? 'cursor-not-allowed text-slate-300'
                        : isSelected
                          ? 'cursor-pointer bg-sky-50 font-semibold text-sky-700'
                          : 'cursor-pointer text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected && (
                      <svg
                        className="h-4 w-4 shrink-0 text-sky-600"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </li>
                );
              })
            )}
          </ul>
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

export default SelectBox;
