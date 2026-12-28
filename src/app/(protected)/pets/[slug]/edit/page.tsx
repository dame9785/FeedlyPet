import PetForm from '@/components/forms/pets/PetForm';

import { getCurrentUser } from '@/server/auth/getCurrentUser';
import { getPetByUserIdAndSlug } from '@/server/pet/pet.service';

import { connection } from 'next/server';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function EditPetPage({ params }: Props) {
  // Opt out of prerendering
  await connection();

  // Get route params
  const { slug } = await params;

  // Get authenticated user
  const user = await getCurrentUser();

  // Get specific pet belonging to user
  const petResult = await getPetByUserIdAndSlug(user.id, slug);

  if (!petResult.success) {
    if (petResult.error.code === 'NOT_FOUND') {
      notFound();
    }

    throw new Error('Failed to load pet');
  }

  const pet = petResult.data;

  // Map database values to form values
  const initialValues = {
    name: pet.name,
    species: pet.species,
    sex: pet.sex,
    birthDate: pet.birthDate ? pet.birthDate.toISOString().split('T')[0] : '',
    birthDateIsEstimated: pet.birthDateIsEstimated,
    weightKg: pet.weightKg ? Number(pet.weightKg) : undefined,
  };

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8">
      <PetForm mode="Edit" petId={pet.id} initialValues={initialValues} />
    </main>
  );
}
