import Link from 'next/link';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';

import { ArrowLeft } from 'lucide-react';

//Components
import PetProfileHeader from '@/components/pets/PetProfileHeader';
import PetQuickStats from '@/components/pets/PetQuickStats';
import PetDetailInformation from '@/components/pets/PetDetailInformation';
import PetFeedingHistory from '@/components/pets/PetFeedingHistory';

import { getCurrentUser } from '@/server/auth/getCurrentUser';
import { getPetByUserIdAndSlug, getFeedingLogsByPetId } from '@/server/pet/pet.service';

export const instant = false;

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function PetDetailPage({ params }: Props) {
  await connection();

  const { slug } = await params;

  // Get authenticated user
  const user = await getCurrentUser();

  // Get pet belonging to current user
  const result = await getPetByUserIdAndSlug(user.id, slug);

  if (!result.success) {
    if (result.error.code === 'NOT_FOUND') {
      notFound();
    }

    throw new Error('Failed to load pet');
  }

  const pet = result.data;

  // Get all feeding logs
  const feedingResult = await getFeedingLogsByPetId(pet.id);

  if (!feedingResult.success) {
    throw new Error('Failed to load feeding history');
  }

  // Get today's date in Stockholm timezone
  const initialDate = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Stockholm',
  }).format(new Date());

  const pets = [
    {
      id: pet.id,
      name: pet.name,
    },
  ];

  return (
    <main className="flex flex-1 flex-col px-4 py-8">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        {/* Back navigation */}
        <Link href="/pets" className="text-text-secondary hover:text-primary inline-flex w-fit items-center gap-2 text-sm transition-colors">
          <ArrowLeft size={16} />
          Back to pets
        </Link>

        {/* Pet header */}
        <PetProfileHeader pet={pet} />

        {/* Quick stats */}
        <PetQuickStats pet={pet} />

        {/* Basic pet information */}
        <PetDetailInformation pet={pet} />

        {/* Pet feeding summuary */}
        <PetFeedingHistory feedingLogs={feedingResult.data} initialDate={initialDate} petId={pet.id} />
      </div>
    </main>
  );
}
