import type { ReactNode } from 'react';
import FilterSlot from './FilterSlot';
import type { FilterOption } from './FilterSlot';

export interface FilterSlotItem<T extends string = string> {
  key?: string;
  label?: ReactNode;
  value: T;
  onChange?: (val: T) => void;
  fontSize?: string;
  options: FilterOption<T>[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export interface FilterSlotContainerProps {
  filters: FilterSlotItem<any>[];
  className?: string;
  children?: ReactNode;
}

function FilterSlotContainer({
  filters,
  className = '',
  children,
}: FilterSlotContainerProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {filters.map((filter, idx) => (
        <FilterSlot
          key={filter.key ?? String(filter.label ?? idx)}
          label={filter.label}
          value={filter.value}
          onChange={filter.onChange}
          fontSize={filter.fontSize}
          options={filter.options}
          placeholder={filter.placeholder}
          disabled={filter.disabled}
          className={filter.className}
        />
      ))}
      {children}
    </div>
  );
}

export default FilterSlotContainer;
