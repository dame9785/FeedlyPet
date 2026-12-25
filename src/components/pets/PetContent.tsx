import PetCard from '@/components/pets/PetCard';
import { Pet } from '@/generated/prisma/client';

import { getPets } from '@/server/pet/pet.service';
import { PetResponse } from '@/types/pet/pet';
import { getSession } from '@/utils/getSession';

import { redirect } from 'next/navigation';

export default async function PetsContent() {
  const session = await getSession();

  if (!session) redirect('/login');

  const result = await getPets(session.user.id);

  if (!result.success) {
    throw new Error('Failed to fetch pets.');
  }

  const pets = result.data.map((pet: Pet) => ({
    ...pet,
    birthDate: pet.birthDate?.toISOString() ?? null,
    weightKg: pet.weightKg?.toString() ?? null,
    createdAt: pet.createdAt.toISOString(),
    updatedAt: pet.updatedAt.toISOString(),
  }));

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-heading-xl text-text-primary font-bold tracking-tight">My Pets</h1>

        <p className="text-text-secondary mt-2 text-sm">Manage your pets and keep track of their feeding routines.</p>

        <div className="bg-primary mt-4 h-1 w-12 rounded-full" />
      </div>

      {pets.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {pets.map((pet: PetResponse) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      ) : (
        <div className="border-border bg-surface rounded-xl border p-10 text-center">
          <h2 className="text-text-primary text-lg font-semibold">No pets yet</h2>

          <p className="text-text-secondary mt-2 text-sm">Add your first pet to get started!</p>
        </div>
      )}
    </main>
  );
}
