import type { PetResponse } from '@/types/pet/pet';

import { speciesLabels, sexLabels } from '@/constants/pet.constants';

type Props = {
  pet: PetResponse;
};

export default function PetHeader({ pet }: Props) {
  return (
    <div className="relative flex items-start justify-between gap-3 p-5">
      <div className="min-w-0">
        <h2 className="text-heading-sm text-text-primary truncate font-semibold tracking-tight">{pet.name}</h2>

        <p className="text-text-secondary mt-1 text-sm">{speciesLabels[pet.species]}</p>
      </div>

      <span className="border-border bg-surface-elevated text-text-secondary shrink-0 rounded-full border px-3 py-1 text-xs font-medium">{sexLabels[pet.sex]}</span>
    </div>
  );
}
