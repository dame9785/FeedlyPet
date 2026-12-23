'use client';

import { PetSex } from '@/generated/prisma/enums';
import { Mars, Venus, CircleHelp } from 'lucide-react';

type Props = {
  value: PetSex;
  onChange: (value: PetSex) => void;
};

const sexOptions = [
  {
    value: 'MALE',
    label: 'Male',
    icon: Mars,
  },
  {
    value: 'FEMALE',
    label: 'Female',
    icon: Venus,
  },
  {
    value: 'UNKNOWN',
    label: 'Unknown',
    icon: CircleHelp,
  },
] as const;

export default function SexSelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {sexOptions.map((option) => {
        const selected = value === option.value;
        const Icon = option.icon;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={selected}
            className={`group focus-visible:outline-primary flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border p-4 transition-all duration-200 focus-visible:outline-2 ${
              selected ? 'border-primary bg-surface-elevated ring-primary ring-1' : 'border-border bg-surface hover:border-primary hover:bg-surface-elevated'
            } `}
          >
            <Icon size={24} className={selected ? 'text-primary' : 'text-text-secondary group-hover:text-text-primary'} />

            <span className={`text-sm font-medium ${selected ? 'text-primary' : 'text-text-secondary group-hover:text-text-primary'}`}>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
