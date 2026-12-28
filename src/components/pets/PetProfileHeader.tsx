import Link from 'next/link';
import { PawPrint, Pencil } from 'lucide-react';

import type { Pet } from '@/generated/prisma/client';

type Props = {
  pet: Pick<Pet, 'name' | 'species' | 'slug'>;
};

export default function PetProfileHeader({ pet }: Props) {
  const species = pet.species.charAt(0) + pet.species.slice(1).toLowerCase();

  return (
    <section className="border-border bg-surface rounded-xl border p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-surface-elevated text-primary flex size-20 shrink-0 items-center justify-center rounded-xl">
            <PawPrint size={38} />
          </div>

          <div>
            <p className="text-text-secondary mb-1 text-sm">{species}</p>

            <h1 className="text-heading-xl text-text-primary font-semibold">{pet.name}</h1>

            <p className="text-text-muted mt-1 text-sm">Pet profile</p>
          </div>
        </div>

        <Link href={`/pets/${pet.slug}/edit`} className="bg-primary text-background hover:bg-primary-hover inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors">
          <Pencil size={16} />
          Edit pet
        </Link>
      </div>
    </section>
  );
}
