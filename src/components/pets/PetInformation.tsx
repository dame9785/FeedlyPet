import { CalendarDays, Mars, PawPrint, Venus } from 'lucide-react';

import type { PetResponse } from '@/types/pet/pet';

import formatPetDate from '@/utils/pets/formatPetDate';

type Props = {
  pet: Pick<PetResponse, 'species' | 'sex' | 'birthDate' | 'birthDateIsEstimated'>;
};

function formatValue(value: string): string {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

export default function PetInformation({ pet }: Props) {
  const information = [
    {
      label: 'Species',
      value: formatValue(pet.species),
      icon: PawPrint,
    },
    {
      label: 'Sex',
      value: formatValue(pet.sex),
      icon: pet.sex === 'MALE' ? Mars : pet.sex === 'FEMALE' ? Venus : PawPrint,
    },
    {
      label: 'Birth date',
      value: formatPetDate(pet.birthDate),
      icon: CalendarDays,
      description: pet.birthDateIsEstimated ? 'Estimated date' : undefined,
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      {information.map((item) => {
        const Icon = item.icon;

        return (
          <div key={item.label} className="flex items-center gap-3">
            <div className="bg-surface-elevated text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
              <Icon size={20} />
            </div>

            <div>
              <p className="text-text-secondary text-sm">{item.label}</p>

              <p className="text-text-primary font-medium">{item.value}</p>

              {item.description && <p className="text-text-muted text-xs">{item.description}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
