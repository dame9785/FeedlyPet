import type { Pet } from '@/generated/prisma/client';

import { CalendarDays, Mars, PawPrint, Venus } from 'lucide-react';

import formatPetDate from '@/utils/pets/formatPetDate';

type Props = {
  pet: Pet;
};

function formatValue(value: string): string {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

export default function PetDetailInformation({ pet }: Props) {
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
    <section className="border-border bg-surface rounded-xl border p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-heading-lg text-text-primary font-semibold">Pet information</h2>

        <p className="text-text-secondary mt-1 text-sm">Basic information about your pet.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {information.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="bg-surface-elevated flex items-center gap-4 rounded-lg p-4">
              <div className="bg-surface text-primary flex size-11 shrink-0 items-center justify-center rounded-lg">
                <Icon size={21} />
              </div>

              <div>
                <p className="text-text-secondary text-sm">{item.label}</p>

                <p className="text-text-primary font-medium">{item.value}</p>

                {item.description && <p className="text-text-muted mt-1 text-xs">{item.description}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
