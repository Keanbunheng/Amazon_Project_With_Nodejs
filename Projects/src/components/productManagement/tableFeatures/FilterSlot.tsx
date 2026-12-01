import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface FilterOption<T extends string = string> {
  value: T;
  label: ReactNode;
  disabled?: boolean;
}

export interface FilterSlotProps<T extends string = string> {
  label?: ReactNode;
  value?: T;
  onChange?: (val: T) => void;
  fontSize?: string;
  options: FilterOption<T>[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

function FilterSlot<T extends string = string>({
  label,
  value,
  onChange = () => {},
  fontSize = 'w-36',
  options = [],
  placeholder = 'Select...',
  disabled = false,
  className = '',
}: FilterSlotProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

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

  const handleSelect = (option: FilterOption<T>) => {
    if (option.disabled) return;
    onChange(option.value);
    setIsOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className={`flex items-center gap-2 text-slate-700 ${className}`}
    >
      {label !== undefined && label !== null && label !== '' && (
        <span
          className={`font-semibold text-slate-600 whitespace-nowrap ${fontSize} max-w-[50px]`}
        >
          {label}
        </span>
      )}

      <div className="relative min-w-[9rem]">
        <button
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          className={`flex w-full items-center justify-between gap-2 h-[38px] rounded-lg border bg-white px-3 font-medium text-slate-700 shadow-2xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60 cursor-pointer ${
            isOpen
              ? 'border-sky-500 ring-2 ring-sky-500/20'
              : 'border-slate-300 hover:border-sky-500'
          }`}
        >
          <span className="truncate">
            {selectedOption ? (
              selectedOption.label
            ) : (
              <span className="text-slate-400">{placeholder}</span>
            )}
          </span>

          <svg
            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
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
        </button>

        {isOpen && (
          <ul
            role="listbox"
            className="absolute left-0 z-50 mt-1.5 max-h-60 w-full min-w-max overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg ring-1 ring-black/5"
          >
            {options.length === 0 ? (
              <li className="px-3 py-2 text-slate-400 text-center">
                No options
              </li>
            ) : (
              options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(option)}
                    className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 transition-colors ${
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
                        className="h-3.5 w-3.5 shrink-0 text-sky-600"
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
    </div>
  );
}

export default FilterSlot;
