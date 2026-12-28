import Image from 'next/image';

import { PetResponse } from '@/types/pet/pet';
import { speciesImages } from '@/constants/pet.constants';

import PetInformation from './PetInformation';
import PetHeader from './PetHeader';
import Link from 'next/link';

type Props = {
  pet: PetResponse;
};

export default function PetCard({ pet }: Props) {
  return (
    <Link href={`/pets/${pet.slug}`}>
      <article className="group border-border bg-surface hover:border-primary hover:shadow-primary/5 relative overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
        {/* Pet image */}
        <div className="bg-surface-elevated relative h-32 w-full">
          <Image src={speciesImages[pet.species]} alt={pet.species} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-contain" />
        </div>

        {/* Pet header */}
        <PetHeader pet={pet} />

        {/* Divider */}
        <div className="border-border mx-5 border-t" />

        {/* Pet information */}
        <PetInformation pet={pet} />
      </article>
    </Link>
  );
}
