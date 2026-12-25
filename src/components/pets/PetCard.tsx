import Image from 'next/image';

import { PetResponse } from '@/types/pet/pet';
import { speciesImages } from '@/constants/pet.constants';

import calculateAge from '@/utils/calculateAge';

import PetInformation from './PetInformation';
import PetHeader from './PetHeader';
import Link from 'next/link';

type Props = {
  pet: PetResponse;
};

export default function PetCard({ pet }: Props) {
  const age = calculateAge(pet.birthDate);

  return (
    <Link href={`/feed/${pet.slug}`}>
      <article className="group border-border bg-surface hover:border-primary hover:shadow-primary/5 relative overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
        {/* Pet image */}
        <div className="bg-surface-elevated relative flex h-32 w-full items-center justify-center overflow-hidden p-2">
          <Image src={speciesImages[pet.species]} alt={pet.species} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
        </div>

        {/* Pet header */}
        <PetHeader pet={pet} />

        {/* Divider */}
        <div className="border-border mx-5 border-t" />

        {/* Pet information */}
        <PetInformation pet={pet} age={age} />
      </article>
    </Link>
  );
}
