import type { ReactNode } from 'react';
import type { SummuryCards as SummuryCardsVariant } from '@/Utils/styleTypeVariants';

const STYLE_VARIANTS: Record<
  SummuryCardsVariant,
  { valueText: string; iconBox: string }
> = {
  sky: {
    valueText: 'text-slate-900',
    iconBox: 'bg-sky-50 text-sky-600 border-sky-100',
  },
  slate: {
    valueText: 'text-slate-900',
    iconBox: 'bg-slate-50 text-slate-600 border-slate-200',
  },
  emerald: {
    valueText: 'text-emerald-600',
    iconBox: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  },
  amber: {
    valueText: 'text-amber-600',
    iconBox: 'bg-amber-50 text-amber-600 border-amber-100',
  },
  indigo: {
    valueText: 'text-indigo-600',
    iconBox: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  },
};

export interface SummuryCardsProps {
  styleType?: SummuryCardsVariant;
  title: ReactNode;
  value: string | number;
  icon: ReactNode;
  className?: string;
}

export function SummuryCards({
  styleType = 'sky',
  title,
  value,
  icon,
  className = '',
}: SummuryCardsProps) {
  const variant = STYLE_VARIANTS[styleType] ?? STYLE_VARIANTS.sky;

  return (
    <div
      className={`bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between ${className}`}
    >
      <div>
        <p className="text-2xs font-bold text-slate-400 uppercase tracking-wider m-0">
          {title}
        </p>
        <h3
          className={`text-2xl font-extrabold m-0 mt-1 tracking-tight ${variant.valueText}`}
        >
          {value}
        </h3>
      </div>
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg border shadow-2xs ${variant.iconBox}`}
      >
        {icon}
      </div>
    </div>
  );
}

export default SummuryCards;
