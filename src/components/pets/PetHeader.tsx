import type { PetResponse } from '@/types/pet/pet';

import { speciesLabels, sexLabels } from '@/constants/pet.constants';

import Link from 'next/link';
import { Pencil } from 'lucide-react';

type Props = {
  pet: PetResponse;
};

export default function PetHeader({ pet }: Props) {
  return (
    <div className="relative flex items-start justify-between gap-3 p-5">
      <div className="min-w-0">
        <h2 className="text-heading-sm text-text-primary truncate font-semibold tracking-tight">{pet.name}</h2>
        <p className="text-text-secondary mt-1 text-sm">{speciesLabels[pet.species]}</p>
      </div>{' '}
      <span className="border-border bg-surface-elevated text-text-secondary shrink-0 rounded-full border px-3 py-1 text-xs font-medium">{sexLabels[pet.sex]}</span>
      <Link href={`/pets/${pet.slug}/edit`} aria-label={`Edit ${pet.name}`} className="text-text-muted hover:text-primary rounded-md p-2 transition-colors">
        <Pencil size={17} />
      </Link>
    </div>
  );
}
