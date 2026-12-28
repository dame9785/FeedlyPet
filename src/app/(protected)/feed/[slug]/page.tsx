import AddPetFeedingButton from '@/components/pets/AddPetFeedingButton';
import PetFeedingHistory from '@/components/pets/PetFeedingHistory';
import { getCurrentUser } from '@/server/auth/getCurrentUser';
import { getPetByUserIdAndSlug, getFeedingLogsByPetId } from '@/server/pet/pet.service';
import { PetOption } from '@/types/pet/pet';

import { notFound } from 'next/navigation';
import { connection } from 'next/server';

export const instant = false;

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function PetFeedPage({ params }: Props) {
  // Opt out of prerendering
  await connection();

  // Get authenticated user
  const user = await getCurrentUser();

  const { slug } = await params;

  // Get pet
  const result = await getPetByUserIdAndSlug(user.id, slug);

  if (!result.success) {
    notFound();
  }

  const pet = result.data;

  // Get feeding logs
  const feedingResult = await getFeedingLogsByPetId(pet.id);

  if (!feedingResult.success) {
    throw new Error('Failed to load feeding history');
  }

  const feedingLogs = feedingResult.data;

  const initialDate = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Stockholm',
  }).format(new Date());

  return (
    <section className="flex flex-1 justify-center px-4 py-10">
      <div className="w-full max-w-4xl">
        {/* Page header */}
        <header className="mb-10 space-y-3">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Pet activity</span>

          <h1 className="text-heading-lg">{pet.name}s Feeding Log</h1>
          <p className="text-secondary max-w-xl text-sm leading-relaxed">Track meals, monitor portions and keep track of your pets feeding history.</p>

          {/* Adding feed button */}
          <AddPetFeedingButton petId={pet.id} selectedDate={initialDate} />
        </header>

        {/* Feeding history */}
        <PetFeedingHistory feedingLogs={feedingLogs} initialDate={initialDate} petId={pet.id} />
      </div>
    </section>
  );
}
