import { CalendarDays, Scale } from 'lucide-react';

import type { Pet } from '@/generated/prisma/client';

import calculatePetAge from '@/utils/pets/calculatePetAge';

type Props = {
  pet: Pick<Pet, 'birthDate' | 'weightKg'>;
};

export default function PetQuickStats({ pet }: Props) {
  const age = calculatePetAge(pet.birthDate);

  const weight = pet.weightKg ? `${pet.weightKg.toString()} kg` : 'Not specified';

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Age */}
      <div className="border-border bg-surface flex items-center gap-4 rounded-xl border p-5">
        <div className="bg-surface-elevated text-primary flex size-12 shrink-0 items-center justify-center rounded-lg">
          <CalendarDays size={23} />
        </div>

        <div>
          <p className="text-text-secondary text-sm">Age</p>

          <p className="text-heading-md text-text-primary font-semibold">{age}</p>
        </div>
      </div>

      {/* Weight */}
      <div className="border-border bg-surface flex items-center gap-4 rounded-xl border p-5">
        <div className="bg-surface-elevated text-primary flex size-12 shrink-0 items-center justify-center rounded-lg">
          <Scale size={23} />
        </div>

        <div>
          <p className="text-text-secondary text-sm">Weight</p>

          <p className="text-heading-md text-text-primary font-semibold">{weight}</p>
        </div>
      </div>
    </section>
  );
}
